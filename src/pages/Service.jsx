import { CircleCheck, Download } from 'lucide-react'
import { Link, NavLink } from 'react-router-dom'
import { ContactForm } from '../components/Forms'
import Img from '../components/Img'
import RichText from '../components/RichText'
import Seo from '../components/Seo'
import { PageBanner, Reveal } from '../components/ui'
import services from '../content/services.json'
import { serviceNav } from '../content/site'

const plain = (html) => html.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/\s+([,.])/g, '$1').replace(/\s+/g, ' ').trim()

function Block({ block, first }) {
  if (block.t === 'images') {
    const single = block.items.length === 1
    return (
      <Reveal className={single ? 'svc-photo' : 'svc-pair'}>
        {block.items.map((name) => (
          <Img key={name} name={name} eager={first} sizes={single ? '(min-width: 1000px) 830px, 92vw' : '(min-width: 1000px) 405px, (min-width: 640px) 46vw, 92vw'} />
        ))}
      </Reveal>
    )
  }
  if (block.t === 'heading') return <h2 className={`svc-h ${block.main ? 'svc-h-main' : ''}`}>{block.text}</h2>
  if (block.t === 'html') return <RichText html={block.html} />
  if (block.t === 'cards') {
    return (
      <ol className={`svc-cards ${block.items.length % 3 ? 'by-two' : ''} n${block.items.length}`}>
        {block.items.map((c) => (
          <li key={c.n}>
            <span className="svc-num">{c.n}</span>
            <h3>{c.title}</h3>
            <p>{c.text}</p>
          </li>
        ))}
      </ol>
    )
  }
  if (block.t === 'features') {
    return (
      <div>
        {block.intro && <h2 className="svc-h">{block.intro}</h2>}
        <ul className="svc-features">
          {block.items.map((f) => <li key={f.title}><h3>{f.title}</h3><p>{f.text}</p></li>)}
        </ul>
      </div>
    )
  }
  return (
    <ul className="svc-checks">
      {block.items.map((text) => <li key={text}><CircleCheck size={24} aria-hidden="true" />{text}</li>)}
    </ul>
  )
}

export default function Service({ slug }) {
  const service = services[slug]
  const mainHeading = service.blocks.find((b) => b.t === 'heading')
  const blocks = service.blocks.map((b) => (b === mainHeading ? { ...b, main: true } : b))
  const lead = service.blocks.find((b) => b.t === 'html')

  return (
    <>
      <Seo title={service.title} description={plain(lead.html)} image={service.blocks[0].items[0]} />
      <PageBanner title={service.title} trail={[[service.title]]} />
      <div className="wrap svc">
        <div className="svc-main">
          {blocks.map((b, i) => <Block block={b} first={i === 0} key={`${slug}-${i}`} />)}
        </div>
        <aside className="svc-side">
          <nav className="side-card" aria-label="Our Services">
            <h2>Our Services</h2>
            <ul className="side-nav">
              {serviceNav.map(([label, s]) => <li key={s}><NavLink to={`/${s}/`}>{label}</NavLink></li>)}
            </ul>
          </nav>
          <div className="side-card">
            <h2>{service.downloads.title}</h2>
            <ul className="side-files">
              {service.downloads.items.map((label) => (
                <li key={label}>
                  <Link to="/contact/">
                    <span><strong>{label}</strong>Download</span>
                    <Download size={22} aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="side-card">
            <h2>Get In Touch</h2>
            <ContactForm />
          </div>
        </aside>
      </div>
    </>
  )
}
