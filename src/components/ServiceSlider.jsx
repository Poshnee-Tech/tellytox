import { useEffect, useRef } from 'react'
import { whatWeDo } from '../content/home'
import { prefersReducedMotion } from '../lib/hooks'
import Icon from './Icon'
import Img from './Img'
import { MoreLink, Reveal } from './ui'

const STEP_TIME = 420

/** Services in a sideways slider, moved by the mouse wheel or by swiping. */
export default function ServiceSlider() {
  const rail = useRef(null)

  useEffect(() => {
    const el = rail.current
    let busyUntil = 0

    // One wheel step moves one card. At either end the wheel goes back to scrolling the page.
    const onWheel = (event) => {
      if (event.ctrlKey || event.shiftKey || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return
      const now = performance.now()
      if (now < busyUntil) {
        event.preventDefault()
        return
      }
      const box = el.getBoundingClientRect()
      const middle = (box.top + box.height / 2) / window.innerHeight
      if (middle < 0.25 || middle > 0.75) return
      const last = el.scrollWidth - el.clientWidth
      const step = Math.sign(event.deltaY)
      if (!step || (step > 0 && el.scrollLeft > last - 8) || (step < 0 && el.scrollLeft < 8)) return
      event.preventDefault()
      busyUntil = now + STEP_TIME
      const width = el.children[1].offsetLeft - el.children[0].offsetLeft
      el.scrollTo({ left: (Math.round(el.scrollLeft / width) + step) * width, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
    }

    el.addEventListener('wheel', onWheel, { passive: false })
    return () => el.removeEventListener('wheel', onWheel)
  }, [])

  return (
    <div className="glide">
      <Reveal className="wrap">
        <h2>What We <span>Do</span></h2>
        <div className="glide-rail" ref={rail}>
          {whatWeDo.map((s) => (
            <article className="glide-item" key={s.to}>
              <div className="glide-photo">
                <Img name={s.image} style={{ objectPosition: `${s.focus} 50%` }} sizes="480px" />
              </div>
              <div className="glide-box">
                <h3><Icon name={s.icon} size={22} />{s.title}</h3>
                <p>{s.text}</p>
                <MoreLink to={s.to} label={s.title} />
              </div>
            </article>
          ))}
        </div>
      </Reveal>
    </div>
  )
}
