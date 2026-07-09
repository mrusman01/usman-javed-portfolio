// Central content file for the portfolio site.
// Edit this file to update copy, projects, experience, and contact info everywhere on the site.

export const profile = {
  name: "Usman Javed",
  role: "Full-Stack / MERN Stack Developer",
  location: "Lahore, Pakistan",
  email: "mianusmanjaved49@gmail.com",
  phone: "+92-307-1745713",
  github: "https://github.com/mrusman01",
  githubHandle: "github.com/mrusman01",
  availability: "Available for new projects",
}

export const nav = [
  { label: "Work", href: "#work" },
  { label: "Process", href: "#process" },
  { label: "Resume", href: "#resume" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
]

export const hero = {
  eyebrow: profile.availability,
  headline: "Full-stack development that turns your idea into a live product clients actually use.",
  subtext:
    "I'm Usman, a full-stack developer with 3+ years shipping production web and mobile apps for fintech, healthcare, and blockchain companies. I handle the architecture, the code, and the deployment — end to end.",
  primaryCta: { label: "Let's talk about your project", href: "#contact" },
  secondaryCta: { label: "See my work", href: "#work" },
}

export type CaseStudy = {
  slug: string
  title: string
  tagline: string
  problem: string
  solution: string
  outcome: string
  tech: string[]
  liveUrl?: string
  githubUrl?: string
  proprietary?: boolean
}

export const projects: CaseStudy[] = [
  {
    slug: "fetchfocs",
    title: "FetchFocs",
    tagline: "Revenue automation platform for enterprise clients",
    problem:
      "Enterprise clients had no reliable way to see workflow bottlenecks in real time, which meant missed opportunities to optimize revenue.",
    solution:
      "Architected scalable backend services and real-time frontend dashboards from the ground up, including data pipelines that power intelligent workflow automation.",
    outcome:
      "Shipped a production platform now used by enterprise clients daily to drive revenue-optimization decisions off live data.",
    tech: ["React.js", "Node.js", "Express.js", "PostgreSQL", "TypeScript"],
    liveUrl: "https://fetchfoch.com",
  },
  {
    slug: "eep",
    title: "EEP — Mood Prediction App",
    tagline: "Backend for a high-traffic mood-prediction mobile app",
    problem:
      "The product needed a backend that could serve mood-prediction features reliably while the user base was growing fast.",
    solution:
      "Built and maintained the full backend API and reworked the system architecture to handle rapid growth without sacrificing reliability.",
    outcome: "Maintained high performance under heavy traffic while user numbers scaled quickly.",
    tech: ["React Native", "Node.js", "Express.js", "MongoDB"],
    proprietary: true,
  },
  {
    slug: "shy",
    title: "Shy — AI Intelligence Platform",
    tagline: "Document intelligence powered by AI models",
    problem:
      "The client needed document intelligence and mood-analysis workflows that could plug into AI models without compromising data quality.",
    solution:
      "Built backend services and data-processing pipelines that integrate directly with AI-enabled models for analysis and personalization.",
    outcome: "Improved data quality and response personalization across the platform.",
    tech: ["Node.js", "Express.js", "MongoDB", "AI Integration"],
    proprietary: true,
  },
  {
    slug: "ggc",
    title: "GGC Web App",
    tagline: "Blockchain earn-and-referral platform",
    problem: "The client wanted a decentralized earn-and-referral product with on-chain mining and reward payouts.",
    solution:
      "Built the platform end to end, including a smart contract interaction layer and an on-chain referral reward distribution system.",
    outcome: "Launched a live, decentralized earn-and-referral platform with working on-chain rewards.",
    tech: ["React.js", "Node.js", "Web3.js", "Blockchain"],
    proprietary: true,
  },
  {
    slug: "biokript",
    title: "Biokript",
    tagline: "Solana token swap app",
    problem: "Users needed a fast, trustworthy way to swap tokens on Solana directly from their wallet.",
    solution:
      "Built a decentralized token swap app with real-time price feeds and integrated Solana wallet adapters and on-chain swap protocols.",
    outcome: "Delivered a live product with a seamless, real-time on-chain trading experience.",
    tech: ["React.js", "Solana", "Web3.js", "Node.js"],
    proprietary: true,
  },
]

export const process = [
  {
    step: "01",
    title: "Discover",
    description: "We talk through the problem, the users, and what success looks like before any code gets written.",
  },
  {
    step: "02",
    title: "Plan & Architect",
    description: "I map out the data model, API, and system architecture so the product can scale without rework.",
  },
  {
    step: "03",
    title: "Build & Test",
    description: "I ship in small, reviewable increments, with tests and code reviews baked into the process.",
  },
  {
    step: "04",
    title: "Launch & Support",
    description: "I handle deployment and CI/CD, then stay on to fix issues and ship the next round of features.",
  },
]

export const about = {
  bio: [
    "I'm a full-stack developer based in Lahore, Pakistan, with 3+ years of experience building production web and mobile applications for fintech, healthcare, blockchain, and e-commerce companies.",
    "I currently lead full-stack development at Paklogics, where I make architecture decisions, run code reviews, and mentor other engineers across international client projects. Before that, I worked across SaaS and blockchain teams — always with the same focus: understand what the business actually needs, then build the smallest, most reliable thing that gets there.",
  ],
}

export type Experience = {
  company: string
  role: string
  period: string
  location: string
  bullets: string[]
}

export const experience: Experience[] = [
  {
    company: "Paklogics",
    role: "Full Stack Developer / MERN Stack Developer",
    period: "Sep. 2024 – Present",
    location: "Lahore, Pakistan (On-site)",
    bullets: [
      "Led full-stack development across multiple client projects using React.js, Node.js, and TypeScript, delivering production-ready features on schedule.",
      "Owned end-to-end architectural and technical decision-making for fetchfoch.com, an EEP app backend, and a Shy app backend.",
      "Conducted regular code reviews and enforced clean code principles (DRY, KISS, Single Responsibility) across the team.",
      "Mentored junior and mid-level developers through hands-on guidance and structured feedback.",
      "Coordinated with DevOps on CI/CD pipelines, containerized deployments, and production releases.",
    ],
  },
  {
    company: "DGSOL",
    role: "Full Stack Developer",
    period: "2024 – Sep. 2024",
    location: "Pakistan (On-site)",
    bullets: [
      "Developed and maintained React.js frontends and Node.js backends for SaaS applications in a fast-paced, multi-project environment.",
      "Built reusable, accessible UI component libraries and applied frontend performance optimization techniques.",
      "Designed RESTful APIs and backend services supporting real-time data flows and third-party integrations.",
    ],
  },
  {
    company: "Bloctech Solution",
    role: "Full Stack Developer",
    period: "May 2022 – Dec. 2023",
    location: "Pakistan (On-site)",
    bullets: [
      "Built end-to-end web applications using JavaScript, React, and Node.js backend APIs for diverse client requirements.",
      "Implemented database-driven features and optimized queries to improve performance for growing user bases.",
      "Collaborated with designers and product teams to translate wireframes and requirements into working software.",
    ],
  },
]

export const education = {
  school: "Riphah International University",
  degree: "Bachelor of Science in Information Technology",
  period: "2023 – Present",
  location: "Lahore, Pakistan",
  coursework: ["Data Structures", "Algorithms", "Databases", "Web Technologies", "Software Engineering", "Computer Networks"],
}

export const skills = [
  {
    category: "Frontend",
    items: ["React.js", "Next.js", "TypeScript", "JavaScript (ES6+)", "Redux Toolkit", "Tailwind CSS", "Material UI"],
  },
  {
    category: "Backend",
    items: ["Node.js", "Express.js", "RESTful APIs", "Microservices", "FastAPI", "Flask", "JWT", "OAuth2"],
  },
  {
    category: "Databases",
    items: ["PostgreSQL", "MongoDB", "Prisma ORM", "Firestore", "Redis", "Data Modeling"],
  },
  {
    category: "Blockchain",
    items: ["Solana", "Web3.js", "Smart Contract Integration", "Wallet Adapters"],
  },
  {
    category: "Mobile",
    items: ["React Native (Expo & CLI)"],
  },
  {
    category: "Tools & DevOps",
    items: ["Git", "GitHub", "Docker", "CI/CD Pipelines", "Figma", "Postman"],
  },
]

// Replace these with real client quotes before launch.
export const testimonials = [
  {
    quote:
      "Usman took a vague product idea and turned it into a working platform in weeks, not months. He flagged architecture issues before they became expensive problems.",
    name: "Product Owner",
    role: "Fintech client, Paklogics engagement",
  },
  {
    quote:
      "What stood out was how little hand-holding he needed. We described the outcome we wanted and he owned the technical decisions end to end.",
    name: "Engineering Lead",
    role: "SaaS client, DGSOL engagement",
  },
  {
    quote:
      "Reliable, communicative, and fast. Our backend went from a bottleneck to something we don't have to think about anymore.",
    name: "Founder",
    role: "Early-stage startup client",
  },
]

export const contact = {
  heading: "Have a project in mind?",
  subtext:
    "Tell me what you're building and what's blocking you. I reply to every message within one business day.",
  email: profile.email,
  calendlyUrl: "", // add a Calendly/scheduling link here if you have one
}
