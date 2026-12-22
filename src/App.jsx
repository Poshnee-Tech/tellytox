import { lazy, Suspense, useLayoutEffect } from 'react'
import { BrowserRouter, Outlet, Route, Routes, useLocation, useParams } from 'react-router-dom'
import ContactMap from './components/ContactMap'
import Footer, { CallToAction } from './components/Footer'
import Header from './components/Header'
import { serviceNav } from './content/site'
import Home from './pages/Home'

const About = lazy(() => import('./pages/About'))
const Appointment = lazy(() => import('./pages/Appointment'))
const ComingSoon = lazy(() => import('./pages/ComingSoon'))
const Contact = lazy(() => import('./pages/Contact'))
const Legal = lazy(() => import('./pages/Legal'))
const NotFound = lazy(() => import('./pages/NotFound'))
const Service = lazy(() => import('./pages/Service'))
const Services = lazy(() => import('./pages/Services'))
const Testimonials = lazy(() => import('./pages/Testimonials'))
const blog = (name) => lazy(() => import('./pages/Blog').then((m) => ({ default: m[name] })))
const ArchivePage = blog('ArchivePage')
const AuthorPage = blog('AuthorPage')
const BlogGrid = blog('BlogGrid')
const BlogList = blog('BlogList')
const CategoryPage = blog('CategoryPage')
const PostRoute = blog('PostRoute')
const SearchPage = blog('SearchPage')
const TagPage = blog('TagPage')

function ScrollToTop() {
  const { pathname } = useLocation()
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])
  return null
}

function Layout() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Suspense fallback={<div className="loading" />}><Outlet /></Suspense>
        <ContactMap />
      </main>
      <CallToAction />
      <Footer />
    </>
  )
}

/** Services and blog posts share the root level, as on the live site. */
function RootSlug() {
  const { slug } = useParams()
  return serviceNav.some(([, s]) => s === slug) ? <Service slug={slug} /> : <PostRoute slug={slug} />
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/coming-soon/" element={<Suspense fallback={null}><ComingSoon /></Suspense>} />
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="/about-us/" element={<About />} />
          <Route path="/our-services/" element={<Services />} />
          <Route path="/contact/" element={<Contact />} />
          <Route path="/appointment/" element={<Appointment />} />
          <Route path="/testimonial-style-1/" element={<Testimonials />} />
          <Route path="/privacy-policy/" element={<Legal page="privacy" />} />
          <Route path="/terms-conditions/" element={<Legal page="terms" />} />
          <Route path="/blog/" element={<BlogList />} />
          <Route path="/blog-grid/" element={<BlogGrid />} />
          <Route path="/search/" element={<SearchPage />} />
          <Route path="/category/:slug/" element={<CategoryPage />} />
          <Route path="/tag/:slug/" element={<TagPage />} />
          <Route path="/author/:slug/" element={<AuthorPage />} />
          <Route path="/:year/:month/" element={<ArchivePage />} />
          <Route path="/:slug/" element={<RootSlug />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
