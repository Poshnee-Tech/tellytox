import Img from '../components/Img'
import Seo from '../components/Seo'
import Social from '../components/Social'
import { Button } from '../components/ui'
import { socials } from '../content/site'

export default function ComingSoon() {
  return (
    <main className="soon">
      <Seo title="Coming Soon" description="Exciting Updates Coming Soon!" noindex />
      <Img name="p-8" className="soon-bg" eager sizes="max(100vw, 185vh)" />
      <div className="soon-body">
        <Img name="tellytox-logo" className="soon-logo" alt="Telly Tox Logo" sizes="240px" />
        <h1>Stay Tuned! <span>Exciting Updates Coming Soon!</span></h1>
        <p>Comeback again when we’re live! Thank you for understanding and patience!</p>
        <Social items={socials.comingSoon} />
        <Button to="/">Back To Home</Button>
      </div>
    </main>
  )
}
