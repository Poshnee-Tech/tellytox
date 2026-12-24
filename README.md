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
sends through EmailJS (below). All other forms open the visitor's email app
(`src/lib/mail.js`).

## Contact page email

The form sends each enquiry through [EmailJS](https://dashboard.emailjs.com), which delivers
it from the connected Outlook account. The browser only talks to `/api/contact/`,
which calls EmailJS from the server (`server/contact.js`), so the keys stay private. Set them
in `.env` (see `.env.example`) and in Vercel's environment variables, and turn on API access
for non-browser applications in EmailJS under Account > Security.
The recipient and the email's design are set in the EmailJS template, which can use
`{{name}}`, `{{email}}`, `{{subject}}`, `{{message}}`, `{{time}}` and `{{to_email}}`.

Ready-to-paste designs are in `emailjs/`: `admin-enquiry.html` for the main template and
`visitor-thank-you.html` for its Auto-Reply.
