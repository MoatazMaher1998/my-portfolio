// Everything the page says lives here. Edit this file to update the site.

export const profile = {
  name: 'Moataz Maher',
  role: 'Senior Full Stack Engineer',
  tagline: '4.5 years building and supporting production systems in Java, Spring Boot, Angular and ASP.NET Core.',
  location: 'Alexandria, Egypt',
  timezone: 'UTC+2, overlaps the whole EU working day',
  languages: 'Fluent English · native Arabic',
  email: 'moatazmaher1998@gmail.com',
  linkedin: 'https://www.linkedin.com/in/moataz-maher-58a2b8146/',
  github: 'https://github.com/MoatazMaher1998',
  website: 'https://mmaher.cloud',
  cv: 'Moataz_Maher_Farhoud_Senior_Full_Stack_Engineer_CV.pdf',
  available: 'Open to remote roles and freelance projects',
  about: [
    'Hi, I\'m Moataz. By day I\'m a senior full stack engineer at <a href="https://www.novomind.com/en/">novomind</a>, a German software company, where I\'ve worked since 2022 on everything from an agentic AI platform to marketplace integrations for Amazon and eBay. I\'m on the weekly support rota there, taking production incidents from the first report to a verified fix.',
    'Outside work I build complete systems for businesses in Egypt and Germany, usually on my own, and I deal with the owners directly in Arabic or English: a factory ERP, two online stores (one on ASP.NET Core and Angular), a German lab-equipment maker\'s website, a training platform with payments and live video. I like the whole trip, from the first Figma screen to the server it runs on and the backup email that lands every night.',
  ],
}

export const job = {
  company: 'novomind',
  companyUrl: 'https://www.novomind.com/en/',
  role: 'Senior Full Stack Engineer',
  period: 'Jul 2022 – present · Senior since Dec 2026',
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
        'Maintain the Spring WebFlux API gateway: the single front door for all traffic to an agentic AI platform used by enterprise clients.',
        'Built the platform\'s public help center service.',
        'Built a generic accounting microservice on RabbitMQ that other novomind products plug into, and Redis caching in front of slow Azure calls.',
        'On the weekly support rota: reproduce the reported issue, trace it through API responses and service logs to the root cause, ship the fix and verify it after release.',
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
        'Built frontend features in Angular 16–19 with Jest tests, cut build time by 25%, and mentored junior developers.',
      ],
    },
    {
      name: 'iAgent',
      points: [
        'Maintained the core product (Spring Boot, JSF, Vue.js) and built a multi-threaded bridge to a Dockerised similarity search engine.',
      ],
    },
  ],
  stack: ['Java', 'Spring Boot', 'WebFlux', 'Angular', 'TypeScript', 'Nuxt.js', 'PostgreSQL', 'RabbitMQ', 'Redis', 'GitLab CI/CD', 'Azure DevOps', 'Kubernetes'],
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
  image?: { src: string, alt: string, caption: string, wide?: boolean }
  compact?: boolean
}

export const projects: Project[] = [
  {
    name: 'Marshia Store',
    role: 'Freelance · full build',
    period: '2026 – now · in daily use',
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
    name: 'DragLab',
    role: 'Freelance · web developer',
    period: '2026',
    summary: 'Website for DragLab, a German lab-equipment manufacturer (NanoDrag Technology GmbH, Eschborn), and its sister brands DragMed and DragSys.',
    points: [
      'Product catalogue in five languages, with datasheet downloads, quote requests and distributor applications.',
      'Deployed and run on a Contabo VPS.',
    ],
    stack: ['Linux VPS', 'Contabo'],
    link: { href: 'https://www.drag-lab.de', label: 'drag-lab.de' },
    image: {
      src: 'work/draglab.webp',
      alt: 'DragLab products page showing water stills, water baths, incubators and stirrers',
      caption: 'The products page.',
    },
  },
  {
    name: 'Piranha Factory System',
    role: 'Full stack developer · my family\'s swimwear factory',
    period: '2026 – now · in daily use',
    summary: 'The ERP that replaced the factory\'s Excel workbooks. Orders, cutting, the factory floor, warehouse, payroll and the cash book now live in one place, used every day.',
    points: [
      'Nine modules, with access set per person: which modules they open and which actions they can take inside each.',
      'Prices are suggested from a factory hourly rate the system works out itself; payroll handles monthly, weekly, daily and per-piece pay.',
      'Nothing is ever deleted. Corrections need a reason, months get closed, and the database is backed up to Google Drive every night.',
      'I designed the whole UI and its design system in Figma before writing the frontend.',
      'Built a small internal ASP.NET Core Web API in C# for the factory\'s storefront tasks.',
    ],
    stack: ['Spring Boot', 'Nuxt.js', 'ASP.NET Core', 'C#', 'PostgreSQL', 'Docker', 'Figma', 'Linux VPS'],
    link: { href: 'https://factory.piranha-swimming.com', label: 'factory.piranha-swimming.com' },
    note: 'Behind a login. Happy to show it on a call.',
    image: {
      src: 'work/piranha.webp',
      alt: 'Piranha Factory System owner dashboard showing orders by status, workers on the floor and money owed',
      caption: 'The owner\'s dashboard, from my Figma file (sample data).',
    },
  },
  {
    name: 'Atelier Privé',
    role: 'Freelance',
    period: '2026',
    summary: 'Storefront and admin dashboard for a fashion label. Customers browse and order; the owner gets an email and fulfils by hand.',
    points: [
      'ASP.NET Core Web API in C#, two Angular apps (shop and admin) and PostgreSQL, all on one VPS with Docker Compose.',
      'Caddy in front for automatic HTTPS and routing, so every app calls the API on its own origin: no CORS to configure.',
      'Daily database dumps, and the public order endpoint rate-limited per IP.',
    ],
    stack: ['ASP.NET Core', 'C#', 'Angular', 'PostgreSQL', 'Docker Compose', 'Caddy'],
    link: { href: 'https://atelierprive.online/', label: 'atelierprive.online' },
    image: {
      src: 'work/atelier.webp',
      alt: 'Atelier Privé storefront home page with a hero photo and Shop now button',
      caption: 'The live storefront.',
    },
  },
  {
    name: 'SkillSouq',
    role: 'Part-time · the whole backend',
    period: '2026',
    summary: 'Live training for the energy sector: instructors teach over video, learners pay by card, instructors get paid in their own currency.',
    points: [
      'Stripe for payments and Wise for payouts, behind one payment-provider interface, with idempotency so a retry never charges twice.',
      'Live classes on Daily.co with role-based rooms and short-lived join tokens.',
      'No pull request merged below 90% test coverage (JaCoCo in GitHub Actions).',
    ],
    stack: ['Spring Boot', 'PostgreSQL', 'Flyway', 'Stripe', 'Wise', 'Daily.co', 'Render'],
    link: { href: 'https://app.skillsouq.com/', label: 'app.skillsouq.com' },
    image: {
      src: 'work/skillsouq.webp',
      alt: 'SkillSouq home page: live training for the energy sector, with course search',
      caption: 'The learner app (my backend behind it).',
      wide: true,
    },
  },
  {
    name: 'EatsAndBeats',
    role: 'Part-time · full stack',
    period: '2025',
    summary: 'Restaurant discovery and reservations. I built the Spring Boot backend and later worked on the Next.js web version on Vercel.',
    points: [
      'Fuzzy and location-based search for restaurants and dishes with Elasticsearch.',
      'Vouchers with global, per-user and per-restaurant rules; refresh-token rotation; an API shaped together with the Flutter team.',
      'Shipped on AWS EC2 with Docker, NGINX and HTTPS, then moved everything to Render.',
    ],
    stack: ['Spring Boot', 'Next.js', 'PostgreSQL', 'Elasticsearch', 'Docker', 'AWS EC2', 'Vercel'],
    link: { href: 'https://eatsandbeats.com', label: 'eatsandbeats.com' },
    image: {
      src: 'work/eats.webp',
      alt: 'EatsAndBeats reservations website home page',
      caption: 'The Next.js web version.',
    },
  },
  {
    name: 'Sigma warehouse backend',
    role: 'Freelance · backend',
    period: '2026',
    summary: 'Inventory system used inside Sigma Petroleum Services.',
    points: [
      'One approval workflow for creating, editing and deleting anything, with a full audit trail. New record types plug in through a service registry.',
      'JWT with refresh-token rotation and IP rate limiting, stricter on login.',
    ],
    stack: ['Spring Boot', 'PostgreSQL', 'Spring Security', 'Flyway'],
    link: { href: 'https://code-crafters-sigma.onrender.com/#/login', label: 'internal tool login' },
    image: {
      src: 'work/sigma.webp',
      alt: 'Sigma Petroleum Services inventory system sign-in screen',
      caption: 'Sign-in screen. It is an internal tool, so the rest is behind a login.',
    },
  },
]

export const skills: { group: string, items: string }[] = [
  { group: 'Languages', items: 'Java, C#, TypeScript, JavaScript, SQL, HTML, CSS' },
  { group: 'Backend', items: 'Spring Boot, WebFlux, ASP.NET Core Web API, REST APIs, microservices, Spring Security, RabbitMQ, Redis' },
  { group: 'Frontend', items: 'Angular 16–19, Nuxt.js, Next.js, Vue.js' },
  { group: 'Data', items: 'PostgreSQL, Elasticsearch, JPA / Hibernate, Flyway, Apache Superset' },
  { group: 'Shipping it', items: 'Docker, Kubernetes (deployed services), GitLab CI/CD, Azure DevOps, GitHub Actions, AWS EC2, Vercel, Render, Linux VPS, NGINX' },
  { group: 'Testing', items: 'JUnit, Mockito, JaCoCo, Jest, Playwright, automated and regression testing' },
]

export const approach = [
  'I use Claude Code every day, at novomind and on my own subscription for my projects, under rules: every project has a written structure the code must follow, nothing counts as done until the build and tests pass, and I read and own every line that ships.',
  'I test what matters: unit tests, end-to-end scenarios for backends, and on SkillSouq a 90% coverage gate on every pull request.',
]

export const education = 'BSc Computer and Communication Engineering, Alexandria University (2016 – 2021)'

export const outside = {
  title: 'Off the clock',
  text: 'Before code, there was the pool. I swam competitively and raced for Egypt\'s national team, which explains the early mornings and the stubbornness. It\'s also why the Piranha project is personal: swimwear is the family business.',
  photos: [
    { src: 'moataz-swimming-3.jpg', alt: 'Moataz swimming butterfly in a race lane' },
    { src: 'moataz-swimming-2.jpg', alt: 'Moataz on the podium holding two trophies' },
  ],
}
