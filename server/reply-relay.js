import { randomBytes } from 'node:crypto'
import { ImapFlow } from 'imapflow'
import PostalMime from 'postal-mime'
import { cleanReply } from './clean-reply.js'
import { getGmail } from './contact.js'
import { replyEmail } from './email-templates.js'

/*
 * Lets the admin answer enquiries with a normal Gmail reply while the visitor gets
 * it in the company design. Enquiries have a reply address like
 * you+enquiry-<id>@gmail.com, which leads back to the admin's own mailbox. The relay
 * watches the Sent folder for replies to such addresses and sends them on.
 *
 * It opens only the Sent folder. That also makes it safe: nobody but the account
 * owner can put an email there, so strangers cannot make it send anything.
 */
const DONE = 'TellyToxRelayed' // Hidden marker on replies that were sent on.
const VISITOR_HEADER = 'x-enquiry-visitor'
const LOOK_BACK = 3 * 24 * 60 * 60 * 1000
const CHECK_EVERY = 60_000
const ENQUIRY_ID = /\benquiry-([a-f0-9]{16})@/

let connected = false

const enquiryMessageId = (id) => `<enquiry-${id}@tellytox.com>`

/**
 * Reply address and tracking headers for a new enquiry, or null when the relay is
 * not running: then replies must go straight to the visitor or they would be lost.
 */
export function trackEnquiry({ name, email }, { user, admin }) {
  if (!connected || user.toLowerCase() !== admin.toLowerCase()) return null
  const id = randomBytes(8).toString('hex')
  const [local, domain] = user.split('@')
  return {
    replyTo: { name, address: `${local}+enquiry-${id}@${domain}` },
    messageId: enquiryMessageId(id),
    headers: { [VISITOR_HEADER]: Buffer.from(JSON.stringify({ name: name.slice(0, 80), email })).toString('base64url') },
  }
}

/** The enquiry a sent email answers, or null if it is anything else. */
export function enquiryAnswered({ to = [], cc = [], inReplyTo = '' }, user) {
  const recipients = [...(to ?? []), ...(cc ?? [])].map(({ address }) => (address ?? '').toLowerCase())
  const own = user.toLowerCase()
  const [local] = own.split('@')
  const tagged = recipients.find((address) => address.startsWith(`${local}+enquiry-`))
  if (tagged) return tagged.match(ENQUIRY_ID)?.[1] ?? null
  // Gmail can address a reply to a self-sent email to the account itself.
  if (recipients.length && recipients.every((address) => address === own)) return inReplyTo?.match(ENQUIRY_ID)?.[1] ?? null
  return null
}

async function findVisitor(client, id) {
  const uids = await client.search({ header: { 'message-id': enquiryMessageId(id) } }, { uid: true })
  if (!uids?.length) return null
  const { headers } = await client.fetchOne(String(uids[0]), { headers: [VISITOR_HEADER] }, { uid: true })
  const value = headers.toString('utf8').replace(/\r?\n\s+/g, '').match(/^x-enquiry-visitor:\s*(\S+)/im)?.[1]
  return value ? JSON.parse(Buffer.from(value, 'base64url').toString('utf8')) : null
}

function startReplyRelay({ user, pass, from, replyTo, send }) {
  const handled = new Set()
  let client
  let timer
  let retry
  let stopped = false
  let busy = false
  let again = false

  async function relay(uid, id) {
    const visitor = await findVisitor(client, id)
    if (!visitor) throw new Error('the original enquiry was not found in the Sent folder')
    const { source } = await client.fetchOne(String(uid), { source: true }, { uid: true })
    const reply = await PostalMime.parse(source)
    const body = cleanReply(reply)
    const attachments = reply.attachments
      .map(({ filename, content, mimeType, contentId, related }) => ({
        filename: filename || 'attachment', content: Buffer.from(content), contentType: mimeType, cid: contentId?.replace(/^<|>$/g, ''), related,
      }))
      // Leaves out images that belong only to the quoted email, such as our logo.
      .filter(({ cid, related }) => !related || (cid && body.html.includes(`cid:${cid}`)))
    if (!body.text && !attachments.length && !body.html.includes('<img')) {
      console.error('[reply] Skipped an empty reply.')
      handled.add(uid)
      return
    }
    await send(replyEmail({ ...visitor, body, attachments }, from, replyTo))
    handled.add(uid) // Before marking, so a failed marker cannot cause a second email.
    await client.messageFlagsAdd(String(uid), [DONE], { uid: true })
    console.log('[reply] Sent a reply to the visitor in the company design.')
  }

  async function check() {
    if (busy) {
      again = true
      return
    }
    busy = true
    try {
      do {
        again = false
        const uids = await client.search({ since: new Date(Date.now() - LOOK_BACK), unKeyword: DONE }, { uid: true })
        const fresh = (uids || []).filter((uid) => !handled.has(uid))
        const replies = []
        if (fresh.length) {
          for await (const { uid, envelope } of client.fetch(fresh, { envelope: true }, { uid: true })) {
            const id = enquiryAnswered(envelope, user)
            if (id) replies.push([uid, id])
            else handled.add(uid)
          }
        }
        for (const [uid, id] of replies) {
          try {
            await relay(uid, id)
          } catch (error) {
            console.error('[reply] NOT SENT to the visitor yet, will retry:', error.code ?? '', error.message)
          }
        }
      } while (again && !stopped)
    } catch (error) {
      if (!stopped) console.error('[reply] Could not check the Sent folder:', error.code ?? '', error.message)
    } finally {
      busy = false
    }
  }

  async function connect() {
    client = new ImapFlow({ host: 'imap.gmail.com', port: 993, secure: true, auth: { user, pass }, logger: false })
    const current = client
    let closed = false
    const reconnect = (delay) => {
      if (closed) return
      closed = true
      connected = false
      clearInterval(timer)
      if (!stopped) retry = setTimeout(connect, delay)
    }
    current.on('error', () => {}) // Always followed by 'close'.
    current.on('close', () => reconnect(15_000))
    try {
      await current.connect()
      const sent = (await current.list()).find(({ specialUse }) => specialUse === '\\Sent')
      if (!sent) throw new Error('no Sent folder')
      await current.mailboxOpen(sent.path)
      if (stopped) {
        current.close()
        return
      }
      connected = true
      console.log('[reply] Watching for replies to enquiries.')
      current.on('exists', check)
      timer = setInterval(check, CHECK_EVERY)
      await check()
    } catch (error) {
      if (!stopped) console.error('[reply] Could not connect to Gmail:', error.code ?? '', error.responseText ?? error.message)
      reconnect(error.authenticationFailed ? 10 * 60_000 : 30_000)
      current.close()
    }
  }

  connect()
  return () => {
    stopped = true
    connected = false
    clearInterval(timer)
    clearTimeout(retry)
    client.close()
  }
}

/** Watches for the admin's replies; returns a function that stops it. Needs a server that stays on. */
export function startReplies(env) {
  const user = env.GMAIL_USER?.trim()
  const pass = env.GMAIL_APP_PASSWORD?.replace(/\s/g, '')
  if (!user || !pass) return () => {}
  const from = env.MAIL_FROM?.trim() || user
  return startReplyRelay({ user, pass, from, replyTo: from, send: (email) => getGmail(user, pass).mailer.sendMail(email) })
}
