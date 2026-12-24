import { submitContact } from '../server/contact.js'

// Vercel function: the production counterpart of server/vite-contact-api.js.
export async function POST(request) {
  if (!request.headers.get('content-type')?.startsWith('application/json')) {
    return Response.json({ error: 'Unsupported format.' }, { status: 415 })
  }
  let data
  try {
    data = await request.json()
  } catch {
    return Response.json({ error: 'Invalid request.' }, { status: 400 })
  }
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0].trim()
  const { status, body } = await submitContact(data, { env: process.env, ip })
  return Response.json(body, { status })
}
