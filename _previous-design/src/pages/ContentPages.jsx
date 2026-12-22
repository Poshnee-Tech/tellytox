import { ArrowRight, ArrowUpRight, Check, MapPin, Phone, Mail } from 'lucide-react'
import { Link } from 'react-router-dom'
import {
  blogPosts,
  genericChecklist,
  genericPostSections,
  legalContent,
  portfolioSlugs,
  processSteps,
  serviceSummaries,
  siteImages,
  testimonials,
  teamSlugs,
} from '../data/siteContent'
import {
  ContactForm,
  PageIntro,
  PrimaryButton,
  SectionHeading,
  ServiceCard,
} from '../components/SiteLayout'

function ProcessList({ steps = processSteps }) {
  return (
    <div className="process-grid">
      {steps.map(([number, title, copy], index) => (
        <article className="process-card" key={`${number}-${title}-${index}`}>
          <span className="process-number">{number}</span>
          <span className="process-stem" />
          <h3>{title}</h3>
          <p>{copy}</p>
        </article>
      ))}
    </div>
  )
}

function FeatureGrid({ cards, numbered = false }) {
  return (
    <div className="feature-grid">
      {cards.map(([title, copy], index) => (
        <article className="feature-card" key={`${title}-${index}`}>
          <span className="feature-card-index">{numbered ? `0${index + 1}` : '✳'}</span>
          <h3>{title}</h3>
          <p>{copy}</p>
        </article>
      ))}
    </div>
  )
}

function BulletList({ bullets }) {
  if (!bullets?.length) return null
  return (
    <ul className="check-list detail-check-list">
      {bullets.map((item) => {
        const [title, description] = Array.isArray(item) ? item : ['', item]
        return (
          <li key={title || description}>
            <span><Check size={14} /></span>
            <div>{title && <strong>{title}: </strong>}{description}</div>
          </li>
        )
      })}
    </ul>
  )
}

function ContentSection({ section, index }) {
  return (
    <section className={`service-detail-section${index % 2 ? ' section-tint' : ''}`} key={section.title}>
      <div className="container">
        <div className="service-detail-heading">
          <h2>{section.title}</h2>
          {section.subtitle && <p>{section.subtitle}</p>}
          {section.body && <p>{section.body}</p>}
        </div>
        {section.cards && <FeatureGrid cards={section.cards} numbered={section.cards.length > 3} />}
        {section.bullets && <BulletList bullets={section.bullets} />}
        {section.after && <p className="service-after">{section.after}</p>}
        {section.compliance && (
          <div className="compliance-pills">
            {section.compliance.map((item) => <span key={item}><Check size={14} />{item}</span>)}
          </div>
        )}
      </div>
    </section>
  )
}

function ServicesPage() {
  return (
    <main>
      <PageIntro
        title="Our Specialized BPO & Lead Generation Services"
        description="Telly Tox BPO partners with you to target highly specific markets across the USA. We provide the human touch and expert telemarketing needed to turn prospects into loyal clients."
        image={siteImages.heroAlt}
      />
      <section className="service-directory section-pad">
        <div className="container">
          <div className="all-service-grid">
            {serviceSummaries
              .map((service, index) => <ServiceCard key={service.slug} index={index} numbered service={service} />)}
          </div>
        </div>
      </section>
      <section className="process-section section-pad section-tint">
        <div className="container">
          <SectionHeading
            eyebrow="Work Process"
            title="Our Proven Process for Driving Your Growth"
            description="Transparency and results are at the core of what we do. Here’s how we partner with you to ensure success."
          />
          <ProcessList />
        </div>
      </section>
    </main>
  )
}

function ServicePage({ service }) {
  return (
    <main>
      <PageIntro
        title={service.title}
        description={service.summary}
        image={service.image}
      />
      <section className="service-overview section-pad">
        <div className="container service-overview-grid">
          <div>
            {service.intro && <p className="service-intro-copy">{service.intro}</p>}
            {service.extraIntro?.map((paragraph) => <p className="service-extra-copy" key={paragraph}>{paragraph}</p>)}
            {service.afterCopy && <p className="service-extra-copy">{service.afterCopy}</p>}
            <BulletList bullets={service.bullets} />
          </div>
        </div>
      </section>
      {service.sections?.map((section, index) => <ContentSection index={index} key={section.title} section={section} />)}
      {service.note && (
        <section className="service-note section-pad">
          <div className="container"><p>{service.note}</p></div>
        </section>
      )}
      {service.closing && (
        <section className="service-note section-pad">
          <div className="container"><p>{service.closing}</p></div>
        </section>
      )}
      <section className="contact-section section-pad">
        <div className="container service-contact">
          <div className="form-panel">
            <h3>Get In Touch</h3>
            <ContactForm />
          </div>
        </div>
      </section>
    </main>
  )
}

function AboutPage() {
  return (
    <main>
      <PageIntro
        title="About Us"
        description="Where We Transform Visions Into Reality… Telly Tox BPO transforms your growth vision into measurable reality. We are a premier call center partner exclusively focused on high-compliance, high-value telemarketing."
        image={siteImages.customers}
      />
      <section className="about-story section-pad">
        <div className="container about-story-grid">
          <div className="about-story-copy">
            <p>
              Our team of certified professionals combines regulatory expertise, cutting-edge technology,
              and proven sales strategies to deliver innovative calling solutions that drive conversions
              and maximize your ROI. We are the engine behind successful ACA, Medicare, Final Expense,
              and MVA campaigns from coast to coast.
            </p>
          </div>
        </div>
        <div className="container about-metrics">
          <div><strong>500<span>K+</span></strong><span>Qualified leads generated</span></div>
          <div><strong>$50<span>M+</span></strong><span>Client compliance adherence</span></div>
        </div>
      </section>
      <section className="process-section section-pad section-tint">
        <div className="container">
          <SectionHeading
            eyebrow="Work Process"
            title="Our Proven Process for Driving Your Growth"
            description="Transparency and results are at the core of what we do. Here’s how we partner with you to ensure success."
          />
          <ProcessList />
          <div className="about-process-image">
            <img alt="" loading="lazy" src={siteImages.about} />
          </div>
        </div>
      </section>
    </main>
  )
}

function ContactPage() {
  return (
    <main>
      <PageIntro
        title="Get In Touch"
        description="Love to hear from you. Get in touch!"
        compact
      />
      <section className="contact-section section-pad">
        <div className="container contact-layout">
          <div className="contact-details">
            <div className="contact-info-list">
              <a href="mailto:info@tellytox.com"><span><Mail size={18} /></span><div><strong>info@tellytox.com</strong></div></a>
              <a href="tel:+17869364891"><span><Phone size={18} /></span><div><strong>+1 (786) 936-4891</strong><strong>+6 (142) 020-5714</strong></div></a>
              <div><span><MapPin size={18} /></span><div><strong>7901 4th St N # 19973</strong><strong>St.Petersburg, FL 33702</strong></div></div>
            </div>
          </div>
          <div className="form-panel">
            <h3>Get in touch!</h3>
            <ContactForm />
          </div>
        </div>
      </section>
    </main>
  )
}

function AppointmentPage() {
  return (
    <main>
      <PageIntro
        title="Appointment"
        compact
      />
      <section className="contact-section section-pad">
        <div className="container contact-layout">
          <div className="form-panel">
            <h3>Web Developer</h3>
            <ContactForm kind="appointment" />
          </div>
        </div>
      </section>
    </main>
  )
}

function BlogPage({ grid = false, category, author = false }) {
  const posts = category
    ? blogPosts.filter((post) => post.category.toLowerCase().replaceAll(' ', '-') === category)
    : blogPosts

  return (
    <main>
      <PageIntro
        title={author ? 'Blog List' : category ? category.replaceAll('-', ' ') : grid ? 'Blog Grid' : 'Blog List'}
        compact
      />
      <section className="blog-list-section section-pad">
        <div className="container">
          {(category || author) && <Link className="text-link text-link-dark blog-back-link" to="/blog/">View all articles <ArrowRight size={15} /></Link>}
          <div className={`blog-grid${grid ? ' blog-grid-compact' : ''}`}>
            {posts.map((post, index) => (
              <article className="blog-card" key={post.slug}>
                <Link aria-label={`Read ${post.title}`} className={`blog-card-image blog-image-${index % 3}`} to={`/${post.slug}/`}>
                  <img alt="" loading="lazy" src={index % 2 ? siteImages.offer : siteImages.heroAlt} />
                  <span className="blog-card-arrow"><ArrowUpRight size={18} /></span>
                </Link>
                <div className="blog-card-content">
                  <div className="blog-meta"><Link to={`/category/${post.category.toLowerCase().replaceAll(' ', '-')}/`}>{post.category}</Link></div>
                  <h2><Link to={`/${post.slug}/`}>{post.title}</Link></h2>
                  {post.excerpt && <p>{post.excerpt}</p>}
                  <Link className="text-link text-link-dark" to={`/${post.slug}/`}>Read article <ArrowRight size={15} /></Link>
                </div>
              </article>
            ))}
          </div>
          {posts.length === 0 && <p className="empty-state">No articles are listed in this category.</p>}
        </div>
      </section>
    </main>
  )
}

function BlogPostPage({ post }) {
  const sections = post.sections || genericPostSections
  const isGenericArticle = !post.sections
  return (
    <main>
      <section className="article-heading">
        <div className="container article-heading-inner">
          <span className="eyebrow eyebrow-dark">{post.category}</span>
          <h1>{post.title}</h1>
          {post.excerpt && <p>{post.excerpt}</p>}
        </div>
      </section>
      <article className="article-body">
        <div className="article-content">
          {sections.map(([title, copy], index) => (
            <div key={`${title}-${index}`}>
              {isGenericArticle && index === 4 && (
                <div className="article-inline-images">
                  <img alt="Business strategy and planning" loading="lazy" src="https://tellytox.com/wp-content/uploads/2022/10/port2.webp" />
                  <img alt="Business team reviewing plans" loading="lazy" src="https://tellytox.com/wp-content/uploads/2022/10/port1.webp" />
                </div>
              )}
              {isGenericArticle && index === 5 && (
                <div className="generic-article-checklist">
                  <img alt="Business planning session" loading="lazy" src="https://tellytox.com/wp-content/uploads/2024/05/about.jpg" />
                  <ul>                  {genericChecklist.map((item) => <li key={item}>{item}</li>)}</ul>
                </div>
              )}
              <section>
                {title && title !== 'Quote' && <h2>{title}</h2>}
                {title === 'Quote' && <blockquote className="article-quote">{copy}</blockquote>}
                {copy && title !== 'Quote' && <p>{copy}</p>}
              </section>
            </div>
          ))}
        </div>
      </article>
    </main>
  )
}

function LegalPage({ page }) {
  const privacy = page === 'privacy'
  const content = privacy ? legalContent.privacy : legalContent.terms
  const title = privacy ? 'Privacy Policy' : 'Terms and Conditions'
  return (
    <main>
      <PageIntro
        title={title}
        description="Last updated: August 25, 2025"
        compact
      />
      <article className="legal-layout container">
        <aside className="legal-toc">
          <span className="eyebrow eyebrow-dark">On this page</span>
          {content.map(([heading], index) => <a href={`#legal-${index}`} key={heading}>{heading}</a>)}
        </aside>
        <div className="legal-copy">
          {!privacy && <p>Please read these terms and conditions carefully before using Our Service.</p>}
          {content.map(([heading, paragraphs], index) => (
            <section id={`legal-${index}`} key={heading}>
              <h2>{heading}</h2>
              {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </section>
          ))}
        </div>
      </article>
    </main>
  )
}

function TestimonialPage() {
  return (
    <main>
      <PageIntro
        title="Testimonial"
        compact
      />
      <section className="testimonials-list section-pad">
        <div className="container testimonial-list-grid">
          {testimonials.map((testimonial) => (
            <article className="testimonial-quote-card" key={testimonial.name}>
              <blockquote>“{testimonial.quote}”</blockquote>
              <div className="quote-person"><div className="quote-avatar">{testimonial.name.split(' ').map((part) => part[0]).join('')}</div><div><strong>{testimonial.name}</strong><span>{testimonial.role}</span></div></div>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}

function ComingSoonPage() {
  return (
    <main className="coming-soon-page">
      <div className="container coming-soon-inner">
        <h1>Coming Soon</h1>
      </div>
    </main>
  )
}

function DirectoryPage({ type = 'team', slug, category }) {
  const prettyName = (value) => value.split('-').map((part) => part.charAt(0).toUpperCase() + part.slice(1)).join(' ')
  const isTeam = type === 'team'
  const base = isTeam ? 'teams' : 'rt-portfolios'
  const title = prettyName(slug || category || (isTeam ? 'our-team' : 'our-work'))
  return (
    <main>
      <PageIntro
        title={slug ? title : category ? prettyName(category) : isTeam ? 'Our Team' : 'Portfolio'}
        compact
      />
      <section className="directory-section section-pad">
        <div className="container">
          {slug ? (
            <div className="source-unavailable-card">
              <h2>{title}</h2>
              <Link className="text-link text-link-dark" to={`/${base}/`}>{isTeam ? 'Our Team' : 'Portfolio'} <ArrowRight size={15} /></Link>
            </div>
          ) : (
            <div className="directory-grid">
              <DirectoryEntries type={type} />
            </div>
          )}
        </div>
      </section>
    </main>
  )
}

function DirectoryEntries({ type }) {
  const isTeam = type === 'team'
  const slugs = isTeam ? teamSlugs : portfolioSlugs
  const path = isTeam ? 'teams' : 'rt-portfolios'
  return slugs.map((slug) => (
    <Link className="directory-card" key={slug} to={`/${path}/${slug}/`}>
      <h2>{slug.split('-').map((part) => part.charAt(0).toUpperCase() + part.slice(1)).join(' ')}</h2>
      <span className="directory-card-arrow"><ArrowUpRight size={17} /></span>
    </Link>
  ))
}

function BuilderRoutePage({ slug }) {
  const title = slug.split('-').map((part) => part.charAt(0).toUpperCase() + part.slice(1)).join(' ')
  return (
    <main>
      <PageIntro
        title={title}
        compact
      />
    </main>
  )
}

function NotFoundPage() {
  return (
    <main className="not-found-page">
      <div className="container">
        <span className="eyebrow eyebrow-dark">404 / Not found</span>
        <h1>This page isn’t here.</h1>
        <p>Try one of the main sections, or get in touch with the Telly Tox team.</p>
        <div className="hero-actions"><PrimaryButton to="/">Back to home</PrimaryButton><Link className="button button-outline" to="/contact/">Contact us <ArrowUpRight size={16} /></Link></div>
      </div>
    </main>
  )
}

export {
  AboutPage,
  AppointmentPage,
  BlogPage,
  BlogPostPage,
  BuilderRoutePage,
  ContactPage,
  ContentSection,
  ComingSoonPage,
  DirectoryPage,
  LegalPage,
  NotFoundPage,
  ServicePage,
  ServicesPage,
  TestimonialPage,
}
