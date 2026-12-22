import manifest from '../content/images.json'
import { imgSrcSet, imgUrl } from '../lib/images'

/** Responsive image. Dimensions come from the manifest so nothing shifts or stretches. */
export default function Img({ name, alt = '', sizes = '100vw', eager = false, ...rest }) {
  const { w, h, s } = manifest[name]
  return (
    <img
      src={imgUrl(name, 800)}
      srcSet={s.length > 1 ? imgSrcSet(name) : undefined}
      sizes={s.length > 1 ? sizes : undefined}
      width={w}
      height={h}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : undefined}
      decoding="async"
      {...rest}
    />
  )
}
