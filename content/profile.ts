// Everything the page says lives here. Edit this file to update the site.

export const profile = {
  name: 'Moataz Maher',
  role: 'Full Stack Engineer',
  location: 'Alexandria, Egypt (UTC+2)',
  email: 'moatazmaher1998@gmail.com',
  linkedin: 'https://www.linkedin.com/in/moataz-maher-58a2b8146/',
  github: 'https://github.com/MoatazMaher1998',
  cv: 'Moataz_Maher_CV.pdf',
  available: 'Open to remote roles and freelance work',
  intro: [
    'I build backends in Java and Spring Boot, and the Angular or Nuxt frontends that sit on top of them.',
    'Since 2022 I have worked at novomind, a German software company, across four product teams: an agentic AI platform for enterprise clients, an AI content hub, a marketplace integration product and a customer service tool.',
    'Outside that job I design and ship complete systems for small businesses, usually alone: a factory ERP, an online store, a training platform with payments and live video.',
  ],
}

export type Work = {
  name: string
  kind: string
  period: string
  summary: string
  points: string[]
  stack: string[]
  link?: { href: string, label: string }
  note?: string
  image?: { src: string, alt: string, caption: string }
}

export const work: Work[] = [
  {
    name: 'Piranha Factory System',
    kind: 'Freelance · design and full build',
    period: 'Nov 2026 – present',
    summary: 'A browser-based ERP that replaced the Excel workbooks running Piranha, a swimwear factory in Alexandria.',
    points: [
      'Nine modules: dashboard, clients, orders, warehouse, purchases, accounting, payroll, HR and users.',
      'Orders follow the floor: cutting, a daily work log, partial handovers, and prices suggested from a computed factory hourly rate.',
      'Payroll covers monthly, weekly, daily and per-piece pay. Overtime is paid only after approval.',
      'Accounting keeps one cash book with month close. Nothing is deleted; every correction needs a reason.',
      'Access is set per person: the modules they can open and the actions inside each.',
      'I designed the whole UI and its design system in Figma before writing the frontend. Nightly database backups go to Google Drive with an email report.',
    ],
    stack: ['Spring Boot', 'Nuxt.js', 'PostgreSQL', 'Docker', 'Hostinger VPS', 'Figma'],
    note: 'Internal system behind a login. Happy to walk through it on a call.',
    image: {
      src: 'work/piranha.webp',
      alt: 'Piranha Factory System owner dashboard showing orders by status, workers on the floor and money owed',
      caption: 'Owner dashboard, from my Figma designs (sample data).',
    },
  },
  {
    name: 'Marshia Store',
    kind: 'Freelance · full build',
    period: 'Nov 2026 – present',
    summary: 'Online store for Marshia, a modest-fashion brand from Alexandria.',
    points: [
      'English and Arabic storefront: catalogue with filters by size, colour, price and fabric, bag, wishlist and customer accounts.',
      'Cash-on-delivery checkout and order tracking.',
      'A separate staging site, deployed from its own branch, so changes are checked before release.',
      'Daily database backups kept on the server and in Google Drive, and email alerts when something breaks.',
    ],
    stack: ['Spring Boot', 'Nuxt.js', 'GitHub Actions', 'Hostinger VPS'],
    link: { href: 'https://marshiastore.com', label: 'marshiastore.com' },
    image: {
      src: 'work/marshia.webp',
      alt: 'Marshia Store category page with product photos and filters',
      caption: 'Category page with filters.',
    },
  },
  {
    name: 'SkillSouq',
    kind: 'Part-time · sole backend developer',
    period: 'Jan – Oct 2026',
    summary: 'A live training platform for the energy sector. I designed and built the whole backend.',
    points: [
      'Stripe for payments and Wise for multi-currency payouts to instructors, behind one payment-provider interface.',
      'Idempotency keys on payments and idempotent webhook handling, so retries never charge twice.',
      'Live sessions on Daily.co with role-based rooms and short-lived join tokens. Brevo for email, Bunny.net for files.',
      'At least 90% test coverage, enforced by JaCoCo on every pull request in GitHub Actions.',
      'PostgreSQL with Flyway migrations; staging and production on Render.',
    ],
    stack: ['Spring Boot', 'PostgreSQL', 'Flyway', 'Stripe', 'Wise', 'Daily.co', 'JaCoCo', 'Render'],
    link: { href: 'https://app.skillsouq.com/', label: 'app.skillsouq.com' },
  },
  {
    name: 'EatsAndBeats',
    kind: 'Part-time · backend',
    period: 'Mar 2025 – Sep 2026',
    summary: 'Restaurant discovery and reservations. I built the Spring Boot backend and later worked on the reservations website.',
    points: [
      'Modules for restaurants, menus, meals, customisations, orders and vouchers, with global, per-user and per-restaurant discount rules.',
      'Elasticsearch for fuzzy and location-based search of restaurants and dishes.',
      'Token authentication with refresh-token rotation; API shaped together with the Flutter mobile team.',
      'Ran on AWS EC2 with Docker Compose, NGINX and HTTPS, built by GitHub Actions. Later moved the backend, database and search to Render.',
    ],
    stack: ['Spring Boot', 'PostgreSQL', 'Elasticsearch', 'Docker', 'AWS EC2', 'NGINX'],
    link: { href: 'https://eatsandbeats.com', label: 'eatsandbeats.com' },
    image: {
      src: 'work/eats.webp',
      alt: 'EatsAndBeats reservations website home page',
      caption: 'Reservations website.',
    },
  },
  {
    name: 'Sigma warehouse backend',
    kind: 'Freelance · backend',
    period: 'Mar – Apr 2026',
    summary: 'Inventory and warehouse system used internally by Sigma Petroleum Services.',
    points: [
      'A generic approval workflow for creating, editing and deleting records, with a full audit trail.',
      'Any entity joins the approval flow by implementing one interface, found through a service registry.',
      'JWT with refresh-token rotation, IP rate limiting (stricter on login) and Flyway migrations.',
    ],
    stack: ['Spring Boot', 'PostgreSQL', 'Spring Security', 'JWT', 'Flyway'],
  },
]

export type Team = { name: string, link?: string, points: string[] }

export const job = {
  company: 'novomind',
  companyUrl: 'https://www.novomind.com/en/',
  role: 'Full Stack Engineer',
  period: 'Jul 2022 – present',
  place: 'Alexandria office · German software company',
  teams: [
    {
      name: 'AI Platform',
      link: 'https://www.novomind.com/en/ai-data/ai-platform/',
      points: [
        'Built and run the Spring WebFlux API gateway, the single entry point for all traffic to an agentic AI platform used by enterprise clients.',
        'Built a RabbitMQ-based accounting service shared by every novomind product, and Redis caching in front of slow Azure calls.',
        'Built Apache Superset dashboards on custom PostgreSQL views for live operational numbers.',
      ],
    },
    {
      name: 'AI Hub',
      points: [
        'Cut release time by 75%, from 5–6 hours to 1–2, by parallelising and caching the GitLab CI/CD pipeline.',
        'Integrated OpenAI, Gemini, DeepL and Neuroflash; built Nuxt.js features and tuned the Spring Boot services behind them.',
      ],
    },
    {
      name: 'iMarket',
      link: 'https://www.novomind.com/en/digital-commerce/imarket/',
      points: [
        'Connected the platform to nine marketplaces, including Amazon, eBay, Otto, Kaufland, Allegro and Bol.com: products, orders and status changes.',
        'Built the Angular 16–19 frontend with Jest tests and cut build time by 25%. Mentored junior developers and ran code reviews.',
      ],
    },
    {
      name: 'iAgent',
      link: 'https://www.novomind.com/en/products/novomind-iagent/',
      points: [
        'Maintained the core product (Spring Boot, JSF, JSP, Vue.js) and built a multi-threaded service linking it to a Dockerised similarity search engine.',
      ],
    },
  ] as Team[],
}

export const skills: { group: string, items: string }[] = [
  { group: 'Backend', items: 'Java, Spring Boot, Spring WebFlux, Spring Security, JPA / Hibernate, Flyway, RabbitMQ, Redis' },
  { group: 'Frontend', items: 'Angular 16–19, Nuxt.js, Vue.js, TypeScript' },
  { group: 'Data', items: 'PostgreSQL, Elasticsearch, Apache Superset' },
  { group: 'Delivery', items: 'Docker, GitLab CI/CD, GitHub Actions, AWS EC2, Render, Linux VPS, NGINX' },
  { group: 'Integrations', items: 'Stripe, Wise, Daily.co, OpenAI, Gemini, DeepL, marketplace APIs' },
  { group: 'Testing', items: 'JUnit, Mockito, JaCoCo, Jest, Playwright' },
]

export const approach = [
  'I use Claude every day, with rules. Each project starts with a CLAUDE.md that fixes the code structure, and the agent has to run the build and tests before I see a change.',
  'I review every diff myself against a short checklist aimed at workarounds and shortcuts. Backends get unit tests plus end-to-end scenarios; on SkillSouq a 90% coverage gate blocked any pull request below the bar.',
]

export const education = {
  degree: 'BSc Computer and Communication Engineering',
  school: 'Faculty of Engineering, Alexandria University',
  period: '2016 – 2021',
}

export const outside = {
  text: [
    'Before software I was a competitive swimmer and raced for the Egyptian national team. Years of early-morning training taught me most of what I know about consistency.',
    'Piranha, the factory in the first project above, is my family\'s swimwear business.',
  ],
  photos: [
    { src: 'moataz-swimming-3.jpg', alt: 'Moataz swimming butterfly in a race lane' },
    { src: 'moataz-swimming-2.jpg', alt: 'Moataz on the podium holding two trophies' },
  ],
}
