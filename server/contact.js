import nodemailer from 'nodemailer'
import { emailProblem } from '../src/lib/email.js'
import { acceptsMail } from './email-domain.js'
import { adminEmail, confirmationEmail } from './email-templates.js'
import { createGmailTransport } from './gmail-transport.js'
import { startReplyRelay, trackEnquiry } from './reply-relay.js'

// Server-side only. Never import this from src/: it handles the Gmail credentials.

const LIMITS = { name: 400, email: 254, message: 2000 }
const WINDOW_MS = 10 * 60 * 1000
const MAX_PER_WINDOW = 10
const recent = new Map()

const reply = (status, body) => ({ status, body })

function rateLimited(ip) {
  const now = Date.now()
  for (const [key, times] of recent) {
    const active = times.filter((time) => now - time < WINDOW_MS)
    if (active.length) recent.set(key, active)
    else recent.delete(key)
  }
  const times = recent.get(ip) ?? []
  if (times.length >= MAX_PER_WINDOW) return true
  recent.set(ip, [...times, now])
  return false
}

let gmail // Reused between requests so its connection can be too.

function getGmail(user, pass) {
  if (gmail?.user !== user || gmail?.pass !== pass) {
    const transport = createGmailTransport({ user, pass })
    gmail = { user, pass, warm: transport.warm, failing: transport.failing, mailer: nodemailer.createTransport(transport) }
  }
  return gmail
}

/** Watches for the admin's replies; see reply-relay.js. Needs a server that stays on. */
export function startReplies(env) {
  const user = env.GMAIL_USER?.trim()
  const pass = env.GMAIL_APP_PASSWORD?.replace(/\s/g, '')
  if (!user || !pass) return () => {}
  const from = env.MAIL_FROM?.trim() || user
  return startReplyRelay({ user, pass, from, replyTo: from, send: (email) => getGmail(user, pass).mailer.sendMail(email) })
}

const wait = (ms) => new Promise((resolve) => { setTimeout(resolve, ms) })

/** Sends one email, retrying temporary failures. Resolves to whether it was sent. */
async function deliver(mailer, email, label, retryDelays) {
  for (let attempt = 0; ; attempt++) {
    try {
      await mailer.sendMail(email)
      return true
    } catch (error) {
      console.error(`[contact] ${label} email failed (attempt ${attempt + 1}):`, error.code, error.message)
      const permanent = error.code === 'EAUTH' || error.responseCode >= 500
      if (permanent || attempt >= retryDelays.length) return false
      await wait(retryDelays[attempt])
    }
  }
}

/**
 * Validates one submission and answers at once. The emails go out afterwards as
 * `background`, which the host must keep alive until it settles.
 * `{ warm: true }` sends nothing: it only prepares the Gmail connection.
 */
export async function submitContact(data, { env, ip = 'unknown', transport, retryDelays = [3_000, 15_000] }) {
  const user = env.GMAIL_USER?.trim()
  const pass = env.GMAIL_APP_PASSWORD?.replace(/\s/g, '')
  if (data?.warm === true) {
    return { ...reply(200, { ok: true }), background: user && pass && !transport ? getGmail(user, pass).warm() : undefined }
  }

  const field = (key) => (typeof data?.[key] === 'string' ? data[key].trim() : '')
  const entry = { name: field('Name').replace(/\s+/g, ' '), email: field('Email'), message: field('Message') }

  if (!entry.name || !entry.email || !entry.message) return reply(400, { error: 'Please fill in your name, email and message.' })
  const problem = emailProblem(entry.email)
  if (problem) return reply(400, { error: problem, field: 'Email' })
  if (Object.keys(LIMITS).some((key) => entry[key].length > LIMITS[key])) return reply(400, { error: 'Your message is too long. Please shorten it and try again.' })

  const admin = env.CONTACT_TO?.trim() || user
  // A company address set up in Gmail under "Send mail as". Visitors then see and
  // reply to it; without it they see the Gmail account.
  const company = env.MAIL_FROM?.trim()
  const from = company || user
  if (!user || !pass) {
    console.error('[contact] GMAIL_USER and GMAIL_APP_PASSWORD must be set (see README.md).')
    return reply(503, { error: 'We could not send your message right now.' })
  }
  if (rateLimited(ip)) return reply(429, { error: 'Too many messages sent. Please try again in a few minutes.' })
  if (!await acceptsMail(entry.email.split('@').pop())) {
    return reply(400, { error: 'This email address cannot receive email. Please check the part after the @.', field: 'Email' })
  }

  const gmailAccount = transport ? null : getGmail(user, pass)
  const mailer = transport ?? gmailAccount.mailer

  const sendAdmin = async () => {
    const sent = await deliver(mailer, adminEmail(entry, from, admin, trackEnquiry(entry, { user, admin })), 'Admin', retryDelays)
    // The visitor may already have been thanked, so keep the enquiry recoverable.
    if (!sent) console.error('[contact] UNDELIVERED ENQUIRY:', JSON.stringify(entry))
    return sent
  }
  const sendConfirmation = () => deliver(mailer, confirmationEmail(entry, from, company || admin), 'Confirmation', retryDelays)

  // If Gmail is known to be failing, find out before thanking the visitor.
  if (gmailAccount?.failing()) {
    if (!await sendAdmin()) return reply(502, { error: 'We could not send your message right now.' })
    return { ...reply(200, { ok: true }), background: sendConfirmation() }
  }
  const background = sendAdmin().then((sent) => sent && sendConfirmation())
  return { ...reply(200, { ok: true }), background }
}
