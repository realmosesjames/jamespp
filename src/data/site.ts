// Site-wide content. Image values are paths relative to src/assets/images (see ASSETS.md)
// (resolved with `image()` from src/utils/media.ts). Where every asset came from: ASSETS.md / src/data/assets.json.
//
// Copy fixes applied during migration are listed in MIGRATION.md §16.

export const site = {
  name: 'James Moses',
  title: 'James Moses - Independent Digital Designer | Premium Framer Partner',
  titleSuffix: 'Framer revamp expert',
  description:
    'The designer behind solid Marketing Directors and Venture Partners making serious moves. I do branding, website and Framer development for ambitious teams who love clean interaction.',
  url: 'https://realmosesjames.com',
  favicon: 'brand/favicon-jm-mo-monogram.png',
  logo: 'brand/logo-jm-mo.png',
  badge: 'brand/badge-not-another-framer-developer.png',
  email: 'Jamesmosesofficial@gmail.com',
  timezone: 'Africa/Lagos',
  timezoneLabel: 'Global/Lagos GMT+1',
  availability: 'Hire me (Available January 2027)',
  hiddenTabTitle: '👋 Pls Hire James Now!',
  partner: {
    label: 'Partner - Herox Studio™',
    sub: 'A Framer Revamp Company',
    href: 'https://contra.com/heroxstudio/work?r=realmosesjames',
  },
  calUrl: 'https://cal.com/realmosesjames',
  contraUrl: 'https://contra.com/realmosesjames',
  /** Framer profile, confirmed by James (Dec 2026). */
  framerProfileUrl: 'https://www.framer.com/@realmosesjames/',
  contraWorkUrl: 'https://contra.com/realmosesjames/work?r=realmosesjames',
  sameAs: [
    'https://www.linkedin.com/in/realmosesjames/',
    'https://x.com/realmosesjames',
    'https://www.instagram.com/og_mosesjames',
    'https://contra.com/realmosesjames',
    'https://www.framer.com/@realmosesjames/',
  ],
};

export const navigation = [
  { label: 'Approach', href: '/#approach' },
  { label: 'Project', href: '/#project' },
  { label: 'Journal', href: 'https://www.linkedin.com/in/realmosesjames/' },
];

export const stayConnected = [
  { label: 'Get an Estimate', href: 'https://cal.com/realmosesjames' },
  { label: 'Hire me on contra', href: 'https://contra.com/realmosesjames' },
  { label: 'Book a Discovery call', href: 'https://cal.com/realmosesjames' },
];

/** Large links in the Quick Menu overlay. */
export const menuLinks = [
  { label: 'Home', href: '/' },
  { label: 'Works', href: '/works' },
  { label: 'Open Framer class', href: 'https://schoolofframer.com' },
  { label: 'Herox studio', href: 'https://herox.studio' },
  { label: 'Contact', href: '/contact' },
];

export const socials = [
  { label: 'Instagram', href: 'https://www.instagram.com/og_mosesjames' },
  { label: 'Twitter / X', href: 'https://x.com/realmosesjames' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/realmosesjames/' },
];

export const hero = {
  eyebrow: 'GMT Framer Partner/Expert',
  headline: 'Nocode / Digital Designer',
  taglineStrong: 'Creative Taste.',
  tagline: 'Deep Knowledge. Decisive Thinking. Strong Execution.',
  audience: 'For B2B SaaS and Venture Partners',
  /** Flip-book: hard cuts, ~500 ms per frame, in this order (as on the live site). */
  photos: [
    'portraits/hero-flipbook-01.png',
    'portraits/hero-flipbook-02.jpg',
    'portraits/hero-flipbook-03.jpg',
    'portraits/hero-flipbook-04.jpg',
    'portraits/hero-flipbook-05.jpg',
    'portraits/hero-flipbook-06.jpg',
  ],
  intro: [
    'I’m an independent brand & web platform | presence designer focused on building for the web.',
    'I work on marketing website/brand revamps and custom Framer (CMS) builds, using tools like Figma, Reve, Flora AI, Claude, ChatGPT, and other AI workflows to move faster and deliver better results.',
    'I partner with marketing teams and VC-backed companies to turn underperforming sites into polished, conversion-ready experiences that truly reflect their brand—whether on a project basis or ongoing retainer.',
    'I believe every project is a chance to create something memorable—digital experiences that feel thoughtful, perform well, and build real brand trust.',
  ],
};

export const services = [
  {
    /** Stable key for the JSON-LD @id (#service-<id>); not shown. */
    id: 'web-design-framer-build',
    title: 'High-converting Web Design & Framer Build',
    body: 'I design and build Framer sites that feel like they belong to a Series B company—even if you’re just getting started. Clean layout, clear messaging, and smart structure—so people understand what you do fast and actually take action.',
    tags: ['Landing pages', 'Full scope website', 'Marketing pages'],
  },
  {
    /** Stable key for the JSON-LD @id (#service-<id>); not shown. */
    id: 'brand-design-motion',
    title: 'Brand Design & Interactive Motion',
    body: 'Have a brand idea? I help you level up how your brand shows up—so it feels polished, credible, and ready to scale. Not just visuals—this is about positioning, clarity, and making sure everything feels intentional and investor-ready.',
    tags: ['Brand Guide', 'Design System', 'Visual consistency'],
  },
  {
    /** Stable key for the JSON-LD @id (#service-<id>); not shown. */
    id: 'maintenance-support',
    title: 'Custom Maintenance & Product Support',
    body: 'Your site shouldn’t break every time you want to update it. I set up clean, scalable CMS structures in Framer and optimise your layout so your marketing team can easily edit, publish, and move fast—no dev needed.',
    tags: ['CMS setup', 'Page structure', 'SEO + performance'],
  },
  {
    /** Stable key for the JSON-LD @id (#service-<id>); not shown. */
    id: 'revamp-migration',
    title: 'Template Revamp & Migration (Done Right)',
    body: 'Already have a template or existing site? I’ll turn it into something that actually feels like your brand. From WordPress, HTML, PDFs, or Framer templates—I handle the full revamp so you can launch faster without the mess.',
    tags: ['Migration', 'Framer builds', 'Figma', 'Customisation'],
  },
  {
    /** Stable key for the JSON-LD @id (#service-<id>); not shown. */
    id: 'support-retainers',
    title: 'Ongoing support & retainers',
    body: 'Need updates, tweaks, or improvements as you grow? I’ve got you.\nFast, reliable support so your site keeps up with your product and marketing.',
    tags: ['Updates', 'Improvements', 'Campaign support', 'Performance'],
  },
];

export const about = {
  photo: 'portraits/hero-flipbook-05.jpg',
  paragraphs: [
    'I work closely with teams who care about quality and want their brand to feel Series B-ready—clear, credible, and built to scale.',
    'I’ve spent the past 8+ years designing across industries like emerging funds, B2B, healthcare, web3, energy, and industrial systems, building a strong foundation in helping founders who love Series B taste, and solving complex marketing campaigns and portfolios through a thoughtful design approach.',
    '(→) Verified Framer Partner & Website Revamp Expert',
    'When I’m not designing, I’m usually learning something new—exploring tools, reading, or picking up ideas from different places. Outside of that, I enjoy running with my dog Khode 🏃 and experimenting in the kitchen—both keep my creativity flowing.',
  ],
  stats: [
    { value: '35', label: 'Projects completed' },
    { value: '8+', label: 'Years of experience' },
    { value: '98%', label: 'conversion after UX audit & optimization.' },
  ],
  logos: [
    { name: 'Reshape Clinic', src: '/assets/logos/client-reshape-clinic.svg', w: 117, h: 42 },
    { name: 'Superphonic', src: '/assets/logos/client-superphonic.svg', w: 176, h: 37 },
    { name: 'Thousand Faces', src: '/assets/logos/client-thousand-faces.svg', w: 204, h: 24 },
    { name: 'Framer', src: '/assets/logos/client-framer.svg', w: 112, h: 38 },
    { name: 'Contra', src: '/assets/logos/client-contra.svg', w: 158, h: 30 },
  ],
};

export const testimonials = [
  {
    heading: '1x Hired Collabs',
    name: 'Nevena Meier',
    meta: 'Ex Senior Design Manager, Walmart',
    avatar: 'testimonials/avatar-nevena-meier.png',
    quote: 'James was incredible to work with on my portfolio site. He was collaborative, creative, and responsive and brought my vision to life beautifully. Highly recommend him if you want someone reliable, talented, and easy to work with!',
  },
  {
    heading: 'Hired 4x for Titan Network',
    name: 'Holden Killeen',
    meta: 'Titan Network • Client • Feb 10, 2025',
    avatar: 'testimonials/avatar-holden-killeen.png',
    quote: 'James helped us create and refine a website built with Framer. The design was beautiful, his attention to detail was excellent, and the expertise he provided in helping to resolve issues throughout the whole process was fantastic.',
  },
  {
    heading: '1x Hired Collabs',
    name: 'Michelle Hang Bui',
    meta: 'Snr Principal Designer • Client • Dec 3, 2024',
    avatar: 'testimonials/avatar-michelle-hang-bui.png',
    quote: 'James was an incredible asset in developing our company website. His creative ideas and solutions to our complex requests were enormously helpful and greatly contributed to the success of the project. We truly appreciate his ability to tackle challenges with innovative solutions.',
  },
  {
    heading: '5 months Framer Retainer',
    name: 'Nelson Malath',
    meta: 'Co-founder - Solus Finance • Client • Feb 5, 2024',
    avatar: 'testimonials/avatar-nelson-malath.png',
    quote: "Swift, creative, James understood what we actually wanted without us even explaining a lot. We're definitely working w/ James again and would recommend to anyone looking to get their website built in a sleek, innovative and professional way",
  },
  {
    heading: 'I highly recommend him',
    name: 'Moojan Asghari',
    meta: 'Thousand Eyes On Me • Client • Since 2023',
    avatar: 'testimonials/avatar-moojan-asghari.png',
    quote: 'I have been working with James for the past 2 years and I really love his design taste and work. He has been working with us on the website and some social media and presentation designs and he has always put efforts to make them as we like ...',
  },
  {
    heading: '3x Hired Collabs',
    name: 'Freddie OA Brown',
    meta: 'Memberra • Client • Jan 17, 2026',
    avatar: 'testimonials/avatar-freddie-oa-brown.png',
    quote: "Great experience working together for a quick turnaround and always available to communicate. We'll definitely work together again soon",
  },
];

export const approach = [
  'My process always starts with understanding—diving deep into the product ecosystem, the audience, and what’s already working in the market. From there, I explore ideas, prototype quickly with my stacks, and refine until everything feels simple, functional, and visually sharp.',
  '(→) Creative Taste. Deep Knowledge. Decisive Thinking. Strong Execution.',
];

export const cta = {
  title: ['Ready to build', 'something exceptional?'],
  button: 'Book a 15 mins discovery call',
  note: 'The results of an obsession with quality: 30+ global web awards · $1M+ in pre-seed funding · $800K+ in new project work and leads',
};

export const acknowledgement = {
  title: 'Acknowledgement of Country 🇳🇬',
  lines: [
    'We acknowledge the Ibibio people as the traditional custodians of the land on which we live and work.',
    'We pay our respects to their elders past and present, and honour their enduring culture and heritage.',
  ],
};
