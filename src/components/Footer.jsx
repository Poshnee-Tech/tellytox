import { Link } from 'react-router-dom'
import { footer, socials } from '../content/site'
import { Field, MailForm } from './Forms'
import Img from './Img'
import Social from './Social'
import { Button, Reveal } from './ui'

export function CallToAction() {
  return (
    <section className="wrap cta-wrap">
      <Reveal className="cta">
        <h2>Let's discuss your goals and build a custom strategy to dominate your market.</h2>
        <Button to="/contact/" variant="light">Get a Free Quote</Button>
      </Reveal>
    </section>
  )
}

const LinkList = ({ title, items }) => (
  <div>
    <h3>{title}</h3>
    <ul className="footer-links">
      {items.map(([label, to]) => <li key={to}><Link to={to}>{label}</Link></li>)}
    </ul>
  </div>
)

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-top">
          <Link className="footer-logo" to="/" aria-label="Telly Tox home">
            <Img name="tellytox-logo" alt="Telly Tox Logo" sizes="200px" />
          </Link>
          <Social items={socials.footer} />
        </div>
        <div className="footer-grid">
          <div>
            <h3>Telly Tox</h3>
            <p>{footer.about}</p>
          </div>
          <LinkList title="Solutions" items={footer.solutions} />
          <LinkList title="Other links" items={footer.other} />
          <div>
            <h3>Newsletter</h3>
            <MailForm subject="Newsletter subscription" submit="Subscribe Now" className="form-news">
              <Field label="Your Email Address" hideLabel name="Email" type="email" placeholder="Your Email Address" required autoComplete="email" />
            </MailForm>
          </div>
        </div>
        <div className="footer-end">
          <p>Copyright 2025 Telly Tox BPO. All Rights Reserved.</p>
          <p><Link to="/terms-conditions/">Terms &amp; Conditions</Link><Link to="/privacy-policy/">Privacy Policy</Link></p>
        </div>
      </div>
    </footer>
  )
}
