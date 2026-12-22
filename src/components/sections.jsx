import { ArrowUpRight, Plus } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { process, specialized } from '../content/home'
import Icon from './Icon'
import Img from './Img'
import { Button, Reveal, Tag } from './ui'

const pad = (i) => String(i + 1).padStart(2, '0')

export function SpecializedServices() {
  return (
    <section className="section">
      <div className="wrap">
        <Reveal className="special-head">
          <div>
            <Tag>Our Services</Tag>
            <h2>Our Specialized BPO &amp; Lead Generation Services</h2>
          </div>
          <div>
            <p>Telly Tox BPO partners with you to target highly specific markets across the USA. We provide the human touch and expert telemarketing needed to turn prospects into loyal clients.</p>
            <Button to="/our-services/">View all Services</Button>
          </div>
        </Reveal>
        <div className="special">
          <Reveal className="special-photo">
            <Img name="offer" alt="Colleagues reviewing plans on a laptop beside a board of sticky notes" sizes="580px" />
          </Reveal>
          <ol className="special-list">
            {specialized.map((s, i) => (
              <Reveal as="li" delay={((i + 1) % 4) * 80} key={s.to}>
                <Link to={s.to}>
                  <span className="special-top">
                    <span className="special-icon"><Icon name={s.icon} size={24} /></span>
                    <span className="special-num">{pad(i)}.</span>
                  </span>
                  <h3>{s.title}</h3>
                  <span className="special-text">{s.text}</span>
                  <span className="special-go"><ArrowUpRight size={18} aria-hidden="true" /><span className="sr">More</span></span>
                </Link>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

export function WorkProcess() {
  const [open, setOpen] = useState(0)
  return (
    <section className="section section-mint">
      <div className="wrap process">
        <div>
          <Reveal>
            <Tag>Work Process</Tag>
            <h2>Our Proven Process for Driving Your Growth</h2>
            <p className="lead">Transparency and results are at the core of what we do. Here’s how we partner with you to ensure success.</p>
          </Reveal>
          <div className="accordion">
            {process.map((step, i) => (
              <div className={`acc ${open === i ? 'is-open' : ''}`} key={pad(i)}>
                <h3>
                  <button type="button" id={`step-${i}`} aria-expanded={open === i} aria-controls={`panel-${i}`} onClick={() => setOpen(open === i ? -1 : i)}>
                    <span className="acc-num">{pad(i)}.</span>
                    {step.title}
                    <Plus size={22} aria-hidden="true" />
                  </button>
                </h3>
                <div className="acc-panel" id={`panel-${i}`} role="region" aria-labelledby={`step-${i}`}>
                  <div><p>{step.text}</p></div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <Reveal className="process-photo">
          <Img name="about2" alt="Two colleagues talking in a bright office lounge" />
        </Reveal>
      </div>
    </section>
  )
}
