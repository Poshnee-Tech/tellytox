import { ArrowRight } from 'lucide-react'
import { useState } from 'react'
import { contact } from '../content/site'
import { emailProblem } from '../lib/email'
import { Field } from './Forms'

const post = (data) => fetch('/api/contact/', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(data),
  signal: AbortSignal.timeout(60_000),
})

// Connects the server to Gmail while the visitor types, so sending is quick.
const prepare = () => { post({ warm: true }).catch(() => {}) }

const FAILED = 'We could not send your message right now.'

/** Email field that explains a mistake below the input and blocks submitting it. */
function EmailField() {
  const [error, setError] = useState('')
  return (
    <div className="field-checked">
      <Field
        label="Your Email*" name="Email" type="email" placeholder="info@biznov.net" required maxLength={254} autoComplete="email"
        aria-invalid={error ? true : undefined}
        aria-describedby="contact-email-error"
        onChange={({ target }) => {
          const problem = emailProblem(target.value)
          target.setCustomValidity(problem)
          // While typing, only update an error that is already showing.
          if (error) setError(problem)
        }}
        onBlur={({ target }) => { if (target.value) setError(emailProblem(target.value)) }}
        onInvalid={(event) => {
          event.preventDefault() // Replaces the browser's own popup.
          const { target } = event
          setError(emailProblem(target.value) || target.validationMessage)
          if (target.form.querySelector(':invalid') === target) target.focus()
        }}
      />
      <p className="field-error" id="contact-email-error" aria-live="polite">{error}</p>
    </div>
  )
}

/** The Contact page form. Unlike MailForm, it sends through /api/contact/. */
export default function ContactPageForm() {
  const [state, setState] = useState({ status: 'idle' })
  const sending = state.status === 'sending'

  async function onSubmit(event) {
    event.preventDefault()
    if (sending) return
    const form = event.currentTarget
    setState({ status: 'sending' })
    try {
      const response = await post(Object.fromEntries(new FormData(form)))
      const result = await response.json()
      if (result.field === 'Email') {
        // Shows the server's reason below the field, through its onInvalid.
        setState({ status: 'idle' })
        form.elements.Email.setCustomValidity(result.error)
        form.elements.Email.reportValidity()
        return
      }
      if (!response.ok || !result.ok) {
        setState({ status: 'error', error: result.error || FAILED })
        return
      }
      form.reset()
      setState({ status: 'sent' })
    } catch {
      setState({ status: 'error', error: FAILED })
    }
  }

  return (
    <form className="form" onSubmit={onSubmit} onFocus={prepare} aria-busy={sending}>
      <Field label="Your Name*" name="Name" placeholder="Andrew Davis Kino...." required maxLength={400} autoComplete="name" />
      <EmailField />
      <Field label="Message*" name="Message" as="textarea" rows={6} placeholder="Let tell us about your projects" required maxLength={2000} />
      <button className="btn btn-primary" type="submit" disabled={sending}>
        <span>{sending ? 'Sending…' : 'Submit Message'}</span>
        <ArrowRight size={18} aria-hidden="true" />
      </button>
      <p className="form-note" role="status">
        {sending && 'Sending your message…'}
        {state.status === 'sent' && 'Thank you! We’ve received your message. A confirmation email is on its way to you.'}
        {state.status === 'error' && <>{state.error} You can also write to <a href={`mailto:${contact.email}`}>{contact.email}</a>.</>}
      </p>
    </form>
  )
}
