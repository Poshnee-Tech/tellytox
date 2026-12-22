import RichText from '../components/RichText'
import Seo from '../components/Seo'
import { PageBanner } from '../components/ui'
import legal from '../content/legal.json'

export default function Legal({ page }) {
  const { title, html } = legal[page]
  return (
    <>
      <Seo title={title} description={`${title} for Telly Tox BPO. Last updated: August 25, 2025.`} />
      <PageBanner title={title} trail={[[title]]} />
      <div className="wrap legal"><RichText html={html} /></div>
    </>
  )
}
