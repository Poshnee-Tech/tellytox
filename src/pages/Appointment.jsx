import { Field, MailForm } from '../components/Forms'
import Img from '../components/Img'
import Seo from '../components/Seo'
import { PageBanner, Reveal, Ring, Tag } from '../components/ui'

const rings = [['Quality Service', 85], ['Skilled Members', 90], ['Happy Customers', 78], ['Project Success', 95]]
const team = [
  ['tam4', 'Oulian Miyako', 'Marketing Executive'],
  ['team3', 'Hake Mowana', 'Web Developer'],
  ['img-1', 'Ibra Dosan', 'UX Designer'],
  ['img-2-2', 'Alan Dosan', 'UX Designer'],
]

export default function Appointment() {
  return (
    <>
      <Seo title="Appointment" description="Make an appointment with Telly Tox BPO. Request a free quote." />
      <PageBanner title="Appointment" trail={[['Appointment']]} />
      <section className="wrap rings">
        {rings.map(([label, value]) => <Ring key={label} label={label} value={value} />)}
      </section>
      <section className="section section-mint">
        <div className="wrap split appoint">
          <Reveal className="appoint-photo">
            <Img name="p-8" alt="Colleagues in a meeting around a table" sizes="(min-width: 1000px) 1000px, 92vw" />
          </Reveal>
          <Reveal className="panel" delay={120}>
            <Tag>Make an appointment</Tag>
            <h2>Request a free quote</h2>
            <MailForm subject="Appointment request" submit="Submit Message" className="form-two">
              <Field hideLabel label="Your Name" name="Name" placeholder="Your Name" required maxLength={400} autoComplete="name" />
              <Field hideLabel label="Email Address" name="Email" type="email" placeholder="Email Address" required maxLength={400} autoComplete="email" />
              <Field hideLabel label="Phone Number" name="Phone" type="tel" placeholder="Phone Number" maxLength={400} autoComplete="tel" />
              <Field hideLabel label="Company Website" name="Website" placeholder="Company Website" maxLength={400} autoComplete="url" />
              <Field hideLabel label="Business Topic" name="Topic" placeholder="Business Topic" required maxLength={400} />
              <Field hideLabel label="Type Your Message" name="Message" as="textarea" rows={6} placeholder="Type Your Message" maxLength={2000} />
            </MailForm>
          </Reveal>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <Reveal className="head-center">
            <Tag>Professionals Team</Tag>
            <h2>Professionals Team Members</h2>
          </Reveal>
          <ul className="team">
            {team.map(([image, name, role], i) => (
              <Reveal as="li" delay={i * 80} key={name}>
                <Img name={image} alt={name} sizes="(min-width: 1000px) 290px, 46vw" />
                <h3>{name}</h3>
                <p>{role}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
