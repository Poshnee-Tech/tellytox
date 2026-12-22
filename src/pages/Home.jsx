import HeroSlider from '../components/HeroSlider'
import Img from '../components/Img'
import Seo from '../components/Seo'
import ServiceSlider from '../components/ServiceSlider'
import { SpecializedServices } from '../components/sections'
import { Button, Figure, Reveal, Stat, Tag, VideoPhoto } from '../components/ui'
import { bars, mix, partners, testimonials } from '../content/home'

function WhatWeDo() {
  return (
    <section className="section">
      <ServiceSlider />
    </section>
  )
}

function About() {
  return (
    <section className="section section-mint">
      <div className="wrap split">
        <Reveal>
          <Tag>About Us</Tag>
          <h2>Where we transform visions into reality.</h2>
          <p className="lead">We are a full-service marketing agency dedicated to helping businesses thrive in today’s competitive market. Our team of experienced professionals combines creativity, strategy, and technology to deliver innovative marketing solutions that drive results.</p>
          <div className="about-act">
            <Button to="/about-us/">About Us</Button>
            <Img name="customers" className="customers" alt="Happy Customer, 4.5, 1k Rating" />
          </div>
        </Reveal>
        <Reveal className="about-side" delay={120}>
          <VideoPhoto />
          <div className="stats">
            <Stat value={500} suffix="k+" label="Qualified Leads Generated" />
            <Stat value={6} suffix="K+" label="Happy Customer" />
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function Connections() {
  return (
    <section className="connect">
      <div className="connect-band">
        <div className="connect-photo">
          <Img name="image-1" alt="Four colleagues discussing work around a table" sizes="(min-width: 1000px) 56vw, 100vw" />
        </div>
        <div className="wrap">
          <Reveal className="connect-copy">
            <h2>Forge Powerful <span>Customer Connections</span></h2>
            <p className="lead">At Telly Tox, we go beyond simple calls. We foster meaningful, compliant interactions that build trust and drive action. Our personalized, empathetic approach ensures your audience is engaged, informed, and ready to move forward.</p>
            <div className="goals">
              <h3>Achieve Goals Faster with TellyTox</h3>
              <p className="goals-sub">Accelerate Your Growth Trajectory</p>
              <p>We understand that in the competitive worlds of insurance and legal services, speed and efficiency are paramount. Telly Tox’s streamlined processes, cutting-edge dialing technology, and dedicated agent pods are engineered to deliver faster lead conversion and higher enrollment rates, maximizing your campaign’s velocity and ROI.</p>
            </div>
          </Reveal>
        </div>
      </div>
      <div className="wrap">
        <ul className="figures">
          {[...mix, ...bars].map((f) => <Figure key={f.label} {...f} />)}
        </ul>
      </div>
    </section>
  )
}

function Testimonials() {
  return (
    <section className="section section-mint">
      <div className="wrap">
        <Reveal className="voices-head">
          <Tag>Testimonials</Tag>
          <h2>Trusted by Industry Leaders Across the USA</h2>
        </Reveal>
        <div className="voices">
          {testimonials.map((t, i) => (
            <Reveal as="figure" className="voice" delay={i * 90} key={t.name}>
              <svg viewBox="0 0 48 36" aria-hidden="true"><path d="M0 36V21C0 9 6 2 18 0l2 5c-6 2-9 6-9 11h9v20H0Zm27 0V21c0-12 6-19 18-21l2 5c-6 2-9 6-9 11h9v20H27Z" /></svg>
              <blockquote>{t.quote}</blockquote>
              <figcaption>
                <Img name={t.image} sizes="54px" />
                <span><strong>{t.name}</strong>{t.role}</span>
              </figcaption>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Partners() {
  return (
    <section className="wrap partners">
      <Reveal>
        <h2>Partnering with Global Brands Partners</h2>
        <ul>{partners.map(([name, alt]) => <li key={name}><Img name={name} alt={alt} /></li>)}</ul>
      </Reveal>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Seo description="We are a full-service marketing agency dedicated to helping businesses thrive in today’s competitive market." />
      <HeroSlider />
      <WhatWeDo />
      <About />
      <Connections />
      <SpecializedServices />
      <Testimonials />
      <Partners />
    </>
  )
}
