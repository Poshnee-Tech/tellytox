import { contact } from '../content/site'

/**
 * There is no backend in this project, so forms open the visitor's email app
 * with the message ready to send to the Telly Tox inbox.
 */
export function sendByEmail(subject, form) {
  const lines = [...new FormData(form).entries()]
    .filter(([, value]) => String(value).trim())
    .map(([key, value]) => `${key}: ${value}`)
  window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`
}
