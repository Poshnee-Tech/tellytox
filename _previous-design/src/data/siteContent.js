const siteImages = {
  hero: 'https://tellytox.com/wp-content/uploads/2024/06/slide11.webp',
  heroAlt: 'https://tellytox.com/wp-content/uploads/revslider/business-marketing/slide21.webp',
  customers: 'https://tellytox.com/wp-content/uploads/2024/06/customers.webp',
  about: 'https://tellytox.com/wp-content/uploads/2024/05/about2.jpg',
  offer: 'https://tellytox.com/wp-content/uploads/2024/06/offer.jpg',
  meta: 'https://tellytox.com/wp-content/uploads/2025/08/meta-partner.png',
  googleCloud: 'https://tellytox.com/wp-content/uploads/2025/08/google-cloud.png',
  googlePartner: 'https://tellytox.com/wp-content/uploads/2025/08/google-partner.png',
  shopify: 'https://tellytox.com/wp-content/uploads/2025/08/shopify.png',
  tiktok: 'https://tellytox.com/wp-content/uploads/2025/08/tiktok.png',
}

const serviceSummaries = [
  {
    slug: 'business-process-outsourcing',
    title: 'Business Process Outsourcing',
    category: 'Business operations',
    summary:
      'At Tellytox, we redefine efficiency with world-class BPO solutions. From customer support and sales closures to lead generation, we deliver scalable, cost-effective services backed by uncompromising quality assurance.',
    image: siteImages.heroAlt,
    intro:
      'At Tellytox, we see business process outsourcing not just as a way to reduce costs, but as a strategic growth accelerator. By working with us, businesses save up to 65% on operational and HR expenses, all while enjoying service quality that is not just reliable, but truly exceptional.',
    extraIntro: [
      'What makes Tellytox different is our dual strength—we’re both a BPO service provider and a digital marketing agency. This unique blend gives us the ability to view your prospects and customers from multiple perspectives, enabling smarter strategies and sharper execution.',
      'Backed by cutting-edge infrastructure and innovative marketing solutions, Tellytox isn’t just your outsourcing partner—we’re your competitive edge in an ever-evolving market.',
    ],
    sections: [
      {
        title: 'Our Services',
        subtitle: 'Outbound call center services',
        cards: [
          ['Telemarketing', 'At Tellytox, we connect you with prospects through powerful telemarketing campaigns that boost sales and keep customers engaged.'],
          ['Lead Generation', 'Tellytox delivers high-quality leads, helping you grow your customer pipeline with consistency and reliability.'],
          ['Appointment Setting', 'We secure meetings with decision-makers, turning prospects into real opportunities for your business.'],
          ['Live Transfer', 'With Tellytox live transfers, your sales team connects instantly with qualified, ready-to-convert prospects.'],
          ['Surveys', 'We provide customer insights through tailored surveys that reveal expectations, challenges, and opportunities.'],
          ['Follow-Ups', 'Tellytox ensures consistent follow-ups so your prospects always feel valued and engaged.'],
        ],
      },
      {
        title: 'Inbound call center services',
        cards: [
          ['General Inquiries', 'Deliver instant information with professional support that reassures and impresses customers.'],
          ['Order Tracking', 'Ensure smooth sales flow with accurate updates and customer-focused communication.'],
          ['Billing Inquiries', "Don't leave customers waiting for answers about their payments. We provide comprehensive support for all billing-related questions and concerns."],
          ['Customer Support', 'Address issues at the first sign of trouble. Our prompt response ensures problems are resolved before they impact customer relationships.'],
          ['Product Information', "Whether it's a service or product, prospects need comprehensive details. Our experienced representatives provide clear, helpful explanations tailored to your prospects' needs."],
        ],
      },
      {
        title: 'Omni-channel contact center',
        body:
          'Customers, both existing and prospective, leverage multiple communication channels, and businesses must evolve accordingly. Tellytox has the infrastructure to connect with customers through their preferred channels. We ensure that transitions between different platforms remain fluid, uninterrupted, and optimally tailored to each situation and client’s requirements.',
        bullets: ['SMS', 'Voice Call', 'Email Chat', 'Web Chat', 'Social Media Platforms'],
        after:
          'In executing these services, we maintain strict adherence to all applicable consumer protection laws and regulations.',
        compliance: [
          'Telephone Consumer Protection Act (TCPA)',
          'Do Not Call (DNC) Registry',
          'Recording and Monitoring Calls With Consent',
          'Payment Card Industry Data Security Standard (PCI-DSS)',
          'Healthcare Insurance Portability and Accountability Act Compliance (HIPAA)',
        ],
      },
    ],
  },
  {
    slug: 'content-marketing',
    title: 'Content Marketing',
    category: 'Digital growth',
    summary:
      'Tell your story the Tellytox way—with content that captivates and converts. Whether it’s blogs, videos, eBooks, or social media campaigns, we craft engaging strategies that build trust and inspire action.',
    image: siteImages.offer,
    intro: 'Our strategy consists of three simple steps.',
    sections: [
      {
        title: 'Create',
        body:
          'Customers must be captivated by your compelling narrative before they invest in your products or services. As Simon Sinek eloquently states, “people don’t buy what you do; they buy why you do it. And what you do simply proves what you believe.” We embrace this philosophy wholeheartedly; harnessing the transformative power of storytelling, we craft extraordinary brand narratives that resonate deeply.',
        bullets: ['Blog Posts', 'Website Content', 'Articles', 'Landing Pages'],
      },
      {
        title: 'Promote',
        body:
          'Promoting content transcends mere social media posting; we deliver comprehensive strategic amplification. We help you connect with high-potential clients, understand their mindset, address their critical pain points, and motivate them to take the specific actions that drive your business objectives.',
        bullets: ['Newsletters', 'EBooks', 'Whitepapers', 'Video Marketing', 'Social Media Posts'],
      },
      {
        title: 'Measure',
        body:
          'We never abandon our clients with unfinished outcomes after content promotion. Instead, we remain actively engaged, rigorously evaluating our performance, comprehensively assessing sales funnel effectiveness, meticulously quantifying lead quality, and ensuring we exceed all Key Performance Indicators you’ve established. When results fall short of expectations, we strategically refine our approach, continuously optimizing until we achieve your desired objectives and deliver exceptional, measurable results.',
      },
    ],
  },
  {
    slug: 'staff-augmentation',
    title: 'Staff Augmentation',
    category: 'Business operations',
    summary:
      'Scale smarter with Tellytox Staff Augmentation. Access pre-vetted, highly skilled professionals on demand to fill expertise gaps, boost productivity, and drive results—without the overhead of permanent hires.',
    image: siteImages.about,
    intro:
      'Staff augmentation is a dynamic and versatile outsourcing solution where organizations strategically recruit external experts to temporarily bridge critical skill deficiencies within their existing teams. This innovative strategic approach empowers companies to rapidly and efficiently expand their workforce, incorporating highly specialized talent on-demand while maintaining complete operational flexibility, all without the long-term financial obligations and administrative complexities of permanent employment arrangements.',
    sections: [
      {
        title: 'Expand Your IT Team to Accelerate Exponential Growth',
        body:
          'Struggling to identify the perfect talent for your critical IT initiatives? Our comprehensive Staff Augmentation services deliver immediate, on-demand access to highly skilled professionals across Software Development, Advanced Data Analytics, Strategic Digital Marketing, and numerous specialized domains.',
        cards: [
          ['Extensive Talent Pool', 'Gain access to highly specialized expertise unavailable in your local market. Our comprehensive network encompasses seasoned experts in front-end development, back-end architecture, full-stack solutions, mobile app development, advanced data science, strategic SEO, dynamic social media marketing, and countless other cutting-edge disciplines.'],
          ['Flexible Engagement Models', 'Whether you require short-term or long-term contracts, or specialized project-based staffing solutions, we deliver meticulously tailored approaches that seamlessly integrate with your existing team structure. Scale up or down effortlessly and dynamically as business demands evolve and market conditions shift.'],
          ['Quick Deployment', 'Our optimized and fast-track staffing methodology guarantees that new team members onboard seamlessly and achieve full productivity rapidly, ensuring your projects advance uninterrupted and remain aligned with strategic timelines.'],
          ['Cost Efficiency', 'Augment your workforce with elite talent while eliminating the substantial overhead costs and administrative burdens associated with permanent hires. Pay exclusively for the specialized skills you require, when you need them. Our comprehensive analysis demonstrates that you could achieve savings of up to 62% through strategic outsourcing compared to maintaining an equivalent in-house team.'],
        ],
      },
      {
        title: 'Our Process',
        cards: [
          ['Requirements Gathering', 'We commence by comprehensively understanding your distinctive project objectives, critical deadlines, specific technical requirements, and existing team dynamics to ensure optimal alignment.'],
          ['Talent Selection', 'Our seasoned experts meticulously handpick exceptional candidates possessing the precise skills, extensive experience, and ideal cultural compatibility for seamless integration and collaboration with your current workforce.'],
          ['Strategic Onboarding', 'New augmented team members undergo our comprehensive and accelerated onboarding process, rapidly acclimating to your established processes, proprietary tools, and collaborative workflows for immediate productivity.'],
          ['Continuous Support', 'A dedicated account manager provides ongoing oversight, ensuring your augmented team maintains peak performance through regular progress monitoring, proactive communication, and swift issue resolution.'],
        ],
      },
    ],
    closing:
      'Whether conquering ambitious projects or strategically bridging temporary expertise gaps, our comprehensive Staff Augmentation solutions provide the ultimate staffing agility to scale dynamically and innovate at unprecedented speed. Complete the form below and our dedicated staffing specialists will connect with you promptly.',
  },
  {
    slug: 'social-media-marketing',
    title: 'Social Media Marketing',
    category: 'Digital growth',
    summary:
      'Turn followers into fans with Tellytox Social Media Marketing. We create dynamic campaigns that amplify your brand presence, spark authentic engagement, and multiply your reach across every platform.',
    image: siteImages.heroAlt,
    intro:
      'Social media represents an extraordinarily powerful and indispensable tool for modern businesses, particularly for healthcare services. Audiences actively seek valuable and trustworthy content, which positions you perfectly to deliver comprehensive awareness campaigns, strategic misinformation combat, expert responses to domain-specific inquiries, and authoritative guidance. With a robust social media presence, your reach can expand exponentially, achieving remarkable growth without relying on costly paid advertising campaigns.',
    extraIntro: [
      'For example, implementing a sophisticated organic targeting strategy exclusively through Instagram’s direct messaging enabled San Francisco-based The Costa Group to secure over $750,000 in real estate transactions. Beyond Instagram, platforms like Facebook, Twitter, LinkedIn, YouTube, and emerging networks offer tremendous potential. When executed through a cohesive, integrated strategic approach, social media marketing alone can dramatically transform your revenue trajectory and establish market dominance.',
    ],
    sections: [
      {
        title: 'Our strategy consists of three simple steps.',
        cards: [
          ['Bespoke Social Media Strategy', 'Not all businesses are identical—and neither are their target audiences. We craft a meticulously tailored strategy founded on your distinctive business model and your audience’s behavioral patterns. Collaborating seamlessly with cross-functional teams—sales, marketing, and design—we develop a comprehensive, results-driven action plan engineered for exceptional success.'],
          ['Attracting High-Value Prospects', 'We masterfully transform your brand enthusiasts into devoted, loyal customers through engaging, responsive, credible, and captivating social media interactions. We delve deep into your potential audiences’ psychological motivations, strategically optimize posts, hashtags, mentions, and stories, and create compelling reasons for audiences to actively follow and engage with your brand.'],
          ['Retaining Valuable Customers', 'While pursuing new prospects, we never lose focus on nurturing your existing customer base. Customer retention forms a fundamental pillar of our comprehensive social media strategy. From delivering prompt, meaningful responses to empowering customers to become proud brand advocates, we meticulously cultivate every relationship and ensure lasting loyalty.'],
          ['Data-Driven Analysis', 'We operate with unwavering data-driven precision and analytical rigor. We continuously monitor performance metrics, assess strategic effectiveness, and evaluate which tactics generate optimal results versus those requiring refinement. Based on actionable insights and comprehensive performance analytics, we systematically enhance our processes, optimize our strategy, and realign key messaging for maximum impact and sustained growth.'],
        ],
      },
    ],
  },
  {
    slug: 'search-engine-optimization',
    title: 'Search Engine Optimization (SEO)',
    category: 'Digital growth',
    summary:
      'Stay visible where it matters most. With Tellytox SEO services, your business dominates search rankings, attracts qualified leads, and grows sustainably through proven optimization strategies.',
    image: siteImages.hero,
    intro:
      'Search Engine Optimization (SEO) represents the strategic practice of systematically optimizing websites to dramatically enhance their visibility and prominence on major search engines like Google. Through meticulous improvement of content quality, structural architecture, and technical performance elements, SEO endeavors to substantially increase organic, unpaid traffic flow to websites, enabling them to achieve superior rankings for highly relevant and valuable search terms.',
    sections: [
      {
        title: 'A crowded digital landscape needs a considered approach',
        body:
          'With approximately 1.7 billion websites populating the internet—400 million actively competing for attention—the digital landscape presents formidable challenges. Consider this: Google processes a staggering 3.8 million searches per minute, culminating in 5.6 billion daily searches. How do you strategically position your website to penetrate this overwhelming noise and capture meaningful attention? How many high-quality articles must you consistently produce? How many specialized employees will you need to recruit for content creation, strategic marketing, and comprehensive website management, and for what duration? In-house teams represent substantial financial burdens on your company’s resources; additionally, you’ll need to invest considerable time and money training them to deliver your desired outcomes. Achieving digital recognition is neither effortless nor suitable for inexperienced practitioners. You require seasoned experts who intimately understand every nuance of Google’s complex ecosystem and possess the sophisticated expertise to elevate your website to premier rankings by masterfully navigating the intricate algorithms and advanced crawling mechanisms that determine search success.',
      },
      {
        title: 'Our search optimization approach',
        body:
          'At Tellytox, we maintain a specialized, dedicated team exclusively focused on dramatically elevating your organic rankings on Google through comprehensive Search Engine Optimization, utilizing the following advanced techniques:',
        cards: [
          ['Keyword', 'Keyword optimization to attract searchers and search engines.'],
          ['Comprehensive, Well-Researched Content', 'Content that definitively addresses and resolves searchers’ specific queries and pain points.'],
          ['Enhanced Crawl Accessibility', 'Enabling search engines to thoroughly examine and index your website’s complete architecture.'],
          ['Lightning-Fast Load Speeds', 'And compelling User Interface (UI) design to deliver exceptional User Experience (UX) that captivates visitors.'],
          ['Persuasive, Authority-Building', 'Content that naturally earns valuable hyperlinks, social shares, credible citations, and widespread amplification.'],
          ['Thumb-Stopping Titles, Concise URLs', 'And irresistibly captivating meta descriptions engineered to maximize click-through rates and engagement.'],
        ],
      },
    ],
  },
  {
    slug: 'app-development',
    title: 'Mobile App Development',
    menuTitle: 'APP DEVELOPMENT',
    category: 'Digital growth',
    summary:
      'Bring your vision to life with Tellytox Mobile App Development. From iOS to Android, we design intuitive, feature-rich apps that are scalable, secure, and built to meet the latest industry standards.',
    image: siteImages.offer,
    intro:
      'Mobile App Development represents the comprehensive process of conceptualizing, designing, and constructing sophisticated software applications specifically engineered for mobile devices including smartphones and tablets. This intricate discipline involves creating intuitive, highly functional applications optimized for leading platforms such as iOS and Android, with strategic emphasis on superior performance, seamless usability, and robust security protocols to precisely fulfill specific user requirements and exceed market expectations.',
    sections: [
      {
        title: 'Built for iOS and Android',
        body:
          'At Tellytox, we develop cutting-edge, feature-rich applications across both native and cross-platform environments. Whether targeting iOS or Android ecosystems, we meticulously optimize the architecture and design of your mobile application, ensuring strict compliance with the latest technological standards and industry best practices. We deeply understand the critical importance of visually captivating graphics and intuitive user interfaces that drive engagement.',
      },
      {
        title: 'Our app development process',
        cards: [
          ['1. Exploring & Strategizing the Concept', 'Every groundbreaking app begins with a transformative idea—a game-changing vision. Our initial phase involves meticulously analyzing your concept and crafting a comprehensive strategy to maximize its potential impact. You maintain complete control over devising the perfect product strategy for your application. We enhance and amplify your original vision, ensuring it materializes as dynamically as you initially conceived.'],
          ['2. Designing Exceptional UI/UX', 'While innovative ideas provide the foundation, superior design determines an app’s ultimate success or failure. Creating an outstanding user experience, incorporating captivating visuals, and implementing essential feature sets consistently remains our paramount priority and core focus.'],
          ['3. Comprehensive Development Process', 'This represents the crucial execution phase where we deliver the first functional prototype, breathing life into all designs and features. Following prototype completion, we develop the comprehensive application with its complete feature ecosystem and advanced functionalities. We rigorously test and retest the application, eliminating all bugs and ensuring seamless performance across all major devices and operating systems.'],
          ['4. Strategic Store Launch & Scaling', 'Upon completion, we launch your application across all major app stores and platforms. From optimizing your app store presence to implementing targeted marketing strategies, we manage every aspect comprehensively.'],
        ],
      },
    ],
    extraIntro: [
      'Our seasoned app development specialists ensure every application we craft delivers a premium user experience that is visually stunning, effortlessly navigable, and accessible to diverse user demographics. Through our comprehensive development approach, we create applications that not only meet but exceed modern mobile standards while providing exceptional functionality and aesthetic appeal.',
    ],
    afterCopy:
      'Our satisfaction depends entirely on your success. Once your app goes live, we strategically plan the next evolutionary phase: intelligent scaling. This encompasses developing enhanced user engagement tactics, creating additional innovative features, and preparing comprehensive roadmaps for future releases.',
  },
  {
    slug: 'aca-lead-generation',
    title: 'ACA (Affordable Care Act) Lead Generation',
    category: 'Insurance & legal',
    summary:
      'Navigate the complexities of the ACA market with confidence. Our agents are trained to identify qualified individuals and families seeking health insurance coverage, ensuring you connect with prospects during crucial enrollment periods.',
    image: siteImages.about,
    intro:
      'The Affordable Care Act market is vast and has specific enrollment windows. Cutting through the noise requires a targeted, compliant, and empathetic approach. Telly Tox BPO specializes in ACA lead generation, employing trained agents who expertly identify qualified individuals and families navigating their health insurance options. We don’t just provide contact lists; we deliver warm, interested prospects who are ready to discuss their plan choices, ensuring your agents spend time closing leads, not finding them.',
    bullets: [
      ['Targeted Demographics', 'Reach individuals and families based on income, life events, and geographic location.'],
      ['Special Enrollment Period (SEP) Targeting', 'Capitalize on qualifying life events (marriage, birth, loss of coverage) year-round.'],
      ['Compliant Messaging', 'All scripts and calls are rigorously designed to adhere to CMS and FTC regulations.'],
      ['Real-Time Transfer & Appointment Setting', 'Connect directly with leads the moment they express interest.'],
    ],
    sections: [
      {
        title: 'Our Streamlined Process for Quality ACA Leads',
        cards: [
          ['01 · Strategy & Targeting', 'We work with you to define your ideal customer profile and develop a compliant calling script tailored to resonate with your target audience’s specific needs and concerns.'],
          ['02 · Active Engagement & Screening', 'Our certified agents make personalized, empathetic calls to pre-qualified lists. We confirm interest, eligibility, and the best method and time for your team to follow up.'],
          ['03 · Qualified Lead Delivery', 'We deliver hot leads directly to your agents via real-time transfer or scheduled appointment, complete with notes on the prospect’s needs and situation for a higher conversion rate.'],
        ],
      },
      {
        title: 'Why Partner with Telly Tox for ACA Leads?',
        bullets: [
          'Our scalable model ensures you capitalize on the short Open Enrollment window and year-round SEPs with a consistent flow of leads.',
          'Eliminate the cost and hassle of in-house hiring, training, and management. Pay for performance with a strategy focused on your return on investment.',
          'Sleep easy knowing our processes are built on a foundation of strict regulatory adherence, protecting your brand from risk.',
        ],
      },
    ],
  },
  {
    slug: 'medicare-enrollment',
    title: 'Medicare Advantage & Supplement Enrollment',
    menuTitle: 'Medicare Enrollment',
    category: 'Insurance & legal',
    summary:
      'Reach the senior market effectively and compassionately. We generate highly qualified leads and conduct appointments for Medicare Advantage, Supplement, and Part D plans, adhering strictly to all CMS guidelines and regulations.',
    image: siteImages.about,
    intro:
      'The Medicare Annual Enrollment Period (AEP) is a critical revenue window that demands precision, expertise, and unwavering regulatory adherence. Telly Tox BPO is your expert partner in this space. Our agents are rigorously trained on CMS rules, ensuring every interaction is compliant and effective. We conduct educated, needs-based conversations to identify eligible seniors interested in Medicare Advantage, Supplement, and Part D plans, setting your agents up for successful, stress-free enrollments.',
    bullets: [
      ['CMS-Compliant Scripting & Calling', 'Every word we say is vetted to protect your carrier appointments and avoid penalties.'],
      ['Needs-Based Qualification', 'We go beyond simple list dialing to find seniors whose healthcare needs align with your plans.'],
      ['AEP & OEP Focus', 'We scale operations to maximize the Annual and Open Enrollment Periods, driving volume when it matters most.'],
      ['Seamless Appointment Setting', 'We book directly into your calendar, providing detailed notes on the prospect’s needs and questions.'],
    ],
    sections: [
      {
        title: 'Our Compliant Process for Medicare Enrollment Growth',
        cards: [
          ['01 · Compliance Framework & Agent Certification', 'Before any call is made, we build a compliant strategy and certify all agents on your specific plans and the latest CMS marketing guidelines to mitigate risk.'],
          ['02 · Educated Consumer Engagement', 'Our agents engage in consultative conversations to educate seniors on their options, identify potential savings, and determine if a plan review is desired.'],
          ['03 · Warm Hand-Off to Licensed Agent', 'Highly interested and qualified prospects are transferred in real-time to your licensed agent for plan-specific discussion and enrollment, ensuring no momentum is lost.'],
        ],
      },
      {
        title: 'Why Partner with Telly Tox for Medicare?',
        bullets: [
          'Our strict adherence to CMS rules safeguards your carrier contracts and avoids costly fines, allowing you to grow with peace of mind.',
          'Empower your agents to do what they do best—close enrollments. We handle the time-consuming prospecting and initial qualification.',
          'Leverage our flexible infrastructure to instantly scale your outreach during AEP without the cost of hiring and training temporary staff.',
        ],
      },
    ],
  },
  {
    slug: 'final-expense-insurance-leads',
    title: 'Final Expense Insurance Leads',
    category: 'Insurance & legal',
    summary:
      'Connect with clients seeking peace of mind. Our empathetic approach to final expense insurance lead generation focuses on understanding needs and setting qualified appointments for your agents to close.',
    image: siteImages.offer,
    intro:
      'The Final Expense market requires a unique blend of empathy, trust, and precision. Telly Tox BPO specializes in connecting insurance agencies with seniors and families actively looking to alleviate the future financial burden on their loved ones. Our agents are trained in compassionate communication, focusing on understanding needs rather than making a hard sell. We generate pre-screened, interested leads who acknowledge the need for coverage and are ready to speak with a licensed agent, dramatically increasing your appointment show-rate and closing ratio.',
    bullets: [
      ['Empathetic Lead Engagement', 'Our script and training focus on listening and building trust, not pressure.'],
      ['Pre-Qualification', 'We confirm interest and basic eligibility, ensuring you only pay for leads that meet your criteria.'],
      ['Prime Time Calling', 'Strategic call times to reach your demographic when they are most receptive.'],
      ['Flexible Delivery', 'Receive leads via real-time transfer, scheduled appointment, or daily detailed lead sheets.'],
    ],
    sections: [
      {
        title: 'Our Ethical Process for Quality Final Expense Leads',
        cards: [
          ['01 · Compassionate Scripting & Training', 'We develop a respectful, consultative script focused on empathy. Our agents undergo specialized training to handle sensitive conversations with care and build genuine rapport.'],
          ['02 · Needs-Based Screening & Qualification', 'Agents engage in meaningful dialogue to identify genuine interest and need. We qualify based on your specific parameters, setting the stage for a successful agent follow-up.'],
          ['03 · Scheduled Appointment', 'The prospect is seamlessly transferred to your licensed agent while the conversation is still warm, or a specific appointment is booked in your calendar.'],
        ],
      },
      {
        title: 'Why Choose Telly Tox for Final Expense Leads?',
        bullets: [
          'Empathy converts. Our compassionate approach results in leads who are more receptive, informed, and ready to have a serious conversation with your agents.',
          'We represent your agency with the utmost professionalism and respect, ensuring every interaction positively reflects your brand values.',
          'Ramp up your lead volume predictably to match your agents’ capacity, ensuring no one on your team runs out of opportunities to close.',
        ],
      },
    ],
    note:
      'Conveniently predominate revolutionary quality vectors through future-proof manufactured products. Objectively envisioneer high in convergence through collaborative networks. Interactively generate B2C tailers for business data restore fully researched relationships through',
  },
  {
    slug: 'mva-lead-generation',
    title: 'MVA (Motor Vehicle Accident) Lead Generation',
    menuTitle: 'MVA Lead Generation',
    category: 'Insurance & legal',
    summary:
      'Deliver high-value clients to law firms. We identify individuals recently involved in motor vehicle accidents who may need legal representation, providing warm, consented transfers to your intake specialists.',
    image: siteImages.heroAlt,
    intro:
      'In the competitive personal injury field, speed and empathy are critical. Telly Tox BPO specializes in MVA lead generation, connecting law firms with individuals immediately after an accident when they need guidance most. Our trained agents make timely, compassionate calls to pre-identified potential clients, verifying their situation and securing explicit consent to be contacted by your firm. We deliver warm, responsive leads directly to your intake specialists, drastically increasing your case sign-up rate and maximizing your marketing ROI.',
    bullets: [
      ['Immediate Response', 'We reach out quickly after an accident, when the need for legal counsel is highest.'],
      ['TCPA-Compliant Consent', 'Our process prioritizes obtaining clear, recorded consent for your firm to contact them, protecting you from liability.'],
      ['Multi-Point Verification', 'We confirm key case details (accident date, injuries, other drivers) to ensure lead quality and viability.'],
      ['Real-Time Transfer & Lead Sheets', 'Choose instant transfer to your intake team or receive detailed daily lead reports for follow-up.'],
    ],
    sections: [
      {
        title: 'Our Efficient Process for Quality MVA Leads',
        cards: [
          ['01 · Rapid List Acquisition & Scrubbing', 'We quickly acquire and scrub fresh data against the National Do Not Call Registry (where applicable) to identify recent accident victims, ensuring timely contact.'],
          ['02 · Compassionate Engagement & Consent Capture', 'Our agents make empathetic calls to verify the accident, express concern, and secure explicit verbal permission for your law firm to contact them immediately.'],
          ['03 · Instant Firm Connection', 'The qualified and consented lead is patched through live to your intake team or an appointment is scheduled, ensuring a seamless and immediate connection.'],
        ],
      },
      {
        title: 'Why Choose Telly Tox for MVA Leads?',
        bullets: [
          'Our leads are warmed up and expecting your call. This results in more productive intake conversations and a significantly higher conversion rate from lead to signed client.',
          'Our strict adherence to TCPA guidelines and focus on expressed consent protects your firm from costly fines and lawsuits.',
          'Pay only for leads that meet your specific criteria. Our performance-based model ensures your budget is spent on actual case opportunities, not unqualified calls.',
        ],
      },
    ],
  },
]

const testimonials = [
  {
    quote:
      'Telly Tox isn’t just a vendor; they’re an extension of our enrollment team. Their knowledge of Medicare guidelines is impeccable, and the quality of leads they provide is consistently superior. They’ve been instrumental in our expansion into three new states.',
    name: 'Michael Rivera',
    role: 'Director of Sales, SecureSenior Health Plan',
  },
  {
    quote:
      'The volume and quality of the Final Expense leads we get from Telly Tox are unmatched. Their agents are compassionate and professional, which is reflected in the show-up rate for appointments. A true game-changer for our agency.',
    name: 'Patricia Monti',
    role: 'Owner, Legacy Shield Insurance',
  },
  {
    quote:
      'Finding a BPO partner that understands the compliance nuances of MVA lead gen was tough until we found Telly Tox. Their rigorous processes protect us and deliver clients who are genuinely seeking help. Our ROI has doubled.',
    name: 'Kemist Holo',
    role: 'Managing Partner, Chen & Associates Law',
  },
]

const genericBlogExcerpt =
  'Collaboratively pontificate bleeding edge resources with inexpensive methodologies globally initiate multidisciplinary compatible architectures piteously repurpose leading-edge growth strategies with just in time web-readiness communicate timely meta-services.'

const blogPosts = [
  {
    slug: 'test-post-b1a498b8-4d1b-4a62-934f-ae6cc8480a15-7b2e0df50fccf8ea',
    title: 'Whales: Giants of the Ocean',
    category: 'Uncategorized',
    excerpt:
      'Whales are among the largest and most remarkable animals on Earth. These marine mammals live in oceans around the world, from warm tropical waters to the cold seas surrounding the poles.',
    sections: [
      ['Life Beneath the Surface', 'Although whales spend their lives in water, they breathe air through blowholes located on top of their heads. They must regularly return to the surface to breathe before diving again in search of food or traveling through the ocean. Whales are warm-blooded, give birth to live young, and nurse their calves with milk. A thick layer of fat called blubber helps protect them from cold water and stores energy during long migrations.'],
      ['Two Main Groups', 'Whales are generally divided into baleen whales and toothed whales. Baleen whales filter small animals from the water using flexible plates inside their mouths. This group includes blue whales, humpback whales, and gray whales. Toothed whales use teeth to catch fish, squid, and other prey. Many of them also use echolocation, producing sounds and listening for returning echoes to understand their surroundings. Sperm whales, belugas, and orcas belong to this group.'],
      ['The Blue Whale', 'The blue whale is the largest known animal to have ever lived. An adult can grow longer than a city bus and weigh well over one hundred tonnes. Despite its enormous size, it feeds mainly on tiny crustaceans called krill.'],
      ['Communication and Migration', 'Whales communicate using clicks, whistles, pulses, and complex songs. Some sounds can travel across great distances underwater. Humpback whales are especially famous for their long, patterned songs. Many species migrate thousands of kilometres each year. They often feed in cold, nutrient-rich waters before traveling to warmer regions where they mate and give birth.'],
      ['Protecting Whales', 'Commercial hunting once caused severe declines in many whale populations. Today, whales also face threats from fishing gear, ship collisions, underwater noise, pollution, and changes to ocean ecosystems. Conservation programs, safer fishing practices, protected habitats, and international cooperation can help whale populations recover. Protecting whales also supports healthier oceans because these animals play an important role in marine food webs and nutrient cycles.'],
    ],
  },
  {
    slug: 'hello-world',
    title: 'Hello world!',
    category: 'Uncategorized',
    excerpt: 'Welcome to WordPress. This is your first post. Edit or delete it, then start writing!',
    sections: [['', 'Welcome to WordPress. This is your first post. Edit or delete it, then start writing!']],
  },
  {
    slug: 'building-a-robust-corporate-financial-model-best-practices',
    title: 'Building a robust corporate financial model: best practices',
    category: 'Business Solution',
    excerpt: genericBlogExcerpt,
  },
  {
    slug: 'profitable-business-makes-to-you-happy-and-growth',
    title: 'Profitable business makes to you happy and growth',
    category: 'Business Solution',
    excerpt: genericBlogExcerpt,
  },
  {
    slug: 'do-a-weekly-roundup-of-relevant-news-and-profit',
    title: 'How to secure funding for your start-Up: tips from experts',
    category: 'Business Solution',
    excerpt: genericBlogExcerpt,
  },
  {
    slug: 'profitable-business-makes-your-profit-5',
    title: 'Do a weekly roundup of relevant news and profit',
    category: 'Marketing Solution',
    excerpt: genericBlogExcerpt,
  },
  {
    slug: 'profitable-business-makes-your-profit-4',
    title: 'The role of corporate governance in financial stability',
    category: 'Corporate Solution',
    excerpt: genericBlogExcerpt,
  },
  {
    slug: 'profitable-business-makes-your-profit-3',
    title: 'Point out common mistakes and your failure issues',
    category: 'Strategy Business',
    excerpt: genericBlogExcerpt,
  },
  {
    slug: 'profitable-business-makes-your-profit-2',
    title: 'Report current news in your business and corporate industry',
    category: 'Business Solution',
    excerpt: genericBlogExcerpt,
  },
]

const genericPostSections = [
  ['', 'Collaboratively pontificate bleeding edge resources with inexpensive methodologies globally initiate multidisciplinary compatible architectures piteously repurpose leading-edge growth strategies with just in time web-readiness communicate timely meta-services.'],
  ['', 'Onubia semper vel donec torquent fusce mauris felis aptent lacinia nisl, lectus himenaeos euismod molestie iaculis interdum in laoreet condimentum dictum, quisque quam risus sollicitudin gravida ut odio per a et. Gravida maecenas lobortis suscipit mus sociosqu convallis, mollis vestibulum donec aliquam risus sapien ridiculus, nulla sollicitudin eget in venenatis. Tortor montes platea iaculis posuere per mauris, eros porta blandit curabitur ullamcorper varius.'],
  ['Quote', '“Placerat pretium tristique mattis tellus accuan metus dictumst vivamus odio nulla fusce auctor into suscipit habitasse class congue potenti iaculis” — Daniel X. Horrar, Author'],
  ['', 'Ultrices iaculis commodo parturient euismod pulvinar donec cum eget a, accumsan viverra cras praesent cubilia dignissim ad rhoncus. Gravida maecenas lobortis suscipit mus sociosqu convallis, mollis vestibulum donec aliquam risus sapien ridiculus, nulla sollicitudin eget in venenatis. Tortor montes platea iaculis posuere per mauris, eros porta blandit curabitur ullamcorper varius, nostra ante risus egestas suscipit. Quisque interdum nec parturient facilisis nunc ac quam, ad est cubilia mauris himenaeos nascetur vestibulum.'],
  ['Ultimate Business Strategy Solution', 'Gravida maecenas lobortis suscipit mus sociosqu convallis, mollis vestibulum donec aliquam risus sapien ridiculus, nulla sollicitudin eget in venenatis. Tortor montes platea iaculis posuere per mauris, eros porta blandit curabitur ullamcorper varius nostra ante risus egestas.'],
  ['', ''],
  ['', 'Cubilia hendrerit luctus sem aptent curae gravida maecenas eleifend nunc nec vitae morbi sodales fusce tristique aenean habitasse mattis sociis feugiat conubia mus auctor praesent urna tincidunt taciti dui lobortis nullam. Mattis placerat feugiat ridiculus sed a per curae fermentum aenean facilisi, vitae urna imperdiet ac mauris non inceptos luctus hac odio.'],
]

const genericChecklist = [
  'How will activities of traditional manufacturing',
  'All these digital projects aim to enhance',
  'Laoreet dolore niacin sodium glutimate',
  'I monitor my software that takes screenshots',
  'Minim veniam sodium glutimate nostrud',
  'Business online application strategy',
  'Information technology converts to business',
]

const processSteps = [
  ['01', 'Discovery & Compliance Audit', 'We begin with an in-depth consultation to understand your specific goals, target audience, and key performance indicators. Simultaneously, our compliance team audits all campaign materials to ensure 100% adherence to industry regulations (CMS, TCPA, HIPAA).'],
  ['02', 'Agent Pod Deployment & Campaign Launch', 'Your campaign is assigned to a dedicated pod of trained agents who become experts in your brand. We launch the campaign with continuous monitoring, using real-time analytics to optimize for peak performance from day one.'],
  ['03', 'Agent Pod Deployment & Campaign Launch', 'Your campaign is assigned to a dedicated pod of trained agents who become experts in your brand. We launch the campaign with continuous monitoring, using real-time analytics to optimize for peak performance from day one.'],
  ['04', 'Continuous Optimization & Reporting', 'You receive transparent, detailed reports on key metrics—call volume, lead quality, conversion rates, and ROI. We hold weekly strategy sessions to review data and refine our approach for constant improvement.'],
]

const teamSlugs = [
  'julian-wyat',
  'alan-dosan',
  'beckett-hayden',
  'oulian-miyako',
  'hake-mowana',
  'orko-sing',
  'ashik-kety',
  'head-wyat',
  'ibra-dosan',
]

const portfolioSlugs = [
  'agency-growth-check',
  'digital-startup-agency',
  'our-business-growth',
  'startup-business-growth',
  'marketing-solution',
  'strategy-growth-check',
  'business-growth-model',
  'business-growth-check-3',
  'business-growth-check',
]

const legalContent = {
  privacy: [
    ['Introduction', [
      'This Privacy Policy describes Our policies and procedures on the collection, use and disclosure of Your information when You use the Service and tells You about Your privacy rights and how the law protects You.',
      'We use Your Personal data to provide and improve the Service. By using the Service, You agree to the collection and use of information in accordance with this Privacy Policy. This Privacy Policy has been created with the help of the Privacy Policy Generator.',
    ]],
    ['Interpretation and Definitions', [
      'The words of which the initial letter is capitalized have meanings defined under the following conditions. The following definitions shall have the same meaning regardless of whether they appear in singular or in plural.',
    ]],
    ['Definitions', [
      'Account means a unique account created for You to access our Service or parts of our Service.',
      'Affiliate means an entity that controls, is controlled by or is under common control with a party, where “control” means ownership of 50% or more of the shares, equity interest or other securities entitled to vote for election of directors or other managing authority.',
      'Company (referred to as either “the Company”, “We”, “Us” or “Our” in this Agreement) refers to Telly Tox BPO, 7901 4th St N # 19973, St.Petersburg, FL 33702.',
      'Cookies are small files that are placed on Your computer, mobile device or any other device by a website, containing the details of Your browsing history on that website among its many uses.',
      'Country refers to: Florida, United States. Device means any device that can access the Service such as a computer, a cellphone or a digital tablet. Personal Data is any information that relates to an identified or identifiable individual.',
      'Service refers to the Website. Service Provider means any natural or legal person who processes the data on behalf of the Company. Usage Data refers to data collected automatically, either generated by the use of the Service or from the Service infrastructure itself.',
      'Website refers to Telly Tox BPO, accessible from https://tellytox.com/. You means the individual accessing or using the Service, or the company, or other legal entity on behalf of which such individual is accessing or using the Service, as applicable.',
    ]],
    ['Collecting and Using Your Personal Data', [
      'While using Our Service, We may ask You to provide Us with certain personally identifiable information that can be used to contact or identify You. Personally identifiable information may include, but is not limited to: email address; first name and last name; phone number; address, state, province, ZIP/postal code, and city.',
      'Usage Data is collected automatically when using the Service. It may include Your Device’s Internet Protocol address, browser type and version, pages visited, time and date of Your visit, time spent on those pages, unique device identifiers and other diagnostic data.',
      'When You access the Service by or through a mobile device, We may collect certain information automatically, including the type of mobile device, its unique ID, IP address, operating system, mobile Internet browser, unique device identifiers and other diagnostic data. We may also collect information that Your browser sends whenever You visit our Service.',
    ]],
    ['Tracking Technologies and Cookies', [
      'We use Cookies and similar tracking technologies to track activity on Our Service and store certain information. Tracking technologies used are beacons, tags, and scripts to collect and track information and to improve and analyze Our Service.',
      'Cookies or Browser Cookies. A cookie is a small file placed on Your Device. You can instruct Your browser to refuse all Cookies or to indicate when a Cookie is being sent. However, if You do not accept Cookies, You may not be able to use some parts of our Service. Unless you have adjusted Your browser setting so that it will refuse Cookies, our Service may use Cookies.',
      'Web Beacons. Certain sections of our Service and our emails may contain small electronic files known as web beacons (also referred to as clear gifs, pixel tags, and single-pixel gifs) that permit the Company to count users who have visited those pages or opened an email and for related website statistics.',
      'Cookies can be “Persistent” or “Session” Cookies. Persistent Cookies remain on Your personal computer or mobile device when You go offline, while Session Cookies are deleted as soon as You close Your web browser. We use both Session and Persistent Cookies.',
      'Necessary / Essential Cookies are session cookies administered by Us and are essential to provide You with services available through the Website and to enable You to use some of its features. Cookies Policy / Notice Acceptance Cookies are persistent cookies that identify if users have accepted the use of cookies on the Website.',
      'Functionality Cookies are persistent cookies that allow us to remember choices You make when You use the Website, such as remembering Your login details or language preference, for a more personal experience. For more information about the cookies we use and Your choices, please visit our Cookies Policy or the Cookies section of this Privacy Policy.',
    ]],
    ['Use of Your Personal Data', [
      'The Company may use Personal Data for the following purposes:',
      'To provide and maintain our Service, including to monitor the usage of our Service.',
      'To manage Your Account: to manage Your registration as a user of the Service. The Personal Data You provide can give You access to different functionalities of the Service that are available to You as a registered user.',
      'For the performance of a contract: the development, compliance and undertaking of the purchase contract for the products, items or services You have purchased or of any other contract with Us through the Service.',
      'To contact You: To contact You by email, telephone calls, SMS, or other equivalent forms of electronic communication, such as a mobile application’s push notifications regarding updates or informative communications related to the functionalities, products or contracted services, including the security updates, when necessary or reasonable for their implementation.',
      'To provide You with news, special offers and general information about other goods, services and events which we offer that are similar to those that You have already purchased or enquired about unless You have opted not to receive such information.',
      'To manage Your requests: To attend and manage Your requests to Us.',
      'For business transfers: We may use Your information to evaluate or conduct a merger, divestiture, restructuring, reorganization, dissolution, or other sale or transfer of some or all of Our assets, whether as a going concern or as part of bankruptcy, liquidation, or similar proceeding, in which Personal Data held by Us about our Service users is among the assets transferred.',
      'For other purposes: We may use Your information for other purposes, such as data analysis, identifying usage trends, determining the effectiveness of our promotional campaigns and to evaluate and improve our Service, products, services, marketing and Your experience.',
      'We may share Your personal information in the following situations:',
      'With Service Providers: We may share Your personal information with Service Providers to monitor and analyze the use of our Service, to contact You.',
      'For business transfers: We may share or transfer Your personal information in connection with, or during negotiations of, any merger, sale of Company assets, financing, or acquisition of all or a portion of Our business to another company.',
      'With Affiliates: We may share Your information with Our affiliates, in which case we will require those affiliates to honor this Privacy Policy. Affiliates include Our parent company and any other subsidiaries, joint venture partners or other companies that We control or that are under common control with Us.',
      'With business partners: We may share Your information with Our business partners to offer You certain products, services or promotions.',
      'With other users: when You share personal information or otherwise interact in the public areas with other users, such information may be viewed by all users and may be publicly distributed outside.',
      'With Your consent: We may disclose Your personal information for any other purpose with Your consent.',
    ]],
    ['Retention of Your Personal Data', [
      'The Company will retain Your Personal Data only for as long as is necessary for the purposes set out in this Privacy Policy. We will retain and use Your Personal Data as necessary to comply with legal obligations, resolve disputes, and enforce our legal agreements and policies.',
      'The Company will also retain Usage Data for internal analysis purposes. Usage Data is generally retained for a shorter period, except when it is used to strengthen security or improve the functionality of Our Service, or We are legally obligated to retain it for longer.',
    ]],
    ['Transfer of Your Personal Data', [
      'Your information, including Personal Data, is processed at the Company’s operating offices and in any other places where the parties involved in the processing are located. It may be transferred to—and maintained on—computers located outside of Your state, province, country or other governmental jurisdiction where data protection laws may differ.',
      'Your consent to this Privacy Policy followed by Your submission of such information represents Your agreement to that transfer. The Company will take all steps reasonably necessary to ensure that Your data is treated securely and in accordance with this Privacy Policy and no transfer will take place without adequate controls in place.',
    ]],
    ['Delete Your Personal Data', [
      'You have the right to delete or request that We assist in deleting the Personal Data that We have collected about You. Our Service may give You the ability to delete certain information about You from within the Service.',
      'You may update, amend, or delete Your information at any time by signing in to Your Account, if you have one, and visiting the account settings section. You may also contact Us to request access to, correct, or delete any personal information that You have provided to Us.',
      'Please note, however, that We may need to retain certain information when we have a legal obligation or lawful basis to do so.',
    ]],
    ['Disclosure of Your Personal Data', [
      'Business Transactions: If the Company is involved in a merger, acquisition or asset sale, Your Personal Data may be transferred. We will provide notice before Your Personal Data is transferred and becomes subject to a different Privacy Policy.',
      'Law enforcement: Under certain circumstances, the Company may be required to disclose Your Personal Data if required to do so by law or in response to valid requests by public authorities (e.g. a court or a government agency).',
      'Other legal requirements: The Company may disclose Your Personal Data in the good faith belief that such action is necessary to comply with a legal obligation; protect and defend the rights or property of the Company; prevent or investigate possible wrongdoing in connection with the Service; protect the personal safety of Users of the Service or the public; or protect against legal liability.',
    ]],
    ['Security of Your Personal Data', [
      'The security of Your Personal Data is important to Us, but remember that no method of transmission over the Internet, or method of electronic storage is 100% secure. While We strive to use commercially acceptable means to protect Your Personal Data, We cannot guarantee its absolute security.',
    ]],
    ['Children’s Privacy', [
      'Our Service does not address anyone under the age of 13. We do not knowingly collect personally identifiable information from anyone under the age of 13. If You are a parent or guardian and are aware that Your child has provided Us with Personal Data, please contact Us. If We become aware of collection without verification of parental consent, We take steps to remove that information from Our servers.',
      'If We need to rely on consent as a legal basis for processing Your information and Your country requires consent from a parent, We may require Your parent’s consent before We collect and use that information.',
    ]],
    ['Links to Other Websites', [
      'Our Service may contain links to other websites that are not operated by Us. If You click on a third party link, You will be directed to that third party’s site. We strongly advise You to review the Privacy Policy of every site You visit.',
      'We have no control over and assume no responsibility for the content, privacy policies or practices of any third party sites or services.',
    ]],
    ['Changes to this Privacy Policy', [
      'We may update Our Privacy Policy from time to time. We will notify You of any changes by posting the new Privacy Policy on this page.',
      'We will let You know via email and/or a prominent notice on Our Service, prior to the change becoming effective and update the “Last updated” date at the top of this Privacy Policy.',
      'You are advised to review this Privacy Policy periodically for any changes. Changes to this Privacy Policy are effective when they are posted on this page.',
    ]],
    ['Contact Us', [
      'If you have any questions about this Privacy Policy, You can contact us: By email: info@tellytox.com; by visiting our Contact page; by phone number: +1 (786) 936-4891.',
    ]],
  ],
  terms: [
    ['Introduction', ['Please read these terms and conditions carefully before using Our Service.']],
    ['Interpretation and Definitions', [
      'The words of which the initial letter is capitalized have meanings defined under the following conditions. The following definitions shall have the same meaning regardless of whether they appear in singular or in plural.',
    ]],
    ['Definitions', [
      'Affiliate means an entity that controls, is controlled by or is under common control with a party, where “control” means ownership of 50% or more of the shares, equity interest or other securities entitled to vote for election of directors or other managing authority.',
      'Country refers to: Florida, United States. Company (referred to as either “the Company”, “We”, “Us” or “Our” in this Agreement) refers to Telly Tox BPO, 7901 4th St N # 19973, St.Petersburg, FL 33702.',
      'Device means any device that can access the Service such as a computer, a cellphone or a digital tablet. Service refers to the Website.',
      'Terms and Conditions (also referred as “Terms”) mean these Terms and Conditions that form the entire agreement between You and the Company regarding the use of the Service. This Terms and Conditions agreement has been created with the help of the Terms and Conditions Generator.',
      'Third-party Social Media Service means any services or content (including data, information, products or services) provided by a third-party that may be displayed, included or made available by the Service.',
      'Website refers to Telly Tox BPO, accessible from https://tellytox.com/. You means the individual accessing or using the Service, or the company, or other legal entity on behalf of which such individual is accessing or using the Service, as applicable.',
    ]],
    ['Acknowledgment', [
      'These are the Terms and Conditions governing the use of this Service and the agreement that operates between You and the Company. These Terms and Conditions set out the rights and obligations of all users regarding the use of the Service.',
      'Your access to and use of the Service is conditioned on Your acceptance of and compliance with these Terms and Conditions. These Terms and Conditions apply to all visitors, users and others who access or use the Service.',
      'By accessing or using the Service You agree to be bound by these Terms and Conditions. If You disagree with any part of these Terms and Conditions then You may not access the Service.',
      'You represent that you are over the age of 18. The Company does not permit those under 18 to use the Service.',
      'Your access to and use of the Service is also conditioned on Your acceptance of and compliance with the Privacy Policy of the Company. Our Privacy Policy describes Our policies and procedures on the collection, use and disclosure of Your personal information when You use the Application or the Website and tells You about Your privacy rights and how the law protects You. Please read Our Privacy Policy carefully before using Our Service.',
    ]],
    ['Links to Other Websites', [
      'Our Service may contain links to third-party web sites or services that are not owned or controlled by the Company.',
      'The Company has no control over, and assumes no responsibility for, the content, privacy policies, or practices of any third party web sites or services. You further acknowledge and agree that the Company shall not be responsible or liable, directly or indirectly, for any damage or loss caused or alleged to be caused by or in connection with the use of or reliance on any such content, goods or services available on or through any such web sites or services.',
      'We strongly advise You to read the terms and conditions and privacy policies of any third-party web sites or services that You visit.',
    ]],
    ['Termination', [
      'We may terminate or suspend Your access immediately, without prior notice or liability, for any reason whatsoever, including without limitation if You breach these Terms and Conditions. Upon termination, Your right to use the Service will cease immediately.',
    ]],
    ['Limitation of Liability', [
      'Notwithstanding any damages that You might incur, the entire liability of the Company and any of its suppliers under any provision of this Terms and Your exclusive remedy for all of the foregoing shall be limited to the amount actually paid by You through the Service or 100 USD if You haven’t purchased anything through the Service.',
      'To the maximum extent permitted by applicable law, in no event shall the Company or its suppliers be liable for any special, incidental, indirect, or consequential damages whatsoever (including, but not limited to, damages for loss of profits, loss of data or other information, for business interruption, for personal injury, loss of privacy arising out of or in any way related to the use of or inability to use the Service, third-party software and/or third-party hardware used with the Service, or otherwise in connection with any provision of this Terms), even if the Company or any supplier has been advised of the possibility of such damages and even if the remedy fails of its essential purpose.',
      'Some states do not allow the exclusion of implied warranties or limitation of liability for incidental or consequential damages, which means that some of the above limitations may not apply. In these states, each party’s liability will be limited to the greatest extent permitted by law.',
    ]],
    ['“AS IS” and “AS AVAILABLE” Disclaimer', [
      'The Service is provided to You “AS IS” and “AS AVAILABLE” and with all faults and defects without warranty of any kind. To the maximum extent permitted under applicable law, the Company, on its own behalf and on behalf of its Affiliates and its and their respective licensors and service providers, expressly disclaims all warranties, whether express, implied, statutory or otherwise, with respect to the Service, including all implied warranties of merchantability, fitness for a particular purpose, title and non-infringement, and warranties that may arise out of course of dealing, course of performance, usage or trade practice. Without limitation to the foregoing, the Company provides no warranty or undertaking, and makes no representation of any kind that the Service will meet Your requirements, achieve any intended results, be compatible or work with any other software, applications, systems or services, operate without interruption, meet any performance or reliability standards or be error free or that any errors or defects can or will be corrected.',
      'Without limiting the foregoing, neither the Company nor any of the company’s provider makes any representation or warranty of any kind, express or implied: (i) as to the operation or availability of the Service, or the information, content, and materials or products included thereon; (ii) that the Service will be uninterrupted or error-free; (iii) as to the accuracy, reliability, or currency of any information or content provided through the Service; or (iv) that the Service, its servers, the content, or e-mails sent from or on behalf of the Company are free of viruses, scripts, trojan horses, worms, malware, timebombs or other harmful components.',
      'Some jurisdictions do not allow the exclusion of certain types of warranties or limitations on applicable statutory rights of a consumer, so some or all of the above exclusions and limitations may not apply to You. But in such a case the exclusions and limitations set forth in this section shall be applied to the greatest extent enforceable under applicable law.',
    ]],
    ['Governing Law', [
      'The laws of the Country, excluding its conflicts of law rules, shall govern this Terms and Your use of the Service. Your use of the Application may also be subject to other local, state, national, or international laws.',
    ]],
    ['Disputes Resolution', [
      'If You have any concern or dispute about the Service, You agree to first try to resolve the dispute informally by contacting the Company.',
    ]],
    ['For European Union (EU) Users', [
      'If You are a European Union consumer, you will benefit from any mandatory provisions of the law of the country in which You are resident.',
    ]],
    ['United States Legal Compliance', [
      'You represent and warrant that (i) You are not located in a country that is subject to the United States government embargo, or that has been designated by the United States government as a “terrorist supporting” country, and (ii) You are not listed on any United States government list of prohibited or restricted parties.',
    ]],
    ['Severability and Waiver', [
      'Severability: If any provision of these Terms is held to be unenforceable or invalid, such provision will be changed and interpreted to accomplish its objectives to the greatest extent possible under applicable law and the remaining provisions will continue in full force and effect.',
      'Waiver: Except as provided herein, the failure to exercise a right or to require performance of an obligation under these Terms shall not affect a party’s ability to exercise such right or require performance at any time thereafter nor shall waiver of a breach constitute waiver of any subsequent breach.',
    ]],
    ['Translation Interpretation', [
      'These Terms and Conditions may have been translated if We have made them available to You on our Service. You agree that the original English text shall prevail in the case of a dispute.',
    ]],
    ['Changes to These Terms and Conditions', [
      'We reserve the right, at Our sole discretion, to modify or replace these Terms at any time. If a revision is material We will make reasonable efforts to provide at least 30 days’ notice prior to any new terms taking effect. What constitutes a material change will be determined at Our sole discretion.',
      'By continuing to access or use Our Service after those revisions become effective, You agree to be bound by the revised terms. If You do not agree to the new terms, in whole or in part, please stop using the website and the Service.',
    ]],
    ['Contact Us', [
      'If you have any questions about these Terms and Conditions, You can contact us: By email: info@tellytox.com; by visiting our Contact page; by phone number: +1 (786) 936-4891.',
    ]],
  ],
}

const sitemaps = {
  categories: ['uncategorized', 'business-solution', 'corporate-solution', 'marketing-solution', 'strategy-business'],
  teamCategories: ['developer', 'founder', 'manager', 'ui-ux-designer'],
  portfolioCategories: ['business-growth', 'marketing', 'solution'],
  authors: ['infotellytox-com'],
  portfolio: portfolioSlugs,
  teams: teamSlugs,
  builderPages: [
    'rtelements_pro/home-2-price-table-2',
    'rtelements_pro/home-2-price-table',
    'rtelements_pro/home-3-price-tablemonthly',
    'rtelements_pro/home-3-price-tableyearly',
    'rtelements_pro/price-tablemonthly',
    'rtelements_pro/price-tableyearly',
    'canvas/sidebar-content',
    'elementor-hf/footer',
    'elementor-hf/header',
  ],
}

export {
  blogPosts,
  genericPostSections,
  genericChecklist,
  legalContent,
  portfolioSlugs,
  processSteps,
  serviceSummaries,
  siteImages,
  sitemaps,
  testimonials,
  teamSlugs,
}
