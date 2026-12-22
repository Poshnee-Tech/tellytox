import { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import manifest from '../content/images.json'
import { imgSrcSet, imgUrl } from '../lib/images'

/** Renders the project's own static article HTML with optimised images and in-app links. */
export default function RichText({ html, className = '' }) {
  const navigate = useNavigate()
  const markup = useMemo(() => html.replace(/<img data-img="([\w-]+)">/g, (_, name) => {
    const { w, h } = manifest[name]
    return `<img src="${imgUrl(name, 800)}" srcset="${imgSrcSet(name)}" sizes="(min-width: 900px) 400px, 92vw" width="${w}" height="${h}" alt="" loading="lazy">`
  }), [html])

  const onClick = (event) => {
    const link = event.target.closest('a')
    const href = link?.getAttribute('href')
    if (!href?.startsWith('/') || event.metaKey || event.ctrlKey || event.shiftKey) return
    event.preventDefault()
    navigate(href)
  }

  return <div className={`rich ${className}`} onClick={onClick} dangerouslySetInnerHTML={{ __html: markup }} />
}
