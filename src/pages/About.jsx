import Img from '../components/Img'
import Seo from '../components/Seo'
import { WorkProcess } from '../components/sections'
import { Button, PageBanner, Reveal, Stat, Tag, VideoPhoto } from '../components/ui'

const intro = 'Telly Tox BPO transforms your growth vision into measurable reality. We are a premier call center partner exclusively focused on high-compliance, high-value telemarketing. Our team of certified professionals combines regulatory expertise, cutting-edge technology, and proven sales strategies to deliver innovative calling solutions that drive conversions and maximize your ROI. We are the engine behind successful ACA, Medicare, Final Expense, and MVA campaigns from coast to coast.'

export default function About() {
  return (
    <>
      <Seo title="About Us" description={intro} />
      <PageBanner title="About Us" trail={[['About Us']]} />
      <section className="section">
        <div className="wrap split">
          <Reveal>
            <Tag>About Us</Tag>
            <h2>Where We Transform Visions Into Reality…</h2>
            <p className="lead">{intro}</p>
            <div className="about-act">
              <Button to="/our-services/">About Us</Button>
              <Img name="customers" className="customers" alt="Happy Customer, 4.5, 1k Rating" />
            </div>
          </Reveal>
          <Reveal className="about-side" delay={120}>
            <VideoPhoto />
            <div className="stats">
              <Stat value={500} suffix="K+" label="Qualified Leads Generated" />
              <Stat prefix="$" value={50} suffix="M+" label="Client Compliance Adherence" />
            </div>
          </Reveal>
        </div>
      </section>
      <WorkProcess />
    </>
  )
}
