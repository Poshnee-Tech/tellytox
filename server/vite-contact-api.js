import { submitContact } from './contact.js'
import { startReplies, trackEnquiry } from './reply-relay.js'

const MAX_BODY = 20_000

// Vite reloads this module when it restarts, so the running watcher is kept globally.
const WATCHER = Symbol.for('tellytox.replies')

/** Serves POST /api/contact/ from `npm run dev` and `npm run preview`. */
export function contactApi(env) {
  async function handle(req, res) {
    const send = (status, body) => {
      res.statusCode = status
      res.setHeader('Content-Type', 'application/json')
      res.end(JSON.stringify(body))
    }
    if (req.method !== 'POST') return send(405, { error: 'Method not allowed.' })
    // Requiring JSON makes browsers preflight cross-site requests.
    if (!req.headers['content-type']?.startsWith('application/json')) return send(415, { error: 'Unsupported format.' })
    try {
      const chunks = []
      let size = 0
      for await (const chunk of req) {
        size += chunk.length
        if (size > MAX_BODY) return send(413, { error: 'Your message is too long.' })
        chunks.push(chunk)
      }
      let data
      try {
        data = JSON.parse(Buffer.concat(chunks).toString('utf8'))
      } catch {
        return send(400, { error: 'Invalid request.' })
      }
      const { status, body } = await submitContact(data, { env, ip: req.socket.remoteAddress, track: trackEnquiry })
      send(status, body)
    } catch (error) {
      console.error('[contact]', error)
      send(500, { error: 'We could not send your message right now.' })
    }
  }
  const attach = (server) => { server.middlewares.use('/api/contact', handle) }
  const attachWithReplies = (server) => {
    attach(server)
    globalThis[WATCHER]?.()
    globalThis[WATCHER] = startReplies(env)
  }
  return { name: 'contact-api', configureServer: attachWithReplies, configurePreviewServer: attachWithReplies }
}
