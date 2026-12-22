// Homepage and shared section content, copied verbatim from the live website.
// `focus` keeps the main people in frame, with a separate value for phones. `cropPhone` trims empty space above their heads.
export const heroSlides = [
  { name: 'slide11', focus: '62%', focusPhone: '89%', cropPhone: 1.2 },
  { name: 'slide21', focus: '70%', focusPhone: '90%', cropPhone: 1.14 },
  { name: 'slide31', focus: '58%', focusPhone: '79%', cropPhone: 1 },
]

// `focus` is the part of the photo to keep in view when it is cropped.
export const whatWeDo = [
  { icon: 'headset', image: 'service-bpo', focus: '67%', title: 'Business Process Outsourcing', to: '/business-process-outsourcing/', text: <>At <strong>Tellytox</strong>, we redefine efficiency with world-class BPO solutions. From customer support and sales closures to lead generation, we deliver scalable, cost-effective services backed by uncompromising quality assurance.</> },
  { icon: 'pen', image: 'service-content', focus: '75%', title: 'Content Marketing', to: '/content-marketing/', text: <>Tell your story the <strong>Tellytox way</strong>—with content that captivates and converts. Whether it’s blogs, videos, eBooks, or social media campaigns, we craft engaging strategies that build trust and inspire action.</> },
  { icon: 'users', image: 'service-staff', focus: '66%', title: 'Staff Augmentation', to: '/staff-augmentation/', text: <>Scale smarter with <strong>Tellytox Staff Augmentation</strong>. Access pre-vetted, highly skilled professionals on demand to fill expertise gaps, boost productivity, and drive results—without the overhead of permanent hires.</> },
  { icon: 'share', image: 'service-social', focus: '42%', title: 'Social Media Marketing', to: '/social-media-marketing/', text: <>Turn followers into fans with <strong>Tellytox Social Media Marketing</strong>. We create dynamic campaigns that amplify your brand presence, spark authentic engagement, and multiply your reach across every platform.</> },
  { icon: 'search', image: 'service-seo', focus: '47%', title: 'Search Engine Optimization (SEO)', to: '/search-engine-optimization/', text: <>Stay visible where it matters most. With <strong>Tellytox SEO services</strong>, your business dominates search rankings, attracts qualified leads, and grows sustainably through proven optimization strategies.</> },
  { icon: 'phone', image: 'service-app', focus: '50%', title: 'Mobile App Development', to: '/app-development/', text: <>Bring your vision to life with <strong>Tellytox Mobile App Development</strong>. From iOS to Android, we design intuitive, feature-rich apps that are scalable, secure, and built to meet the latest industry standards.</> },
]

export const specialized = [
  { icon: 'headset', title: 'Business Process Outsourcing', to: '/business-process-outsourcing/', text: <>At <strong>Tellytox</strong>, we redefine efficiency with world-class BPO solutions. From customer support and sales closures to lead generation, we deliver scalable, cost-effective services backed by uncompromising quality assurance</> },
  { icon: 'pen', title: 'Content Marketing', to: '/content-marketing/', text: whatWeDo[1].text },
  { icon: 'users', title: 'Staff Augmentation', to: '/staff-augmentation/', text: whatWeDo[2].text },
  { icon: 'heart', title: 'ACA (Affordable Care Act) Lead Generation', to: '/aca-lead-generation/', text: 'Navigate the complexities of the ACA market with confidence. Our agents are trained to identify qualified individuals and families seeking health insurance coverage, ensuring you connect with prospects during crucial enrollment periods.' },
  { icon: 'shield', title: 'Medicare Advantage & Supplement Enrollment', to: '/medicare-enrollment/', text: 'Reach the senior market effectively and compassionately. We generate highly qualified leads and conduct appointments for Medicare Advantage, Supplement, and Part D plans, adhering strictly to all CMS guidelines and regulations.' },
  { icon: 'umbrella', title: 'Final Expense Insurance Leads', to: '/final-expense-insurance-leads/', text: 'Connect with clients seeking peace of mind. Our empathetic approach to final expense insurance lead generation focuses on understanding needs and setting qualified appointments for your agents to close.' },
  { icon: 'car', title: 'MVA (Motor Vehicle Accident) Lead Generation', to: '/mva-lead-generation/', text: 'Deliver high-value clients to law firms. We identify individuals recently involved in motor vehicle accidents who may need legal representation, providing warm, consented transfers to your intake specialists.' },
]

export const mix = [
  { value: 70, label: 'Conversations' },
  { value: 20, label: 'Sales Funnel.' },
  { value: 10, label: 'Continuous Coaching' },
]

export const bars = [
  { label: 'Campaign Performance', value: 98 },
  { label: 'Compliance Adherence', value: 100 },
  { label: 'Lead Conversion Rate', value: 25 },
]

export const testimonials = [
  { image: 'client3', name: 'Michael Rivera', role: 'Director of Sales, SecureSenior Health Plan', quote: '"Telly Tox isn\'t just a vendor; they\'re an extension of our enrollment team. Their knowledge of Medicare guidelines is impeccable, and the quality of leads they provide is consistently superior. They\'ve been instrumental in our expansion into three new states.' },
  { image: 'client2', name: 'Patricia Monti', role: 'Owner, Legacy Shield Insurance', quote: '"The volume and quality of the Final Expense leads we get from Telly Tox are unmatched. Their agents are compassionate and professional, which is reflected in the show-up rate for appointments. A true game-changer for our agency."' },
  { image: 'client1', name: 'Kemist Holo', role: 'Managing Partner, Chen & Associates Law', quote: '"Finding a BPO partner that understands the compliance nuances of MVA lead gen was tough until we found Telly Tox. Their rigorous processes protect us and deliver clients who are genuinely seeking help. Our ROI has doubled."' },
]

export const partners = [
  ['meta-partner', 'Google Cloud Partner'],
  ['google-cloud', 'Meta Business Partners'],
  ['google-partner', 'Google Partner'],
  ['shopify', 'Shopify Partner'],
  ['tiktok', 'TikTok Marketing Partners'],
]

export const process = [
  { title: 'Discovery & Compliance Audit', text: 'We begin with an in-depth consultation to understand your specific goals, target audience, and key performance indicators. Simultaneously, our compliance team audits all campaign materials to ensure 100% adherence to industry regulations (CMS, TCPA, HIPAA).' },
  { title: 'Agent Pod Deployment & Campaign Launch', text: 'Your campaign is assigned to a dedicated pod of trained agents who become experts in your brand. We launch the campaign with continuous monitoring, using real-time analytics to optimize for peak performance from day one.' },
  { title: 'Agent Pod Deployment & Campaign Launch', text: 'Your campaign is assigned to a dedicated pod of trained agents who become experts in your brand. We launch the campaign with continuous monitoring, using real-time analytics to optimize for peak performance from day one.' },
  { title: 'Continuous Optimization & Reporting', text: 'You receive transparent, detailed reports on key metrics—call volume, lead quality, conversion rates, and ROI. We hold weekly strategy sessions to review data and refine our approach for constant improvement.' },
]
