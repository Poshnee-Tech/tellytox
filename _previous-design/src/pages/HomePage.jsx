import { useState } from 'react'
import { ArrowRight, Check } from 'lucide-react'
import { Link } from 'react-router-dom'
import { serviceSummaries, siteImages, testimonials } from '../data/siteContent'
import { PrimaryButton, SectionHeading, ServiceCard } from '../components/SiteLayout'

const featuredServices = serviceSummaries.slice(0, 6)
const specializedServices = [
  'business-process-outsourcing',
  'content-marketing',
  'staff-augmentation',
  'aca-lead-generation',
  'medicare-enrollment',
  'final-expense-insurance-leads',
  'mva-lead-generation',
].map((slug) => serviceSummaries.find((service) => service.slug === slug))

function HomePage() {
  const [testimonialIndex, setTestimonialIndex] = useState(0)
  const activeTestimonial = testimonials[testimonialIndex]

  return (
    <main>
      <section className="home-hero">
        <div className="container home-hero-grid">
          <div className="home-hero-copy">
            <div className="hero-kicker">Welcome to our market strategy</div>
            <h1>Brand <em>Innovative</em> Marketing Solutions</h1>
            <PrimaryButton to="/appointment/">Book a Meeting</PrimaryButton>
          </div>
          <div className="home-hero-visual">
            <div className="hero-image-frame">
              <img src={siteImages.hero} alt="" fetchPriority="high" />
            </div>
            <div className="hero-orbit hero-orbit-one" />
            <div className="hero-orbit hero-orbit-two" />
          </div>
        </div>
      </section>

      <section className="intro-section section-pad">
        <div className="container">
          <SectionHeading title="What We Do ?" />
          <div className="featured-service-grid">
            {featuredServices.map((service, index) => <ServiceCard key={service.slug} index={index} service={service} />)}
          </div>
        </div>
      </section>

      <section className="about-teaser section-pad">
        <div className="container about-teaser-grid">
          <div className="about-photo-wrap">
            <img src={siteImages.customers} alt="" loading="lazy" />
          </div>
          <div className="about-teaser-copy">
            <span className="eyebrow eyebrow-dark">About Us</span>
            <h2>Where we transform visions into reality.</h2>
            <p>
              We are a full-service marketing agency dedicated to helping businesses thrive in today’s
              competitive market. Our team of experienced professionals combines creativity, strategy,
              and technology to deliver innovative marketing solutions that drive results.
            </p>
            <div className="stat-row">
              <div><strong>500<span>K+</span></strong><span>Qualified Leads Generated</span></div>
              <div><strong>6<span>K+</span></strong><span>Happy Customer</span></div>
            </div>
            <Link className="text-link text-link-dark" to="/about-us/">About Us <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>

      <section className="connection-section section-pad">
        <div className="container connection-grid">
          <div>
            <h2>Forge Powerful Customer Connections</h2>
            <p>
              At Telly Tox, we go beyond simple calls. We foster meaningful, compliant interactions
              that build trust and drive action. Our personalized, empathetic approach ensures your
              audience is engaged, informed, and ready to move forward.
            </p>
          </div>
          <div aria-label="70% Conversations, 20% Sales Funnel, 10% Continuous Coaching" className="connection-chart" role="img">
            <div className="growth-donut">
              <div className="donut-center"><strong>70%</strong><span>Conversations</span></div>
            </div>
            <div className="chart-legend">
              <div><i className="legend-conversations" /><strong>70%</strong><span>Conversations</span></div>
              <div><i className="legend-funnel" /><strong>20%</strong><span>Sales Funnel</span></div>
              <div><i className="legend-coaching" /><strong>10%</strong><span>Continuous Coaching</span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="growth-section section-pad">
        <div className="container growth-grid">
          <div className="growth-image">
            <img src={siteImages.offer} alt="" loading="lazy" />
          </div>
          <div className="growth-copy">
            <h2>Achieve Goals Faster with TellyTox</h2>
            <p className="growth-highlight">Accelerate Your Growth Trajectory</p>
            <p>
              We understand that in the competitive worlds of insurance and legal services, speed
              and efficiency are paramount. Telly Tox’s streamlined processes, cutting-edge dialing
              technology, and dedicated agent pods are engineered to deliver faster lead conversion
              and higher enrollment rates, maximizing your campaign’s velocity and ROI.
            </p>
            <ul className="check-list">
              {['Campaign Performance', 'Compliance Adherence', 'Lead Conversion Rate'].map((item) => (
                <li key={item}><span><Check size={14} /></span>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="services-section section-pad">
        <div className="container">
          <div className="section-heading-row">
            <SectionHeading
              align="left"
              eyebrow="Our Services"
              title="Our Specialized BPO & Lead Generation Services"
              description="Telly Tox BPO partners with you to target highly specific markets across the USA. We provide the human touch and expert telemarketing needed to turn prospects into loyal clients."
            />
            <Link className="button button-outline" to="/our-services/">View all Services <ArrowRight size={16} /></Link>
          </div>
          <div className="all-service-grid">
            {specializedServices.map((service, index) => (
              <ServiceCard key={service.slug} index={index} numbered service={service} />
            ))}
          </div>
        </div>
      </section>

      <section className="testimonial-section section-pad">
        <div className="container testimonial-grid">
          <div className="testimonial-aside">
            <h2>Trusted by Industry Leaders Across the USA</h2>
            <div aria-label="Testimonials" className="testimonial-controls">
              {testimonials.map((testimonial, index) => (
                <button
                  aria-label={`Go to slide ${index + 1}`}
                  aria-pressed={testimonialIndex === index}
                  className={testimonialIndex === index ? 'is-active' : ''}
                  key={testimonial.name}
                  onClick={() => setTestimonialIndex(index)}
                  type="button"
                />
              ))}
            </div>
          </div>
          <article aria-live="polite" className="testimonial-card">
            <div className="quote-mark">“</div>
            <blockquote>{activeTestimonial.quote}</blockquote>
            <div className="quote-person">
              <div className="quote-avatar">{activeTestimonial.name.split(' ').map((part) => part[0]).join('')}</div>
              <div><strong>{activeTestimonial.name}</strong><span>{activeTestimonial.role}</span></div>
            </div>
          </article>
        </div>
      </section>

      <section className="partners-section">
        <div className="container partners-inner">
          <span>Partnering with Global Brands Partners</span>
          <div className="partner-logos">
            <img alt="Meta Partner" loading="lazy" src={siteImages.meta} />
            <img alt="Google Cloud" loading="lazy" src={siteImages.googleCloud} />
            <img alt="Google Partner" loading="lazy" src={siteImages.googlePartner} />
            <img alt="Shopify" loading="lazy" src={siteImages.shopify} />
            <img alt="TikTok" loading="lazy" src={siteImages.tiktok} />
          </div>
        </div>
      </section>

      <section className="final-cta-section">
        <div className="container final-cta">
          <h2>Let’s discuss your goals and build a custom strategy to dominate your market.</h2>
          <PrimaryButton light to="/contact/">Get a Free Quote</PrimaryButton>
        </div>
      </section>
    </main>
  )
}

export default HomePage
