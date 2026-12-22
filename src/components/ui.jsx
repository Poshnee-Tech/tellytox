import { ArrowRight, ArrowUpRight, ChevronRight, Play } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useCount, useInView } from '../lib/hooks'
import Img from './Img'

export function Reveal({ as: Tag = 'div', className = '', delay = 0, children, ...rest }) {
  const [ref, seen] = useInView()
  return (
    <Tag ref={ref} className={`reveal ${seen ? 'is-in' : ''} ${className}`} style={{ '--d': `${delay}ms` }} {...rest}>
      {children}
    </Tag>
  )
}

export function Button({ to, variant = 'primary', children }) {
  return (
    <Link className={`btn btn-${variant}`} to={to}>
      <span>{children}</span>
      <ArrowRight size={18} aria-hidden="true" />
    </Link>
  )
}

export function MoreLink({ to, label, children = 'Learn more' }) {
  return (
    <Link className="more" to={to} aria-label={label ? `${children}: ${label}` : undefined}>
      {children}
      <ArrowUpRight size={18} aria-hidden="true" />
    </Link>
  )
}

export const Tag = ({ children }) => <p className="tag">{children}</p>

export function PageBanner({ title, trail = [] }) {
  return (
    <section className="banner">
      <Img name="inner-banner" className="banner-img" eager sizes="100vw" />
      <div className="wrap banner-body">
        <h1>{title}</h1>
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link to="/">Telly Tox BPO</Link>
          {trail.map(([label, to]) => (
            <span key={label}>
              <ChevronRight size={15} aria-hidden="true" />
              {to ? <Link to={to}>{label}</Link> : <span aria-current="page">{label}</span>}
            </span>
          ))}
        </nav>
      </div>
    </section>
  )
}

export function Stat({ prefix = '', value, suffix, label }) {
  const [ref, seen] = useInView()
  const n = useCount(value, seen)
  return (
    <div className="stat" ref={ref}>
      <p className="stat-value">
        <span aria-hidden="true">{prefix}{n}<em>{suffix}</em></span>
        <span className="sr">{prefix}{value}{suffix}</span>
      </p>
      <p className="stat-label">{label}</p>
    </div>
  )
}

/** Percentage that counts up, with its label. */
export function Figure({ label, value }) {
  const [ref, seen] = useInView()
  const n = useCount(value, seen)
  return (
    <li ref={ref}>
      <strong aria-hidden="true">{n}<em>%</em></strong>
      <span className="sr">{value}%</span>
      <p>{label}</p>
    </li>
  )
}

const R = 42
const C = 2 * Math.PI * R

export function Ring({ value, label }) {
  const [ref, seen] = useInView()
  const n = useCount(value, seen)
  return (
    <div className="ring" ref={ref}>
      <div className="ring-dial">
        <svg viewBox="0 0 100 100" aria-hidden="true">
          <circle cx="50" cy="50" r={R} />
          <circle className="ring-fill" cx="50" cy="50" r={R} strokeDasharray={C} strokeDashoffset={seen ? C * (1 - value / 100) : C} />
        </svg>
        <span>{n}%</span>
      </div>
      <p>{label}</p>
    </div>
  )
}

/** Team photo with the play icon. The live site has no video linked yet, so it is not a button. */
export function VideoPhoto() {
  return (
    <div className="video-photo">
      <Img name="video" className="photo" alt="Team planning a campaign at a board of sticky notes" sizes="(min-width: 1000px) 590px, 92vw" />
      <span aria-hidden="true"><Play size={30} /></span>
    </div>
  )
}
