import { ArrowRight } from 'lucide-react'
import { useState } from 'react'
import { contact } from '../content/site'
import { sendByEmail } from '../lib/mail'

export function MailForm({ subject, submit, className = '', children }) {
  const [sent, setSent] = useState(false)
  return (
    <form
      className={`form ${className}`}
      onSubmit={(event) => {
        event.preventDefault()
        sendByEmail(subject, event.currentTarget)
        setSent(true)
      }}
    >
      {children}
      <button className="btn btn-primary" type="submit">
        <span>{submit}</span>
        <ArrowRight size={18} aria-hidden="true" />
      </button>
      <p className="form-note" role="status">
        {sent && <>Your email app should open with this ready to send. If it doesn’t, write to <a href={`mailto:${contact.email}`}>{contact.email}</a>.</>}
      </p>
    </form>
  )
}

export function Field({ label, name, as: Input = 'input', hideLabel = false, ...rest }) {
  return (
    <label className="field">
      <span className={hideLabel ? 'sr' : ''}>{label}</span>
      <Input name={name} {...rest} />
    </label>
  )
}

export function ContactForm() {
  return (
    <MailForm subject="Website enquiry" submit="Submit Message">
      <Field label="Your Name*" name="Name" placeholder="Andrew Davis Kino...." required maxLength={400} autoComplete="name" />
      <Field label="Your Email*" name="Email" type="email" placeholder="info@biznov.net" required maxLength={400} autoComplete="email" />
      <Field label="Message*" name="Message" as="textarea" rows={6} placeholder="Let tell us about your projects" required maxLength={2000} />
    </MailForm>
  )
}
