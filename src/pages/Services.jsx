import Seo from '../components/Seo'
import { SpecializedServices, WorkProcess } from '../components/sections'
import { PageBanner } from '../components/ui'

export default function Services() {
  return (
    <>
      <Seo title="Our Services" description="Telly Tox BPO partners with you to target highly specific markets across the USA. We provide the human touch and expert telemarketing needed to turn prospects into loyal clients." />
      <PageBanner title="Our Services" trail={[['Our Services']]} />
      <SpecializedServices />
      <WorkProcess />
    </>
  )
}
