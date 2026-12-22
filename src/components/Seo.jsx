import { useLocation } from 'react-router-dom'
import { SITE_NAME, SITE_URL } from '../content/site'
import { imgUrl } from '../lib/images'

/** React 19 hoists these tags into <head>. */
export default function Seo({ title, description, image = 'slide11', type = 'website', noindex = false }) {
  const { pathname } = useLocation()
  const full = title ? `${title} – ${SITE_NAME}` : `${SITE_NAME} – Telly Tox: Better Conversations, Built.`
  const text = description?.length > 160 ? `${description.slice(0, 157).replace(/\s+\S*$/, '')}…` : description
  const url = `${SITE_URL}${pathname}`
  return (
    <>
      <title>{full}</title>
      {text && <meta name="description" content={text} />}
      {noindex ? <meta name="robots" content="noindex" /> : <link rel="canonical" href={url} />}
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:title" content={full} />
      {text && <meta property="og:description" content={text} />}
      <meta property="og:url" content={url} />
      <meta property="og:image" content={`${SITE_URL}${imgUrl(image, 1200)}`} />
      <meta name="twitter:card" content="summary_large_image" />
    </>
  )
}
