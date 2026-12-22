import { useEffect, useRef, useState } from 'react'

export const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** True once the element has scrolled into view. */
export function useInView(margin = '0px 0px -10% 0px') {
  const ref = useRef(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || seen) return undefined
    const io = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setSeen(true),
      { rootMargin: margin },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [seen, margin])
  return [ref, seen]
}

/** Counts from zero to `target` once `run` is true. */
export function useCount(target, run) {
  const [value, setValue] = useState(0)
  useEffect(() => {
    if (!run) return undefined
    const duration = prefersReducedMotion() ? 1 : 1400
    let frame
    let start
    const tick = (now) => {
      start ??= now
      const p = Math.min((now - start) / duration, 1)
      setValue(Math.round(target * (1 - (1 - p) ** 3)))
      if (p < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [target, run])
  return value
}
