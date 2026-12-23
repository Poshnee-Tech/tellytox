import { readFileSync } from 'node:fs'
import { SITE_NAME, SITE_URL, contact } from '../src/content/site.js'

// Email apps ignore most modern CSS, so the layout is tables with inline styles.
// The logo travels inside the email (cid:), so it needs no public image URL.
const LOGO = {
  filename: 'telly-tox-logo.png',
  content: readFileSync(new URL('./email-logo.png', import.meta.url)),
  contentType: 'image/png',
  contentDisposition: 'inline',
  cid: 'logo@tellytox',
}

const GREEN = '#167d5e'
const INK = '#12263f'
const BODY = '#4b5b6b'
const MINT = '#eff8f4'
const LINE = '#e3e9ec'
const PAGE = '#f3f5f7'
const FONT = "font-family:'Red Hat Text','Segoe UI',Helvetica,Arial,sans-serif;"
const TEXT = `${FONT}font-size:16px;line-height:26px;color:${BODY};`
const SITE_LABEL = SITE_URL.replace('https://', '')

const escapeHtml = (text) => text.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`)
const paragraph = (html) => `<p style="margin:0 0 16px;${TEXT}">${html}</p>`
const footerLink = (href, text) => `<a href="${href}" style="color:${GREEN};text-decoration:none;">${escapeHtml(text)}</a>`

/** The card around both emails: logo, heading, content, footer. */
function layout({ title, preview, content, footer }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light">
<meta name="supported-color-schemes" content="light">
<title>${title}</title>
<style>@media (max-width:480px){.pad{padding-left:24px!important;padding-right:24px!important}}</style>
</head>
<body style="margin:0;padding:0;background-color:${PAGE};">
<div style="display:none;max-height:0;overflow:hidden;">${preview}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${PAGE}"><tr><td align="center" style="padding:32px 12px;">
<!--[if mso]><table role="presentation" width="540" cellpadding="0" cellspacing="0" border="0"><tr><td><![endif]-->
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#ffffff" style="max-width:540px;border:1px solid ${LINE};border-radius:8px;">
<tr><td class="pad" align="left" style="padding:28px 40px 24px;border-bottom:1px solid ${LINE};"><a href="${SITE_URL}/" style="text-decoration:none;"><img src="cid:${LOGO.cid}" width="140" alt="Telly Tox" style="display:block;border:0;width:140px;height:auto;${FONT}font-size:22px;font-weight:700;color:${GREEN};"></a></td></tr>
<tr><td class="pad" align="left" style="padding:32px 40px;">
<h1 style="margin:0 0 18px;${FONT}font-size:24px;line-height:32px;font-weight:700;color:${INK};word-break:break-word;">${title}</h1>
${content}
</td></tr>
<tr><td class="pad" align="left" style="padding:18px 40px 20px;border-top:1px solid ${LINE};${FONT}font-size:14px;line-height:22px;color:${BODY};">${footer}</td></tr>
</table>
<!--[if mso]></td></tr></table><![endif]-->
</td></tr></table>
</body>
</html>`
}

const detail = (label, html) => `<tr>
<td width="64" valign="top" style="padding:0 12px 8px 0;${TEXT}">${label}</td>
<td valign="top" style="padding:0 0 8px;${TEXT}font-weight:600;color:${INK};word-break:break-word;">${html}</td>
</tr>`

/**
 * The enquiry, sent to the admin. `tracking` (see reply-relay.js) routes replies
 * through the relay; without it they go straight to the visitor.
 */
export function adminEmail({ name, email, message }, from, to, tracking) {
  const replyTo = tracking?.replyTo ?? { name, address: email }
  const mailto = `mailto:${encodeURIComponent(replyTo.address)}?subject=${encodeURIComponent(`Re: Your enquiry to ${SITE_NAME}`)}`
  return {
    from: { name: 'Telly Tox Website', address: from },
    to,
    replyTo,
    messageId: tracking?.messageId,
    headers: tracking?.headers,
    subject: `Website enquiry from ${name.slice(0, 80)}`,
    text: `New message from the Contact page\n\nName: ${name}\nEmail: ${email}\n\nMessage:\n${message}\n\nReply to: ${replyTo.address}`,
    html: layout({
      title: 'New enquiry',
      preview: escapeHtml(`${name}: ${message.slice(0, 120)}`),
      content: `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
${detail('Name', escapeHtml(name))}
${detail('Email', `<a href="${escapeHtml(mailto)}" style="color:${GREEN};text-decoration:none;">${escapeHtml(email)}</a>`)}
</table>
<p style="margin:14px 0 8px;${TEXT}font-weight:600;color:${INK};">Message</p>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 26px;"><tr>
<td bgcolor="${MINT}" style="padding:20px 22px;border-radius:6px;${TEXT}color:${INK};word-break:break-word;">${escapeHtml(message).replace(/\r?\n/g, '<br>')}</td>
</tr></table>
<table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>
<td bgcolor="${GREEN}" style="border-radius:6px;"><a href="${escapeHtml(mailto)}" style="display:inline-block;padding:13px 28px;${FONT}font-size:16px;line-height:22px;font-weight:600;color:#ffffff;text-decoration:none;">${name.length <= 30 ? `Reply to ${escapeHtml(name)}` : 'Reply'}</a></td>
</tr></table>`,
      footer: `Sent from the contact form on ${footerLink(`${SITE_URL}/contact/`, SITE_LABEL)}`,
    }),
    attachments: [LOGO],
  }
}

/** The admin's reply, passed on to the visitor. `body` comes from clean-reply.js. */
export function replyEmail({ name, email, body, attachments = [] }, from, replyTo) {
  const phone = contact.phones[0]
  return {
    from: { name: SITE_NAME, address: from },
    to: { name, address: email },
    replyTo,
    subject: `Re: Your enquiry to ${SITE_NAME}`,
    text: `${body.text}\n\n${SITE_NAME}\n${phone.label}\n${SITE_URL}`,
    html: layout({
      title: 'Reply to your enquiry',
      preview: escapeHtml(body.text.replace(/\s+/g, ' ').slice(0, 140)),
      content: `<div style="${TEXT}word-break:break-word;">${body.html}</div>
<p style="margin:26px 0 0;${TEXT}">Kind regards,<br><strong style="color:${INK};">${SITE_NAME}</strong></p>`,
      footer: `${footerLink(phone.href, phone.label)} &nbsp;&nbsp;|&nbsp;&nbsp; ${footerLink(`${SITE_URL}/`, SITE_LABEL)}`,
    }),
    attachments: [LOGO, ...attachments],
  }
}

/**
 * The visitor's confirmation. The address is unverified, so their message is not
 * echoed and link-like names are dropped: the form could otherwise relay spam.
 */
export function confirmationEmail({ name, email }, from, admin) {
  const safeName = name.length <= 60 && /^[\p{L}\p{M}' .’-]+$/u.test(name) && !/\.\S/.test(name)
  const greeting = safeName ? `Hello ${name},` : 'Hello,'
  const thanks = `Thank you for contacting ${SITE_NAME}. We have received your message, and a member of our team will reply to you by email.`
  const more = 'If you would like to add anything, simply reply to this email.'
  const phone = contact.phones[0]
  return {
    from: { name: SITE_NAME, address: from },
    to: email,
    replyTo: admin,
    subject: `We received your message – ${SITE_NAME}`,
    text: [greeting, thanks, more, `Kind regards,\n${SITE_NAME}`, `${phone.label}\n${SITE_URL}`].join('\n\n'),
    html: layout({
      title: 'Thank you for your message',
      preview: 'We have received it and will reply to you by email.',
      content: `${paragraph(escapeHtml(greeting))}
${paragraph(thanks)}
${paragraph(more)}
<p style="margin:26px 0 0;${TEXT}">Kind regards,<br><strong style="color:${INK};">${SITE_NAME}</strong></p>`,
      footer: `${footerLink(phone.href, phone.label)} &nbsp;&nbsp;|&nbsp;&nbsp; ${footerLink(`${SITE_URL}/`, SITE_LABEL)}`,
    }),
    attachments: [LOGO],
    headers: { 'Auto-Submitted': 'auto-replied' },
  }
}
