import { ArrowRight, ChevronDown, Mail, Menu, Phone, X } from 'lucide-react'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { contact, megaMenu, nav, serviceNav } from '../content/site'
import Icon from './Icon'
import Img from './Img'
import { Button } from './ui'

/** Index of the menu item for this page. Service pages belong to "Services". */
const indexFor = (pathname) => {
  const isService = serviceNav.some(([, slug]) => pathname === `/${slug}/`)
  return nav.findIndex((item) => (isService ? item.mega : item.to === pathname))
}

export default function Header() {
  const { pathname } = useLocation()
  const [mega, setMega] = useState(false)
  const [drawer, setDrawer] = useState(false)
  const closeTimer = useRef()
  const burger = useRef()
  const track = useRef()
  const [hovered, setHovered] = useState(-1)
  const [line, setLine] = useState(null)
  const activeIndex = indexFor(pathname)
  const target = mega ? nav.findIndex((item) => item.mega) : hovered >= 0 ? hovered : activeIndex

  // Slide the underline to the hovered item, or back to the current page.
  useLayoutEffect(() => {
    const measure = () => {
      const el = track.current?.querySelectorAll('.nav-item')[target]
      setLine(el?.offsetWidth ? { left: el.offsetLeft, width: el.offsetWidth } : null)
    }
    measure()
    document.fonts?.ready.then(measure)
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [target])

  // Close any open menu as soon as the route changes.
  const [lastPath, setLastPath] = useState(pathname)
  if (lastPath !== pathname) {
    setLastPath(pathname)
    setMega(false)
    setDrawer(false)
  }

  useEffect(() => {
    document.documentElement.classList.toggle('locked', drawer)
    const onKey = (event) => {
      if (event.key !== 'Escape') return
      setMega(false)
      if (drawer) {
        setDrawer(false)
        burger.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [drawer])

  const openMega = () => {
    clearTimeout(closeTimer.current)
    setMega(true)
  }
  const closeMega = () => {
    closeTimer.current = setTimeout(() => setMega(false), 140)
  }

  return (
    <header className="header">
      <div className="header-bar">
        <Link className="logo" to="/" aria-label="Telly Tox home">
          <Img name="tellytox-logo" alt="Telly Tox Logo" sizes="170px" eager />
        </Link>

        <nav className="nav" aria-label="Main" ref={track} onMouseLeave={() => setHovered(-1)}>
          <i className={`nav-line ${line ? 'is-on' : ''}`} style={line ? { width: line.width, transform: `translateX(${line.left}px)` } : undefined} />
          {nav.map((item, i) => {
            const lit = i === target ? 'is-lit' : ''
            const current = i === activeIndex ? 'page' : undefined
            return item.mega ? (
              <div className={`nav-item nav-mega ${lit}`} key={item.to} onMouseEnter={() => { setHovered(i); openMega() }} onMouseLeave={closeMega}>
                <Link to={item.to} aria-current={current}>{item.label}</Link>
                <button type="button" aria-expanded={mega} aria-controls="mega" aria-label="Show services" onClick={() => setMega((v) => !v)}>
                  <ChevronDown size={17} aria-hidden="true" />
                </button>
              </div>
            ) : (
              <Link className={`nav-item ${lit}`} key={item.to} to={item.to} aria-current={current} onMouseEnter={() => setHovered(i)}>{item.label}</Link>
            )
          })}
        </nav>

        <div className="header-cta"><Button to="/contact/">Book a Meeting</Button></div>

        <button className="burger" type="button" ref={burger} aria-expanded={drawer} aria-controls="drawer" aria-label={drawer ? 'Close menu' : 'Open menu'} onClick={() => setDrawer((v) => !v)}>
          {drawer ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <div className={`mega ${mega ? 'is-open' : ''}`} id="mega" onMouseEnter={() => mega && openMega()} onMouseLeave={closeMega}>
        <div className="mega-inner">
          <Link className="mega-all" to="/our-services/">
            <span>Services</span>
            <strong>View All Services <ArrowRight size={18} aria-hidden="true" /></strong>
          </Link>
          <div className="mega-grid">
            {megaMenu.map((item, i) => (
              <Link key={item.to} to={item.to} style={{ '--i': i }} aria-current={pathname === item.to ? 'page' : undefined}>
                <Icon name={item.icon} size={28} />
                <span>
                  <strong>{item.label}</strong>
                  <small>{item.text}</small>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className={`drawer ${drawer ? 'is-open' : ''}`} id="drawer">
        <nav aria-label="Mobile">
          {nav.map((item, i) => (item.mega ? (
            <details key={item.to} style={{ '--i': i }}>
              <summary>{item.label}<ChevronDown size={20} aria-hidden="true" /></summary>
              <div>
                {megaMenu.map((s) => <Link key={s.to} to={s.to}><Icon name={s.icon} size={20} />{s.label}</Link>)}
                <Link className="drawer-all" to={item.to}>View All Services</Link>
              </div>
            </details>
          ) : <NavLink end={item.to === '/'} key={item.to} to={item.to} style={{ '--i': i }}>{item.label}</NavLink>))}
        </nav>
        <Button to="/contact/">Book a Meeting</Button>
        <div className="drawer-contact">
          <a href={contact.phones[0].href}><Phone size={18} aria-hidden="true" />{contact.phones[0].label}</a>
          <a href={`mailto:${contact.email}`}><Mail size={18} aria-hidden="true" />{contact.email}</a>
        </div>
      </div>
    </header>
  )
}
