import Img from '../components/Img'
import Seo from '../components/Seo'
import { Button, PageBanner } from '../components/ui'

export default function NotFound() {
  return (
    <>
      <Seo title="Page not found" noindex />
      <PageBanner title="Oops! Nothing Was Found" />
      <section className="section">
        <div className="wrap head-center">
          <Img name="error2" className="lost" alt="Error 404" sizes="(min-width: 640px) 560px, 88vw" />
          <p className="lead">Sorry, we couldn't find the page you where looking for. We suggest that you return to homepage.</p>
          <Button to="/">Back to Homepage</Button>
        </div>
      </section>
    </>
  )
}
