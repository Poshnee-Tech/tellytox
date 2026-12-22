import { Star, StarHalf } from 'lucide-react'
import Seo from '../components/Seo'
import { PageBanner, Reveal, Tag } from '../components/ui'

const quote = '“Dabus nisl aliquet congue tellus nascetur lectus pien mattis arcu dictums augue volutpat felis etiam suspen disse rhoncus mauris dignissim ante”'
const reviews = [['David Smith', 'Finance', 3], ['Mark Jone', 'Finance', 4.5], ['Lord Kone', 'Business', 5]]

function Stars({ value }) {
  return (
    <p className="stars">
      <span className="sr">{value.toFixed(1)} rating based on 1,234 ratings</span>
      {[1, 2, 3, 4, 5].map((n) => (
        <span className="star" key={n} aria-hidden="true">
          <Star size={20} />
          {value >= n && <Star className="on" size={20} />}
          {value === n - 0.5 && <StarHalf className="on" size={20} />}
        </span>
      ))}
    </p>
  )
}

export default function Testimonials() {
  return (
    <>
      <Seo title="Testimonial Style 1" description="Customer feedback for Telly Tox BPO." />
      <PageBanner title="Testimonial Style 1" trail={[['Testimonial Style 1']]} />
      <section className="section">
        <div className="wrap">
          <Reveal className="head-center">
            <Tag>Feedbacks</Tag>
            <h2>Customer Feebacks Testimonial</h2>
          </Reveal>
          <div className="reviews">
            {reviews.map(([name, field, rating], i) => (
              <Reveal as="figure" className="review" delay={i * 90} key={name}>
                <Stars value={rating} />
                <blockquote>{quote}</blockquote>
                <figcaption><strong>{name}</strong>{field}</figcaption>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
