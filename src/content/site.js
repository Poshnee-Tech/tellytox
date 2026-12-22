// Site-wide content, copied verbatim from the live website.
export const SITE_URL = 'https://tellytox.com'
export const SITE_NAME = 'Telly Tox BPO'

export const contact = {
  address: ['7901 4th St N # 19973,', 'St.Petersburg, FL 33702'],
  phones: [
    { label: '+1 (786) 936-4891', href: 'tel:+17869364891' },
    { label: '+6 (142) 020-5714', href: 'tel:+61420205714' },
  ],
  email: 'info@tellytox.com',
}

export const nav = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about-us/' },
  { label: 'Services', to: '/our-services/', mega: true },
  { label: 'Blog', to: '/blog/' },
  { label: 'Contact', to: '/contact/' },
]

export const megaMenu = [
  { icon: 'headset', label: 'Business Process Outsourcing', to: '/business-process-outsourcing/', text: 'At Tellytox, we redefine efficiency with world-class BPO solutions. From customer support and sales closures to lead generation.' },
  { icon: 'users', label: 'Staff Augmentation', to: '/staff-augmentation/', text: 'Scale smarter with Tellytox Staff Augmentation. Access pre-vetted, highly skilled professionals on demand' },
  { icon: 'heart', label: 'ACA Lead Generation', to: '/aca-lead-generation/', text: 'Connect with individuals and families actively seeking affordable, qualifying health insurance plans.' },
  { icon: 'car', label: 'MVA Lead Generation', to: '/mva-lead-generation/', text: 'Deliver high-intent, consented leads of individuals recently involved in motor vehicle accidents to your legal team.' },
  { icon: 'umbrella', label: 'Final Expense Leads', to: '/final-expense-insurance-leads/', text: 'Reach compassionate, pre-qualified leads looking for peace-of-mind burial and final expense insurance.' },
  { icon: 'shield', label: 'Medicare Enrollment', to: '/medicare-enrollment/', text: 'Guide seniors through their options to secure qualified enrollments in Medicare Advantage and Supplement plans.' },
]

export const serviceNav = [
  ['Business Process Outsourcing', 'business-process-outsourcing'],
  ['Staff Augmentation', 'staff-augmentation'],
  ['ACA Lead Generation', 'aca-lead-generation'],
  ['Medicare Enrollment', 'medicare-enrollment'],
  ['Final Expense Insurance Leads', 'final-expense-insurance-leads'],
  ['MVA Lead Generation', 'mva-lead-generation'],
  ['App Development', 'app-development'],
  ['Search Engine Optimization', 'search-engine-optimization'],
  ['Social Media Marketing', 'social-media-marketing'],
  ['Content Marketing', 'content-marketing'],
]

export const footer = {
  about: 'Telly Tox BPO is a trusted partner for telemarketing, lead generation, and outsourcing solutions in high-compliance industries like Insurance (ACA, Medicare, Final Expense) and Legal (MVA). We deliver compliant, high-converting leads and appointments across the USA, while also providing full-scale BPO services including inbound and outbound call centers, quality assurance, lead screening, and client retention programs to help businesses grow efficiently and cost-effectively.',
  solutions: [
    ['ACA Lead Generation', '/aca-lead-generation/'],
    ['Final Expense Leads', '/final-expense-insurance-leads/'],
    ['Medicare Enrollment', '/medicare-enrollment/'],
    ['MVA Lead Generation', '/mva-lead-generation/'],
  ],
  other: [
    ['About Us', '/about-us/'],
    ['Appointment', '/appointment/'],
    ['Our Services', '/our-services/'],
    ['Contact Us', '/contact/'],
  ],
}

// The live site shows these icons without profile URLs.
// Add a URL to `href` and the icon becomes a link.
export const socials = {
  footer: [
    { name: 'Facebook', href: '' },
    { name: 'Twitter', href: '' },
    { name: 'WhatsApp', href: '' },
    { name: 'YouTube', href: '' },
  ],
  comingSoon: [
    { name: 'Facebook', href: '' },
    { name: 'LinkedIn', href: '' },
    { name: 'Twitter', href: '' },
    { name: 'Instagram', href: '' },
    { name: 'YouTube', href: '' },
  ],
}
