import { Mail, MapPin, Phone } from 'lucide-react'
import ContactPageForm from '../components/ContactPageForm'
import Seo from '../components/Seo'
import { PageBanner, Reveal, Tag } from '../components/ui'
import { contact } from '../content/site'

export default function Contact() {
  return (
    <>
      <Seo title="Contact" description={`Love to hear from you. Get in touch! ${contact.address.join(' ')} ${contact.phones[0].label} ${contact.email}`} />
      <PageBanner title="Contact" trail={[['Contact']]} />
      <section className="section">
        <div className="wrap contact">
          <Reveal>
            <Tag>Get In Touch</Tag>
            <h2>Love to hear from you</h2>
            <ul className="contact-list">
              <li><MapPin aria-hidden="true" /><address>{contact.address[0]}<br />{contact.address[1]}</address></li>
              <li><Phone aria-hidden="true" /><span>{contact.phones.map((p) => <a href={p.href} key={p.href}>{p.label}</a>)}</span></li>
              <li><Mail aria-hidden="true" /><a href={`mailto:${contact.email}`}>{contact.email}</a></li>
            </ul>
          </Reveal>
          <Reveal className="panel" delay={120}>
            <h2>Get in touch!</h2>
            <ContactPageForm />
          </Reveal>
        </div>
      </section>
    </>
  )
}
