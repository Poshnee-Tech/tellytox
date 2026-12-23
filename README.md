# Telly Tox website (React)

React 19, Vite and React Router rebuild of https://tellytox.com/.

    npm install
    npm run dev       # local development
    npm run build     # production build in dist/
    npm run preview   # serve the production build

- `src/content/` – all text and data, taken from the live site
- `src/components/` – shared UI (header, hero slider, footer, cards, forms)
- `src/pages/` – one file per page type
- `src/styles/` – design tokens in `base.css`, then layout, home and page styles
- `public/images/` – original site images as responsive WebP
- `_previous-design/` – backup of the earlier version, not used by the build

Vercel: import the repository and deploy; `vercel.json` holds the build settings and
sends page addresses to `index.html`, because routing is client-side.
Social profile URLs go in `src/content/site.js`. The Contact page form
sends through Gmail (below). All other forms open the visitor's email app
(`src/lib/mail.js`).

## Contact page email

The form posts to `/api/contact/`, which emails the admin and sends the visitor a
confirmation. The email designs are in
`server/email-templates.js`. The logic is in `server/contact.js`, and
`server/gmail-transport.js` keeps a Gmail connection ready so sending is quick; Vite serves it locally and
`api/contact.js` serves it on Vercel. Set these in `.env` (ignored by git), and in the
Vercel project's environment variables for production:

    GMAIL_USER=you@gmail.com
    GMAIL_APP_PASSWORD=       # https://myaccount.google.com/apppasswords
    CONTACT_TO=you@gmail.com  # where submissions are delivered
    MAIL_FROM=                # optional: company address verified in Gmail "Send mail as"

The admin answers an enquiry with a normal Gmail reply. `server/reply-relay.js` finds it in
the Sent folder and emails it to the visitor in the company design. This needs a server
that stays on (`npm run dev` or `npm run preview`, only one at a time). On Vercel it does
not run, and replies go to the visitor as plain Gmail messages.
