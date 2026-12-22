import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * The Contact page map. Google takes a few seconds to draw it, and browsers
 * pause drawing while a frame is off-screen. So it lives in the layout, draws
 * invisibly behind the page, and drops into place when its slot scrolls near.
 */
export default function ContactMap() {
  const active = /^\/contact\/?$/.test(useLocation().pathname)
  const [ready, setReady] = useState(active)
  const [near, setNear] = useState(false)
  const slot = useRef()
  if (active && !ready) setReady(true)
  if (!active && near) setNear(false)

  useEffect(() => {
    if (ready || navigator.connection?.saveData) return
    let timer
    const start = () => { timer = setTimeout(() => setReady(true), 200) }
    if (document.readyState === 'complete') start()
    else window.addEventListener('load', start, { once: true })
    return () => { clearTimeout(timer); window.removeEventListener('load', start) }
  }, [ready])

  useEffect(() => {
    if (!active) return
    const observer = new IntersectionObserver(([entry]) => setNear(entry.isIntersecting), { rootMargin: '80px' })
    observer.observe(slot.current)
    return () => observer.disconnect()
  }, [active])

  if (!ready) return null
  return (
    <div className={active ? 'map-slot' : undefined} ref={slot}>
      <div className={near ? 'wrap' : 'wrap map-waiting'} inert={!near}>
        <iframe className="map" title="USA" src="https://maps.google.com/maps?q=USA&t=m&z=5&output=embed&iwloc=near" />
      </div>
    </div>
  )
}
