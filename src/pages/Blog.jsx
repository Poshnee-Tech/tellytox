import { CalendarDays, Search, UserRound } from 'lucide-react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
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

function PostCard({ post, sizes, excerpt = true, delay = 0 }) {
  return (
    <Reveal as="article" className={`post ${post.cover ? '' : 'post-text'}`} delay={delay}>
      {post.cover && <Link className="post-photo" to={`/${post.slug}/`} tabIndex={-1} aria-hidden="true"><Img name={post.cover} sizes={sizes} /></Link>}
      <div className="post-copy">
        <Category post={post} />
        <h2><Link to={`/${post.slug}/`}>{post.title}</Link></h2>
        <Meta post={post} />
        {excerpt && <p>{post.excerpt}</p>}
      </div>
    </Reveal>
  )
}

function Sidebar() {
  const navigate = useNavigate()
  return (
    <aside className="blog-side">
      <form className="search" role="search" onSubmit={(e) => { e.preventDefault(); navigate(`/search/?s=${encodeURIComponent(new FormData(e.currentTarget).get('s'))}`) }}>
        <input name="s" type="search" aria-label="Search" required />
        <button type="submit" aria-label="Search"><Search size={20} /></button>
      </form>
      <div className="side-card">
        <h2>Recent Posts</h2>
        <ul className="side-links">{posts.slice(0, 5).map((p) => <li key={p.slug}><Link to={`/${p.slug}/`}>{p.title}</Link></li>)}</ul>
      </div>
      <div className="side-card">
        <h2>Recent Comments</h2>
        <p><a href="https://wordpress.org/" target="_blank" rel="noreferrer">A WordPress Commenter</a> on <Link to="/hello-world/">Hello world!</Link></p>
      </div>
      <div className="side-card">
        <h2>Archives</h2>
        <ul className="side-links">{archives.map((a) => <li key={a.path}><Link to={a.path}>{a.label}</Link></li>)}</ul>
      </div>
      <div className="side-card">
        <h2>Categories</h2>
        <ul className="side-links">{categories.map((c) => <li key={c.slug}><Link to={`/category/${c.slug}/`}>{c.name}</Link></li>)}</ul>
      </div>
    </aside>
  )
}

const Empty = () => <p className="blog-empty">No blog posts yet.</p>

function Listing({ title, trail, items, empty }) {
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
      <Seo title={title} description={`${title} – articles from Telly Tox BPO.`} />
      <PageBanner title={title} trail={trail} />
      <div className="wrap blog">
        <div className="post-list">
          {items.map((p) => <PostCard key={p.slug} post={p} sizes="(min-width: 1000px) 800px, 92vw" />)}
          {!items.length && <p className="lead">{empty}</p>}
        </div>
        <Sidebar />
      </div>
    </>
  )
}

export const BlogList = () => <Listing title="Blog" trail={[['Blog List']]} items={posts} />

export function BlogGrid() {
  return (
    <>
      <Seo title="Blog Grid" description="Articles from Telly Tox BPO." />
      <PageBanner title="Blog Grid" trail={[['Blog Grid']]} />
      {posts.length === 0 ? <Empty /> : (
        <section className="section">
          <div className="wrap post-grid">
            {posts.slice(0, 6).map((p, i) => <PostCard key={p.slug} post={p} excerpt={false} delay={(i % 3) * 80} sizes="(min-width: 1000px) 400px, (min-width: 640px) 46vw, 92vw" />)}
          </div>
        </section>
      )}
    </>
  )
}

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
