// Everything the page says lives here. Edit this file to update the site.

export const profile = {
  name: 'Moataz Maher',
  role: 'Full Stack Engineer',
  tagline: 'I build the Java backends that keep a business running, and the screens people use on top of them.',
  location: 'Alexandria, Egypt',
  timezone: 'UTC+2',
  email: 'moatazmaher1998@gmail.com',
  linkedin: 'https://www.linkedin.com/in/moataz-maher-58a2b8146/',
  github: 'https://github.com/MoatazMaher1998',
  cv: 'Moataz_Maher_CV.pdf',
  available: 'Open to remote roles and freelance projects',
  about: [
    'Hi, I\'m Moataz. By day I\'m a full stack engineer at <a href="https://www.novomind.com/en/">novomind</a>, a German software company, where I\'ve worked since 2022 on everything from an AI platform\'s API gateway to marketplace integrations for Amazon and eBay.',
    'Outside work I build complete systems for small businesses, usually on my own: a factory ERP, an online store, a training platform with payments and live video. I like the whole trip, from the first Figma screen to the server it runs on and the backup email that lands every night.',
  ],
}

export const job = {
  company: 'novomind',
  companyUrl: 'https://www.novomind.com/en/',
  role: 'Full Stack Engineer',
  period: 'Jul 2022 – present',
  place: 'Alexandria office · HQ in Hamburg',
  summary: 'novomind makes commerce and customer service software for retailers and enterprises. I\'ve worked across four of its product teams.',
  links: [
    { label: 'novomind.com', href: 'https://www.novomind.com/en/' },
    { label: 'AI Platform', href: 'https://www.novomind.com/en/ai-data/ai-platform/' },
    { label: 'iMarket', href: 'https://www.novomind.com/en/digital-commerce/imarket/' },
    { label: 'iAgent', href: 'https://www.novomind.com/en/products/novomind-iagent/' },
  ],
  teams: [
    {
      name: 'AI Platform',
      points: [
        'Built and run the Spring WebFlux API gateway: the single front door for all traffic to an agentic AI platform used by enterprise clients.',
        'Built a RabbitMQ accounting service that every novomind product reports to, and Redis caching in front of slow Azure calls.',
        'Built Apache Superset dashboards on custom PostgreSQL views for live operational numbers.',
      ],
    },
    {
      name: 'AI Hub',
      points: [
        'Took releases from 5–6 hours down to 1–2 (75% faster) by parallelising and caching the GitLab CI/CD pipeline.',
        'Integrated OpenAI, Gemini, DeepL and Neuroflash, with Nuxt.js on the front and Spring Boot behind it.',
      ],
    },
    {
      name: 'iMarket',
      points: [
        'Connected the platform to nine marketplaces, including Amazon, eBay, Otto, Kaufland, Allegro and Bol.com.',
        'Built the Angular 16–19 frontend with Jest tests, cut build time by 25%, and mentored junior developers.',
      ],
    },
    {
      name: 'iAgent',
      points: [
        'Maintained the core product (Spring Boot, JSF, Vue.js) and built a multi-threaded bridge to a Dockerised similarity search engine.',
      ],
    },
  ],
  stack: ['Java', 'Spring Boot', 'WebFlux', 'Angular', 'Nuxt.js', 'PostgreSQL', 'RabbitMQ', 'Redis', 'GitLab CI/CD', 'Kubernetes'],
}

export type Project = {
  name: string
  role: string
  period: string
  summary: string
  points: string[]
  stack: string[]
  link?: { href: string, label: string }
  note?: string
  image?: { src: string, alt: string, caption: string }
}

export const projects: Project[] = [
  {
    name: 'Piranha Factory System',
    role: 'Freelance · designed and built it',
    period: 'Nov 2026 – now',
    summary: 'The ERP that replaced the Excel workbooks running a swimwear factory in Alexandria. Orders, cutting, the factory floor, warehouse, payroll and the cash book, in one place.',
    points: [
      'Nine modules, with access set per person: which modules they open and which actions they can take inside each.',
      'Prices are suggested from a factory hourly rate the system works out itself; payroll handles monthly, weekly, daily and per-piece pay.',
      'Nothing is ever deleted. Corrections need a reason, months get closed, and the database is backed up to Google Drive every night.',
      'I designed the whole UI and its design system in Figma before writing the frontend.',
    ],
    stack: ['Spring Boot', 'Nuxt.js', 'PostgreSQL', 'Docker', 'Figma', 'Linux VPS'],
    note: 'Behind a login. Happy to show it on a call.',
    image: {
      src: 'work/piranha.webp',
      alt: 'Piranha Factory System owner dashboard showing orders by status, workers on the floor and money owed',
      caption: 'The owner\'s dashboard, from my Figma file (sample data).',
    },
  },
  {
    name: 'Marshia Store',
    role: 'Freelance · full build',
    period: 'Nov 2026 – now',
    summary: 'Online store for Marshia, a modest-fashion brand from Alexandria, in English and Arabic.',
    points: [
      'Catalogue with filters by size, colour, price and fabric; bag, wishlist, accounts, cash on delivery and order tracking.',
      'A staging site of its own, so changes are tried before customers see them.',
      'Daily backups and an email the moment a page fails to load.',
    ],
    stack: ['Spring Boot', 'Nuxt.js', 'GitHub Actions', 'Linux VPS'],
    link: { href: 'https://marshiastore.com', label: 'marshiastore.com' },
    image: {
      src: 'work/marshia.webp',
      alt: 'Marshia Store category page with product photos and filters',
      caption: 'A category page with its filters.',
    },
  },
  {
    name: 'SkillSouq',
    role: 'Part-time · the whole backend',
    period: 'Jan – Oct 2026',
    summary: 'Live training for the energy sector: instructors teach over video, learners pay by card, instructors get paid in their own currency.',
    points: [
      'Stripe for payments and Wise for payouts, behind one payment-provider interface, with idempotency so a retry never charges twice.',
      'Live classes on Daily.co with role-based rooms and short-lived join tokens.',
      'No pull request merged below 90% test coverage (JaCoCo in GitHub Actions).',
    ],
    stack: ['Spring Boot', 'PostgreSQL', 'Flyway', 'Stripe', 'Wise', 'Daily.co', 'Render'],
    link: { href: 'https://app.skillsouq.com/', label: 'app.skillsouq.com' },
  },
  {
    name: 'EatsAndBeats',
    role: 'Part-time · backend',
    period: 'Mar 2025 – Sep 2026',
    summary: 'Restaurant discovery and reservations. I built the Spring Boot backend and later worked on the reservations site.',
    points: [
      'Fuzzy and location-based search for restaurants and dishes with Elasticsearch.',
      'Vouchers with global, per-user and per-restaurant rules; refresh-token rotation; an API shaped together with the Flutter team.',
      'Shipped on AWS EC2 with Docker, NGINX and HTTPS, then moved everything to Render.',
    ],
    stack: ['Spring Boot', 'PostgreSQL', 'Elasticsearch', 'Docker', 'AWS EC2'],
    link: { href: 'https://eatsandbeats.com', label: 'eatsandbeats.com' },
    image: {
      src: 'work/eats.webp',
      alt: 'EatsAndBeats reservations website home page',
      caption: 'The reservations site.',
    },
  },
  {
    name: 'Sigma warehouse backend',
    role: 'Freelance · backend',
    period: 'Mar – Apr 2026',
    summary: 'Inventory system used inside Sigma Petroleum Services.',
    points: [
      'One approval workflow for creating, editing and deleting anything, with a full audit trail. New record types plug in through a service registry.',
      'JWT with refresh-token rotation and IP rate limiting, stricter on login.',
    ],
    stack: ['Spring Boot', 'PostgreSQL', 'Spring Security', 'Flyway'],
  },
]

export const skills: { group: string, items: string }[] = [
  { group: 'Backend', items: 'Java, Spring Boot, WebFlux, Spring Security, JPA / Hibernate, Flyway, RabbitMQ, Redis' },
  { group: 'Frontend', items: 'Angular 16–19, Nuxt.js, Vue.js, TypeScript' },
  { group: 'Data', items: 'PostgreSQL, Elasticsearch, Apache Superset' },
  { group: 'Shipping it', items: 'Docker, GitLab CI/CD, GitHub Actions, AWS EC2, Render, Linux VPS, NGINX' },
  { group: 'Plugged in', items: 'Stripe, Wise, Daily.co, OpenAI, Gemini, DeepL, marketplace APIs' },
  { group: 'Testing', items: 'JUnit, Mockito, JaCoCo, Jest, Playwright' },
]

export const approach = 'I use Claude every day, with rules: each project starts with a CLAUDE.md that fixes the code structure, the agent runs the build and tests before I look at anything, and I review every diff myself against a checklist that hunts for shortcuts.'

export const education = 'BSc Computer and Communication Engineering, Alexandria University (2016 – 2021)'

export const outside = {
  title: 'Off the clock',
  text: 'Before code, there was the pool. I swam competitively and raced for Egypt\'s national team, which explains the early mornings and the stubbornness. Piranha, the factory in my first project, is my family\'s swimwear business, so that one is personal.',
  photos: [
    { src: 'moataz-swimming-3.jpg', alt: 'Moataz swimming butterfly in a race lane' },
    { src: 'moataz-swimming-2.jpg', alt: 'Moataz on the podium holding two trophies' },
  ],
}
