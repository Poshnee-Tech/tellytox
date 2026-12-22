import { useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation, useParams } from 'react-router-dom'
import { SiteLayout } from './components/SiteLayout'
import {
  AboutPage,
  AppointmentPage,
  BlogPage,
  BlogPostPage,
  BuilderRoutePage,
  ComingSoonPage,
  ContactPage,
  DirectoryPage,
  LegalPage,
  NotFoundPage,
  ServicePage,
  ServicesPage,
  TestimonialPage,
} from './pages/ContentPages'
import HomePage from './pages/HomePage'
import { blogPosts, serviceSummaries } from './data/siteContent'

const pageTitles = {
  '/': 'Telly Tox BPO — Better Conversations, Built.',
  '/home/': 'Telly Tox BPO — Better Conversations, Built.',
  '/about-us/': 'About Us | Telly Tox',
  '/our-services/': 'Our Services | Telly Tox',
  '/contact/': 'Contact | Telly Tox',
  '/appointment/': 'Book a Meeting | Telly Tox',
  '/blog/': 'Blog | Telly Tox',
  '/blog-grid/': 'Blog | Telly Tox',
  '/privacy-policy/': 'Privacy Policy | Telly Tox',
  '/terms-conditions/': 'Terms & Conditions | Telly Tox',
  '/testimonial-style-1/': 'Testimonials | Telly Tox',
  '/coming-soon/': 'Coming Soon | Telly Tox',
}

function PageMeta() {
  const { pathname } = useLocation()

  useEffect(() => {
    const service = serviceSummaries.find((item) => pathname === `/${item.slug}/`)
    const post = blogPosts.find((item) => pathname === `/${item.slug}/`)
    const title = pageTitles[pathname]
      || (service ? `${service.title} | Telly Tox` : '')
      || (post ? `${post.title} | Telly Tox` : '')
      || 'Telly Tox BPO — Better Conversations, Built.'
    document.title = title
    const description = document.querySelector('meta[name="description"]')
    if (description) {
      description.setAttribute(
        'content',
        service?.summary || post?.excerpt || 'Telly Tox BPO builds customer connections through compliant, high-value conversations and smart growth services.',
      )
    }
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])

  return null
}

function TopLevelPage() {
  const { slug } = useParams()
  const service = serviceSummaries.find((item) => item.slug === slug)
  const post = blogPosts.find((item) => item.slug === slug)

  if (slug === 'home') return <HomePage />
  if (slug === 'about-us') return <AboutPage />
  if (slug === 'our-services') return <ServicesPage />
  if (slug === 'contact') return <ContactPage />
  if (slug === 'appointment') return <AppointmentPage />
  if (slug === 'blog') return <BlogPage />
  if (slug === 'blog-grid') return <BlogPage grid />
  if (slug === 'privacy-policy') return <LegalPage page="privacy" />
  if (slug === 'terms-conditions') return <LegalPage page="terms" />
  if (slug === 'coming-soon') return <ComingSoonPage />
  if (slug === 'testimonial-style-1') return <TestimonialPage />
  if (service) return <ServicePage service={service} />
  if (post) return <BlogPostPage post={post} />
  return <NotFoundPage />
}

function CategoryPage() {
  const { slug } = useParams()
  return <BlogPage category={slug} />
}

function TeamCategoryPage() {
  const { slug } = useParams()
  return <DirectoryPage type="team" category={slug} />
}

function PortfolioCategoryPage() {
  const { slug } = useParams()
  return <DirectoryPage type="portfolio" category={slug} />
}

function AuthorPage() {
  return <BlogPage author />
}

function TeamPage() {
  const { slug } = useParams()
  return <DirectoryPage slug={slug} type="team" />
}

function PortfolioPage() {
  const { slug } = useParams()
  return <DirectoryPage slug={slug} type="portfolio" />
}

function BuilderPage() {
  const { slug } = useParams()
  return <BuilderRoutePage slug={slug} />
}

function AppRoutes() {
  return (
    <BrowserRouter>
      <SiteLayout>
        <PageMeta />
        <Routes>
          <Route element={<HomePage />} path="/" />
          <Route element={<HomePage />} path="/home/" />
          <Route element={<ServicesPage />} path="/our-services/" />
          <Route element={<AboutPage />} path="/about-us/" />
          <Route element={<ContactPage />} path="/contact/" />
          <Route element={<AppointmentPage />} path="/appointment/" />
          <Route element={<BlogPage />} path="/blog/" />
          <Route element={<BlogPage grid />} path="/blog-grid/" />
          <Route element={<LegalPage page="privacy" />} path="/privacy-policy/" />
          <Route element={<LegalPage page="terms" />} path="/terms-conditions/" />
          <Route element={<TestimonialPage />} path="/testimonial-style-1/" />
          <Route element={<ComingSoonPage />} path="/coming-soon/" />
          <Route element={<CategoryPage />} path="/category/:slug/" />
          <Route element={<TeamCategoryPage />} path="/team-category/:slug/" />
          <Route element={<PortfolioCategoryPage />} path="/rt-portfolio-category/:slug/" />
          <Route element={<AuthorPage />} path="/author/:slug/" />
          <Route element={<DirectoryPage type="team" />} path="/teams/" />
          <Route element={<TeamPage />} path="/teams/:slug/" />
          <Route element={<DirectoryPage type="portfolio" />} path="/rt-portfolios/" />
          <Route element={<PortfolioPage />} path="/rt-portfolios/:slug/" />
          <Route element={<BuilderPage />} path="/rtelements_pro/:slug/" />
          <Route element={<BuilderPage />} path="/elementor-hf/:slug/" />
          <Route element={<BuilderPage />} path="/canvas/:slug/" />
          <Route element={<TopLevelPage />} path="/:slug/" />
          <Route element={<NotFoundPage />} path="*" />
        </Routes>
      </SiteLayout>
    </BrowserRouter>
  )
}

export default AppRoutes
