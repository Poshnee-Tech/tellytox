import { emailProblem } from '../src/lib/email.js'

// Server-side only, so the EmailJS keys never reach the browser. Never import this from src/.

const ENDPOINT = 'https://api.emailjs.com/api/v1.0/email/send'
const LIMITS = { name: 400, email: 254, message: 2000 }
const WINDOW_MS = 10 * 60 * 1000
const MAX_PER_WINDOW = 10
const FAILED = 'We could not send your message right now.'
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

/** Checks one Contact page submission and sends it through EmailJS. */
export async function submitContact(data, { env, ip = 'unknown', request = fetch }) {
  const field = (key) => (typeof data?.[key] === 'string' ? data[key].trim() : '')
  const entry = { name: field('Name').replace(/\s+/g, ' '), email: field('Email'), message: field('Message') }

  if (!entry.name || !entry.email || !entry.message) return reply(400, { error: 'Please fill in your name, email and message.' })
  const problem = emailProblem(entry.email)
  if (problem) return reply(400, { error: problem })
  if (Object.keys(LIMITS).some((key) => entry[key].length > LIMITS[key])) return reply(400, { error: 'Your message is too long. Please shorten it and try again.' })

  const { EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, EMAILJS_PUBLIC_KEY, EMAILJS_PRIVATE_KEY, CONTACT_TO } = env
  if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY) {
    console.error('[contact] The EMAILJS_ settings are missing (see .env.example).')
    return reply(503, { error: FAILED })
  }
  if (rateLimited(ip)) return reply(429, { error: 'Too many messages sent. Please try again in a few minutes.' })

  const subject = `Website enquiry from ${entry.name.slice(0, 80)}`
  try {
    const response = await request(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        service_id: EMAILJS_SERVICE_ID,
        template_id: EMAILJS_TEMPLATE_ID,
        user_id: EMAILJS_PUBLIC_KEY,
        accessToken: EMAILJS_PRIVATE_KEY || undefined,
        // The EmailJS template decides which of these appear in the email, so the
        // usual names for each value are all provided.
        template_params: {
          name: entry.name,
          from_name: entry.name,
          email: entry.email,
          from_email: entry.email,
          reply_to: entry.email,
          subject,
          title: subject,
          message: entry.message,
          to_email: CONTACT_TO,
          time: new Date().toUTCString(),
        },
      }),
      signal: AbortSignal.timeout(20_000),
    })
    if (response.ok) return reply(200, { ok: true })
    console.error('[contact] EmailJS refused the email:', response.status, await response.text())
  } catch (error) {
    console.error('[contact] Could not reach EmailJS:', error.message)
  }
  return reply(502, { error: FAILED })
}
