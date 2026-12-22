import { useState } from 'react'
import { ArrowDown, ArrowRight, ArrowUpRight, Menu, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import { serviceSummaries } from '../data/siteContent'

function Brand({ inverse = false }) {
  return (
    <Link aria-label="Telly Tox home" className={`brand${inverse ? ' brand-inverse' : ''}`} to="/">
      <span className="brand-mark" aria-hidden="true">
        <svg viewBox="0 0 42 42" fill="none">
          <path d="M21 2.5 39.5 13.2v15.6L21 39.5 2.5 28.8V13.2L21 2.5Z" />
          <path d="m18.2 12.2 12.1 8.8-12.1 8.8V12.2Z" />
          <path d="m12.2 18.5 7.7 2.5-7.7 2.5v-5Z" />
        </svg>
      </span>
      <span className="brand-word">Telly<span>Tox</span></span>
    </Link>
  )
}

function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Brand />
        <button
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="menu-toggle"
          onClick={() => setMenuOpen((isOpen) => !isOpen)}
          type="button"
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav aria-label="Main navigation" className={`main-nav${menuOpen ? ' is-open' : ''}`}>
          <Link onClick={closeMenu} to="/">Home</Link>
          <Link onClick={closeMenu} to="/about-us/">About Us</Link>
          <div className="nav-dropdown">
            <Link aria-haspopup="true" className="nav-dropdown-trigger" onClick={closeMenu} to="/our-services/">
              Services <ArrowDown aria-hidden="true" size={13} />
            </Link>
            <div className="nav-dropdown-panel">
              <div className="nav-service-list">
                {serviceSummaries.map((service) => (
                  <Link key={service.slug} onClick={closeMenu} to={`/${service.slug}/`}>
                    <span>{service.menuTitle || service.title}</span>
                    <ArrowUpRight aria-hidden="true" size={14} />
                  </Link>
                ))}
              </div>
              <Link className="nav-all-services" onClick={closeMenu} to="/our-services/">
                Our Services <ArrowRight aria-hidden="true" size={15} />
              </Link>
            </div>
          </div>
          <Link onClick={closeMenu} to="/blog/">Blog</Link>
          <Link onClick={closeMenu} to="/contact/">Contact</Link>
        </nav>
      </div>
    </header>
  )
}

function SiteFooter() {
  const [submitted, setSubmitted] = useState(false)

  function handleNewsletterSubmit(event) {
    event.preventDefault()
    const email = new FormData(event.currentTarget).get('email')
    window.location.href = `mailto:info@tellytox.com?subject=${encodeURIComponent('Newsletter subscription')}&body=${encodeURIComponent(email)}`
    setSubmitted(true)
  }

  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-about">
          <Brand inverse />
          <p>
            Telly Tox BPO is a trusted partner for telemarketing, lead generation, and outsourcing solutions
            in high-compliance industries like Insurance (ACA, Medicare, Final Expense) and Legal (MVA).
            We deliver compliant, high-converting leads and appointments across the USA, while also providing
            full-scale BPO services including inbound and outbound call centers, quality assurance, lead
            screening, and client retention programs to help businesses grow efficiently and cost-effectively.
          </p>
        </div>
        <div className="footer-column">
          <h2>Solutions</h2>
          <Link to="/aca-lead-generation/">ACA Lead Generation</Link>
          <Link to="/final-expense-insurance-leads/">Final Expense Leads</Link>
          <Link to="/medicare-enrollment/">Medicare Enrollment</Link>
          <Link to="/mva-lead-generation/">MVA Lead Generation</Link>
        </div>
        <div className="footer-column">
          <h2>Other links</h2>
          <Link to="/about-us/">About Us</Link>
          <Link to="/appointment/">Appointment</Link>
          <Link to="/our-services/">Our Services</Link>
          <Link to="/contact/">Contact Us</Link>
        </div>
        <div className="footer-column footer-newsletter">
          <h2>Newsletter</h2>
          <form onSubmit={handleNewsletterSubmit}>
            <label className="sr-only" htmlFor="newsletter-email">Your Email Address</label>
            <input id="newsletter-email" name="email" placeholder="Your Email Address" required type="email" />
            <button type="submit">Subscribe Now <ArrowRight aria-hidden="true" size={15} /></button>
          </form>
          {submitted && <p aria-live="polite">Your email app should open to complete the subscription.</p>}
        </div>
      </div>
      <div className="container footer-bottom">
        <span>Copyright 2025 Telly Tox BPO. All Rights Reserved.</span>
        <div>
          <Link to="/terms-conditions/">Terms &amp; Conditions</Link>
          <Link to="/privacy-policy/">Privacy Policy</Link>
        </div>
      </div>
    </footer>
  )
}

function SiteLayout({ children }) {
  return (
    <div className="site-shell">
      <SiteHeader />
      {children}
      <SiteFooter />
    </div>
  )
}

function SectionHeading({ eyebrow, title, description, align = 'center' }) {
  return (
    <div className={`section-heading section-heading-${align}`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  )
}

function PageIntro({ title, description, image, compact = false }) {
  return (
    <section className={`page-intro${compact ? ' page-intro-compact' : ''}`}>
      <div className="container page-intro-grid">
        <div className="page-intro-copy">
          <h1>{title}</h1>
          {description && <p>{description}</p>}
        </div>
        {image && (
          <div className="page-intro-image">
            <img src={image} alt="" loading="eager" />
          </div>
        )}
      </div>
    </section>
  )
}

function PrimaryButton({ children, to = '/contact/', light = false }) {
  return (
    <Link className={`button ${light ? 'button-light' : 'button-lime'}`} to={to}>
      {children}<ArrowUpRight aria-hidden="true" size={17} />
    </Link>
  )
}

function ServiceCard({ service, index = 0, numbered = false }) {
  return (
    <Link className="service-card" to={`/${service.slug}/`}>
      <div className="service-card-top">
        {numbered && <span className="service-number">{String(index + 1).padStart(2, '0')}.</span>}
        <span className="service-arrow"><ArrowUpRight aria-hidden="true" size={18} /></span>
      </div>
      <h3>{service.title}</h3>
      <p>{service.summary}</p>
      <span className="text-link">Learn more <ArrowRight aria-hidden="true" size={15} /></span>
    </Link>
  )
}

function ContactForm({ kind = 'contact' }) {
  const [submitted, setSubmitted] = useState(false)
  const isAppointment = kind === 'appointment'

  function handleSubmit(event) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const name = formData.get('name')
    const email = formData.get('email')
    const message = formData.get('message')
    const subject = isAppointment ? 'Appointment request — Telly Tox' : 'Website enquiry — Telly Tox'
    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`
    window.location.href = `mailto:info@tellytox.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setSubmitted(true)
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-grid">
        <label>
          Your Name*
          <input autoComplete="name" name="name" required />
        </label>
        <label>
          Your Email*
          <input autoComplete="email" name="email" required type="email" />
        </label>
      </div>
      <label>
        Message*
        <textarea name="message" required rows="5" />
      </label>
      <div className="form-submit-row">
        <button className="button button-lime" type="submit">
          Send Message <ArrowUpRight aria-hidden="true" size={17} />
        </button>
      </div>
      {submitted && (
        <p aria-live="polite" className="form-feedback">
          Your email app should open with your message addressed to info@tellytox.com.
        </p>
      )}
    </form>
  )
}

export {
  Brand,
  ContactForm,
  PageIntro,
  PrimaryButton,
  SectionHeading,
  ServiceCard,
  SiteFooter,
  SiteHeader,
  SiteLayout,
}
