import sanitizeHtml from 'sanitize-html'

const QUOTED = /\b(gmail_quote|gmail_quote_container|gmail_attr|gmail_signature|gmail_signature_prefix|gmail_extra)\b/

const escapeHtml = (text) => text.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`)
const decode = (html) => html.replace(/&nbsp;|\u00a0/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&')

/** Removes a quoted email from the end of a plain-text reply, with its "On … wrote:" line. */
export function stripQuotedText(text) {
  const lines = text.replace(/\r\n/g, '\n').trimEnd().split('\n')
  let end = lines.length
  while (end > 0 && (lines[end - 1].startsWith('>') || !lines[end - 1].trim())) end--
  if (!lines.slice(end).some((line) => line.startsWith('>'))) return lines.join('\n').trim()
  if (lines[end - 1]?.trimEnd().endsWith(':')) {
    // The attribution can wrap over several lines; it starts at the one with the date.
    let start = end - 1
    while (start > 0 && end - start < 4 && !/\b\d{4}\b/.test(lines[start]) && lines[start - 1].trim()) start--
    end = /\b\d{4}\b/.test(lines[start]) ? start : end - 1
  }
  return lines.slice(0, end).join('\n').trim()
}

/** What the admin wrote, as simple HTML and text, without the quoted email or Gmail signature. */
export function cleanReply({ html, text }) {
  if (!html) {
    const plain = stripQuotedText(text ?? '')
    return { html: escapeHtml(plain).replace(/\n/g, '<br>'), text: plain }
  }
  const clean = sanitizeHtml(html, {
    allowedTags: ['p', 'div', 'br', 'b', 'strong', 'i', 'em', 'u', 's', 'a', 'ul', 'ol', 'li', 'img'],
    allowedAttributes: { a: ['href', 'style'], img: ['src', 'alt', 'style'] },
    allowedSchemes: ['http', 'https', 'mailto', 'tel'],
    allowedSchemesByTag: { img: ['cid', 'http', 'https'] },
    exclusiveFilter: ({ attribs }) => QUOTED.test(attribs.class ?? ''),
    transformTags: {
      a: (tagName, { href }) => ({ tagName, attribs: { href: href ?? '', style: 'color:#167d5e;' } }),
      img: (tagName, { src, alt }) => ({ tagName, attribs: { src: src ?? '', alt: alt ?? '', style: 'max-width:100%;height:auto;' } }),
    },
  })
    // Gmail leaves empty lines between the reply and what it quotes.
    .replace(/^(?:\s|<br \/>|<div>\s*<\/div>|<div><br \/><\/div>)+/, '')
    .replace(/(?:\s|<br \/>|<div>\s*<\/div>|<div><br \/><\/div>)+$/, '')
  const plain = decode(clean.replace(/<div><br \/><\/div>/g, '\n').replace(/<br \/>|<\/(?:p|div|li)>/g, '\n').replace(/<(?:div|ul|ol)>/g, '\n').replace(/<[^>]+>/g, ''))
  return { html: clean, text: plain.replace(/\n{3,}/g, '\n\n').trim() }
}
