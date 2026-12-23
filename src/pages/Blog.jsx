import { useEffect, useRef } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, CalendarDays, Clock, Search, UserRound } from 'lucide-react'
import { Link, useLocation, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import Img from '../components/Img'
import RichText from '../components/RichText'
import Seo from '../components/Seo'
import { Field, MailForm } from '../components/Forms'
import { PageBanner, Reveal } from '../components/ui'
import { archives, categories, findPost, posts, searchPosts, tags } from '../lib/blog'
import NotFound from './NotFound'

const AUTHOR = '/author/infotellytox-com/'
const blogCrumb = ['Blog List', '/blog/']

const Meta = ({ post }) => (
  <p className="meta">
    <span><UserRound size={16} aria-hidden="true" />by <Link to={AUTHOR}>{post.author}</Link></span>
    <span><CalendarDays size={16} aria-hidden="true" />{post.date}</span>
  </p>
)

const Category = ({ post }) => <Link className="chip" to={`/category/${post.category.slug}/`}>{post.category.name}</Link>

const PER_PAGE = 5
const shortDate = (date) => new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
const readTime = (post) => Math.max(1, Math.round(post.html.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length / 200))

function PostCard({ post, featured = false, label, delay = 0 }) {
  const to = `/${post.slug}/`
  return (
    <Reveal as="article" className={`bcard ${featured ? 'is-featured' : ''}`} delay={delay}>
      {post.cover && (
        <Link className="bcard-photo" to={to} tabIndex={-1} aria-hidden="true">
          <Img name={post.cover} sizes={featured ? '(min-width: 1000px) 440px, 92vw' : '(min-width: 1000px) 380px, (min-width: 640px) 46vw, 92vw'} />
          {label && <span className="bcard-label">{label}</span>}
        </Link>
      )}
      <div className="bcard-body">
        <div className="bcard-top">
          <Link className="bcard-cat" to={`/category/${post.category.slug}/`}>{post.category.name}</Link>
          <time dateTime={new Date(post.date).toISOString().slice(0, 10)}>{shortDate(post.date)}</time>
        </div>
        <h2><Link to={to}>{post.title}</Link></h2>
        <p className="bcard-excerpt">{post.excerpt}</p>
        <div className="bcard-foot">
          <span><Clock size={15} aria-hidden="true" />{readTime(post)} min read</span>
          <Link className="bcard-more" to={to} aria-label={`Read: ${post.title}`}>Read article<ArrowUpRight size={16} aria-hidden="true" /></Link>
        </div>
      </div>
    </Reveal>
  )
}

function PagerArrow({ dir, page, pages, linkTo }) {
  const target = dir === 'prev' ? page - 1 : page + 1
  const inner = dir === 'prev'
    ? <><ArrowLeft size={18} aria-hidden="true" /><span>Previous</span></>
    : <><span>Next</span><ArrowRight size={18} aria-hidden="true" /></>
  if (target < 1 || target > pages) return <span className={`pager-arrow ${dir}`} aria-disabled="true">{inner}</span>
  return <Link className={`pager-arrow ${dir}`} to={linkTo(target)} rel={dir} aria-label={dir === 'prev' ? 'Previous page' : 'Next page'}>{inner}</Link>
}

function Pager({ page, pages, linkTo }) {
  if (pages < 2) return null
  return (
    <nav className="pager" aria-label="Blog pages">
      <PagerArrow dir="prev" page={page} pages={pages} linkTo={linkTo} />
      <ol className="pager-pages">
        {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
          <li key={n}>
            <Link to={linkTo(n)} aria-label={`Page ${n}`} aria-current={n === page ? 'page' : undefined}>{String(n).padStart(2, '0')}</Link>
          </li>
        ))}
      </ol>
      <PagerArrow dir="next" page={page} pages={pages} linkTo={linkTo} />
    </nav>
  )
}

function Sidebar() {
  const navigate = useNavigate()
  const count = (slug) => posts.filter((p) => p.category.slug === slug).length
  return (
    <aside className="blog-side">
      <form className="search" role="search" onSubmit={(e) => { e.preventDefault(); navigate(`/search/?s=${encodeURIComponent(new FormData(e.currentTarget).get('s'))}`) }}>
        <input name="s" type="search" aria-label="Search" placeholder="Search articles…" required />
        <button type="submit" aria-label="Search"><Search size={20} /></button>
      </form>
      <div className="side-card">
        <h2>Recent Posts</h2>
        <ul className="side-recent">
          {posts.slice(0, 4).map((p) => (
            <li key={p.slug}>
              <Link to={`/${p.slug}/`}>
                {p.cover && <Img name={p.cover} sizes="72px" />}
                <span><strong>{p.title}</strong><small>{shortDate(p.date)}</small></span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div className="side-card">
        <h2>Categories</h2>
        <ul className="side-cats">{categories.map((c) => <li key={c.slug}><Link to={`/category/${c.slug}/`}><span>{c.name}</span><em>{count(c.slug)}</em></Link></li>)}</ul>
      </div>
      <div className="side-card">
        <h2>Archives</h2>
        <ul className="side-links">{archives.map((a) => <li key={a.path}><Link to={a.path}>{a.label}</Link></li>)}</ul>
      </div>
    </aside>
  )
}

const Empty = () => <p className="blog-empty">No blog posts yet.</p>

function Listing({ title, trail, items, empty, sidebar = true }) {
  const [params] = useSearchParams()
  const { pathname } = useLocation()
  const topRef = useRef(null)
  const pages = Math.max(1, Math.ceil(items.length / PER_PAGE))
  const page = Math.min(pages, Math.max(1, Number.parseInt(params.get('page'), 10) || 1))
  const shown = items.slice((page - 1) * PER_PAGE, page * PER_PAGE)
  const first = (page - 1) * PER_PAGE + 1
  const last = first + shown.length - 1

  const linkTo = (n) => {
    const next = new URLSearchParams(params)
    if (n === 1) next.delete('page')
    else next.set('page', String(n))
    const query = next.toString()
    return `${pathname}${query ? `?${query}` : ''}`
  }

  const mounted = useRef(false)
  useEffect(() => {
    if (!mounted.current) { mounted.current = true; return }
    topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [page])

  if (!posts.length) {
    return (
      <>
        <Seo title={title} />
        <PageBanner title={title} trail={trail} />
        <Empty />
      </>
    )
  }
  return (
    <>
      <Seo title={page > 1 ? `${title} – Page ${page}` : title} description={`${title} – articles from Telly Tox BPO.`} />
      <PageBanner title={title} trail={trail} />
      <div className={`wrap blog ${sidebar ? '' : 'no-side'}`}>
        <div className="blog-main" ref={topRef}>
          {items.length > 0 && (
            <div className="blog-bar">
              <p className="blog-count" aria-live="polite">Showing <strong>{first === last ? first : `${first}–${last}`}</strong> of <strong>{items.length}</strong> {items.length === 1 ? 'post' : 'posts'}</p>
              {pages > 1 && <p className="blog-page">Page <strong>{page}</strong> of {pages}</p>}
            </div>
          )}
          {shown.length > 0 && (
            <div className="blog-feed">
              <PostCard key={shown[0].slug} post={shown[0]} featured label={page === 1 && items === posts ? 'Latest' : undefined} />
              {shown.length > 1 && (
                <div className="bcards">
                  {shown.slice(1).map((p, i) => <PostCard key={p.slug} post={p} delay={(i % 2) * 80} />)}
                </div>
              )}
            </div>
          )}
          {!items.length && <p className="lead blog-none">{empty}</p>}
          <Pager page={page} pages={pages} linkTo={linkTo} />
        </div>
        {sidebar && <Sidebar />}
      </div>
    </>
  )
}

export const BlogList = () => <Listing title="Blog" trail={[['Blog List']]} items={posts} />

export const BlogGrid = () => <Listing title="Blog Grid" trail={[['Blog Grid']]} items={posts} sidebar={false} />

export function CategoryPage() {
  const { slug } = useParams()
  const term = categories.find((c) => c.slug === slug)
  if (!term) return <NotFound />
  return <Listing title={term.name} trail={[blogCrumb, [term.name]]} items={posts.filter((p) => p.category.slug === slug)} />
}

export function TagPage() {
  const { slug } = useParams()
  const term = tags.find((t) => t.slug === slug)
  if (!term) return <NotFound />
  return <Listing title={term.name} trail={[blogCrumb, [term.name]]} items={posts.filter((p) => p.tags.some((t) => t.slug === slug))} />
}

export function AuthorPage() {
  const { slug } = useParams()
  if (!posts.length || slug !== 'infotellytox-com') return <NotFound />
  return <Listing title="info@tellytox.com" trail={[['Articles by: info@tellytox.com']]} items={posts} />
}

export function ArchivePage() {
  const { year, month } = useParams()
  const found = archives.find((a) => a.path === `/${year}/${month}/`)
  if (!found) return <NotFound />
  const items = posts.filter((p) => new Date(p.date).toLocaleDateString('en-US', { month: 'long', year: 'numeric' }) === found.label)
  return <Listing title={found.label} trail={[blogCrumb, [found.label]]} items={items} />
}

export function SearchPage() {
  const [params] = useSearchParams()
  const query = params.get('s') ?? ''
  if (!posts.length) return <NotFound />
  return <Listing title={`Search: ${query}`} trail={[blogCrumb, ['Search']]} items={searchPosts(query)} empty="No posts match that search." />
}

function Post({ slug }) {
  const post = findPost(slug)
  return (
    <>
      <Seo title={post.title} description={post.excerpt} image={post.cover ?? undefined} type="article" />
      <PageBanner title={post.title} trail={[blogCrumb, [post.title]]} />
      <div className="wrap blog">
        <article className="article">
          {post.cover && <Img name={post.cover} className="article-cover" eager sizes="(min-width: 1000px) 800px, 92vw" />}
          <div className="article-meta"><Category post={post} /><Meta post={post} /></div>
          <RichText html={post.html} />
          {post.tags.length > 0 && (
            <p className="article-tags"><strong>Tags:</strong>{post.tags.map((t) => <Link className="chip" key={t.slug} to={`/tag/${t.slug}/`}>{t.name}</Link>)}</p>
          )}
          {post.comments && (
            <section className="comments">
              <h2>{post.comments}</h2>
              <div className="comment">
                <span className="comment-face"><UserRound size={28} aria-hidden="true" /></span>
                <div>
                  <p><strong><a href="https://wordpress.org/" target="_blank" rel="noreferrer">A WordPress Commenter</a></strong> says:</p>
                  <p className="comment-date">August 18, 2025 at 7:10 pm</p>
                  <p>Hi, this is a comment.<br />To get started with moderating, editing, and deleting comments, please visit the Comments screen in the dashboard.<br />Commenter avatars come from <a href="https://gravatar.com/" target="_blank" rel="noreferrer">Gravatar</a>.</p>
                  <a className="more" href="#respond">Reply</a>
                </div>
              </div>
            </section>
          )}
          <section className="panel respond" id="respond">
            <h2>Leave a Reply</h2>
            <p>Your email address will not be published. Required fields are marked *</p>
            <MailForm subject={`Comment on “${post.title}”`} submit="Post Comment" className="form-two">
              <Field hideLabel label="Name*" name="Name" placeholder="Name*" required maxLength={245} autoComplete="name" />
              <Field hideLabel label="Email*" name="Email" type="email" placeholder="Email*" required maxLength={100} autoComplete="email" />
              <Field hideLabel label="Website" name="Website" type="url" placeholder="Website" maxLength={200} autoComplete="url" />
              <Field hideLabel label="Comment*" name="Comment" as="textarea" rows={6} placeholder="Comment" required />
              <label className="check"><input type="checkbox" />Save my name, email, and website in this browser for the next time I comment.</label>
            </MailForm>
          </section>
        </article>
        <Sidebar />
      </div>
    </>
  )
}

export const PostRoute = ({ slug }) => (findPost(slug) ? <Post slug={slug} /> : <NotFound />)
