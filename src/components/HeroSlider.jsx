import { ArrowLeft, ArrowRight } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { heroSlides } from '../content/home'
import { prefersReducedMotion } from '../lib/hooks'
import Img from './Img'
import { Button } from './ui'

const DURATION = 6500
const count = heroSlides.length

/** The live site repeats the same text on every slide, so only the first copy is the page heading. */
function SlideText({ first, active }) {
  const Heading = first ? 'h1' : 'p'
  return (
    <div className="wrap hero-body" inert={!active} aria-hidden={!active}>
      <p className="hero-kicker">Welcome to our market strategy</p>
      <Heading className="hero-title">
        <span className="line"><span><span className="hero-accent">Brand</span> Innovative</span></span>{' '}
        <span className="line"><span>Marketing Solutions</span></span>
      </Heading>
      <div className="hero-cta"><Button to="/contact/">Book a Meeting</Button></div>
    </div>
  )
}

export default function HeroSlider() {
  const [{ active, previous, dir }, setSlide] = useState({ active: 0, previous: null, dir: 1 })
  const [autoplay] = useState(() => !prefersReducedMotion())
  const [held, setHeld] = useState(false)
  const [hidden, setHidden] = useState(false)
  const touchX = useRef(null)
  const playing = autoplay && !held && !hidden

  const show = (index) => setSlide((s) => {
    const next = (index + count) % count
    return next === s.active ? s : { active: next, previous: s.active, dir: index > s.active ? 1 : -1 }
  })

  useEffect(() => {
    const onVisibility = () => setHidden(document.hidden)
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [])

  useEffect(() => {
    if (!playing) return undefined
    const timer = setTimeout(() => show(active + 1), DURATION)
    return () => clearTimeout(timer)
  }, [active, playing])

  const onTouchEnd = (event) => {
    const moved = event.changedTouches[0].clientX - touchX.current
    if (Math.abs(moved) > 50) show(active + (moved < 0 ? 1 : -1))
  }

  return (
    <section
      className={`hero ${previous === null ? 'is-first' : ''}`}
      style={{ '--dir': dir }}
      aria-roledescription="carousel"
      aria-label="Welcome"
      onTouchStart={(event) => { touchX.current = event.touches[0].clientX }}
      onTouchEnd={onTouchEnd}
    >
      {heroSlides.map(({ name, focus, focusPhone, cropPhone }, i) => (
        <div className={`hero-slide ${i === active ? 'is-active' : ''} ${i === previous ? 'is-previous' : ''}`} key={name}>
          <div className="hero-photo">
            <Img name={name} style={{ '--focus': focus, '--focus-phone': focusPhone, '--crop-phone': cropPhone }} eager={i === 0} loading="eager" sizes="max(100vw, 206vh)" />
          </div>
          <SlideText first={i === 0} active={i === active} />
        </div>
      ))}

      <div
        className="wrap hero-controls"
        onMouseEnter={() => setHeld(true)}
        onMouseLeave={() => setHeld(false)}
        onFocus={(event) => event.target.matches(':focus-visible') && setHeld(true)}
        onBlur={() => setHeld(false)}
      >
        <div className="hero-steps">
          {heroSlides.map(({ name }, i) => (
            <button className={i === active ? 'is-active' : ''} key={name} type="button" aria-label={`Show slide ${i + 1}`} aria-current={i === active} onClick={() => show(i)}>
              <i key={active} style={{ animationDuration: `${DURATION}ms`, animationPlayState: playing ? 'running' : 'paused' }} />
            </button>
          ))}
        </div>
        <div className="hero-arrows">
          <button type="button" aria-label="Previous slide" onClick={() => show(active - 1)}><ArrowLeft size={22} /></button>
          <button type="button" aria-label="Next slide" onClick={() => show(active + 1)}><ArrowRight size={22} /></button>
        </div>
      </div>
    </section>
  )
}
