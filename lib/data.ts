import type {
  EducationItem,
  ExperienceItem,
  NavLink,
  NewsItem,
  Project,
  ResearchInterest,
  SkillGroups,
} from "@/lib/types";

export const profile = {
  name: "Faizan Ahmed",
  shortName: "Faizan Ahmed",
  title: "Software Engineer",
  subtitle: "Prospective Master's / PhD Applicant",
  location: "Mansehra, Pakistan",
  phone: "+92 337 9241973",
  email: "khawajfaizan258@gmail.com",
  tagline:
    "Reliable AI systems, healthcare informatics, and intelligent software for real-world deployment.",
  photo: "/profile.jpg",
  cvPath: "/Faizan_Ahmed_Academic_CV_Fall_2027.pdf",
  // Private share link for professors only — not shown in site UI
  transcriptPath: "/cv/BS-Software-Eng-Transcript.pdf",
  links: {
    email: "mailto:khawajfaizan258@gmail.com",
    github: "https://github.com/faizanahmad981",
    linkedin: "https://www.linkedin.com/in/faizan-ahmed258/",
    docshape: "https://docshape.org",
    bigwash: "https://fans.bigwash.com/",
  },
} as const;

export const bio = {
  short: [
    "Faizan Ahmed holds a BS in Software Engineering from COMSATS University Islamabad, Abbottabad Campus, with experience developing AI-enabled applications, LLM-driven automation, and healthcare software systems. Independent product development has motivated an interest in open research challenges in AI reliability and real-world deployment.",
    "He is seeking Master's and direct PhD opportunities to investigate these challenges through systematic experimentation, empirical evaluation, and practical research prototypes.",
  ],
  long: [
    "Faizan Ahmed holds a BS in Software Engineering from COMSATS University Islamabad, Abbottabad Campus (September 2020 to January 2025; medium of instruction: English). He currently works as an Associate Software Engineer at DevWhisp on product development and project-based client delivery, and previously contributed to AI and LLM automation at Databiqs (July 2025 to August 2026).",
    "His independent and industry work spans healthcare SaaS (DocShape), vision-language medical image analysis (MediMind AI), and AI-powered service systems (BigWash). These experiences have shaped research interests in agentic AI and reliable LLM systems, healthcare AI and medical informatics, intelligent software engineering, and human-centered AI.",
    "He is preparing graduate applications for 2027 entry, including Master's pathways and direct PhD tracks depending on the university. His aim is systematic experimentation, empirical evaluation, and practical research prototypes in AI reliability and real-world deployment.",
  ],
} as const;

export const researchInterests: ResearchInterest[] = [
  {
    id: "agentic-ai",
    title: "Agentic AI and Reliable LLM Systems",
    question:
      "How can multi-agent orchestration, RAG, tool calling, and hallucination mitigation make LLM systems trustworthy in production?",
    methods: [
      "Empirical evaluation of LLM systems",
      "Hallucination & failure-mode analysis",
      "RAG / retrieval quality assessment",
      "Experimental design & ablation studies",
    ],
  },
  {
    id: "healthcare-ai",
    title: "Healthcare AI and Medical Informatics",
    question:
      "How can vision-language models support structured clinical reporting and safer medical image analysis workflows?",
    methods: [
      "Clinical workflow & safety constraints",
      "Human evaluation protocols",
      "Hallucination & failure-mode analysis",
    ],
  },
  {
    id: "intelligent-se",
    title: "Intelligent Software Engineering",
    question:
      "How can workflow orchestration, scalable APIs, and system reliability support AI-enabled services?",
    methods: [
      "Reproducible research prototypes",
      "Experimental design & ablation studies",
    ],
  },
  {
    id: "human-ai",
    title: "Human-Centered AI",
    question:
      "How can AI-assisted decision-making remain trustworthy through careful human-AI collaboration design?",
    methods: [
      "Human evaluation protocols",
      "Literature synthesis for open problems",
    ],
  },
  {
    id: "multimodal",
    title: "Applied ML and Multimodal AI",
    question:
      "How should multimodal models be evaluated when deployed in real-world applications?",
    methods: [
      "Empirical evaluation of LLM systems",
      "Experimental design & ablation studies",
      "Reproducible research prototypes",
    ],
  },
];

export const education: EducationItem[] = [
  {
    degree: "BS in Software Engineering",
    institution: "COMSATS University Islamabad, Abbottabad Campus",
    location: "Pakistan",
    period: "September 2020 to January 2025",
    note: "Medium of instruction: English (official certificate available)",
  },
];

export const projects: Project[] = [
  {
    id: "docshape",
    title: "DocShape",
    role: "Independent Creator & Developer",
    url: "https://docshape.org",
    links: [{ label: "Website", href: "https://docshape.org" }],
    logo: "/projects/docshape-card.png",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase"],
    category: "research",
    featured: true,
    summary:
      "Healthcare SaaS platform for clinical workflow management and structured medical documentation: patient records, prescriptions, laboratory records, and surgical documentation.",
    highlights: [
      "Independently designed and developed end-to-end clinical documentation workflows.",
      "Structured relational data flows and role-based interfaces for multi-user clinical operations.",
      "Provides a practical foundation for exploring intelligent clinical workflows and AI-assisted documentation.",
    ],
  },
  {
    id: "medimind",
    title: "MediMind AI",
    role: "Medical Image Analysis",
    url: null,
    links: [],
    stack: [
      "Python",
      "Streamlit",
      "Google Gemini Vision-Language API",
      "Structured prompting",
    ],
    category: "research",
    featured: true,
    summary:
      "Vision-language prototype for medical image analysis that generates structured anomaly observations, follow-up test suggestions, and care notes.",
    highlights: [
      "Applied structured prompting, safety guardrails, and clinical disclaimers for assistive review (not autonomous diagnosis).",
      "Research directions include model reliability, hallucination mitigation, and evaluation of AI-generated medical observations.",
    ],
  },
  {
    id: "jointoffice",
    title: "JointOffice Detector",
    role: "Undergraduate Final Year Project",
    url: null,
    links: [],
    stack: ["React Native", "Redux", "Firebase"],
    category: "research",
    featured: false,
    summary:
      "Mobile application connecting freelancers and businesses with coworking spaces, with map-based discovery and push notifications.",
    highlights: [
      "Built end-to-end mobile workflows for discovery, matching, and notifications.",
    ],
  },
  {
    id: "bigwash",
    title: "BigWash: Pressure Washing Operations Platform",
    role: "Developer Contributor, Databiqs",
    url: "https://fans.bigwash.com/",
    links: [
      { label: "Platform", href: "https://fans.bigwash.com/" },
      { label: "Marketing site", href: "https://bigwash.com" },
    ],
    logo: "/projects/bigwash-card.png",
    stack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Supabase",
      "Stripe",
      "Anthropic",
      "Cloudinary",
      "Google Calendar",
    ],
    category: "industry",
    featured: true,
    summary:
      "End-to-end operations platform for pressure-washing businesses: AI photo quotes, Stripe deposit/escrow, admin job assignment, and technician field workflows with Stripe Connect.",
    highlights: [
      "Built AI-powered photo-quoting workflows that turn job photos into structured service quotes.",
      "Shipped role-based portals (Client / Technician / Admin / Super Admin) across quote, pay, assign, complete, and escrow.",
      "Integrated Stripe deposits, 48-hour escrow, GPS check-in, Connect payouts, and contractor compliance flows.",
      "Practical case study in deploying multimodal AI inside a real-world service operations system.",
    ],
  },
  {
    id: "seller-margin",
    title: "Seller Margin: Website & CRM",
    role: "Developer Contributor",
    url: "https://sellermargins-website.vercel.app/",
    links: [
      {
        label: "Website & CRM",
        href: "https://sellermargins-website.vercel.app/",
      },
    ],
    logo: "/projects/seller-margin-card.png",
    stack: [
      "Next.js",
      "Tailwind CSS",
      "Redux",
      "Clerk",
      "Stripe",
      "API Integration",
    ],
    category: "industry",
    featured: true,
    summary:
      "Marketplace seller platform that connects Amazon, eBay, and related channels and surfaces real-time seller data through a responsive CRM.",
    highlights: [
      "Built a unified, responsive Next.js UI for sellers across marketplaces.",
      "Integrated authentication (Clerk) and subscription billing flows (Stripe).",
      "Focused on clear CRM surfaces for seller metrics, listings, and operational data.",
    ],
  },
  {
    id: "efamily",
    title: "EFAMILY",
    role: "Mobile Developer",
    url: null,
    links: [],
    stack: ["React Native", "Firebase", "Redux"],
    category: "industry",
    featured: false,
    summary:
      "Cross-platform family management app with Admin and Member roles for shared household coordination.",
    highlights: [
      "Built role-based Admin and Member experiences for household task assignment and control.",
      "Implemented shared workflows with Firebase-backed data and Redux state management.",
      "Delivered a practical mobile product surface for family organization and collaboration.",
    ],
  },
  {
    id: "safinaz-salon",
    title: "Safina'z Salon Website",
    role: "Website Developer",
    url: "http://safinazsalon.com/",
    links: [{ label: "Visit website", href: "http://safinazsalon.com/" }],
    logo: "/projects/safinaz-salon-card-clean.png",
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    category: "industry",
    featured: false,
    summary:
      "Business website for Safina'z Salon in Mansehra: services, bridal packages, course offering, and booking-oriented contact flows.",
    highlights: [
      "Designed and built a calm, conversion-focused salon website for makeup, hair, skin, and bridal services.",
      "Structured service menus, packages, and clear WhatsApp / phone contact paths for appointments.",
      "Delivered a local business web presence oriented around booking and brand storytelling.",
    ],
  },
  {
    id: "databiqs-website",
    title: "Databiqs Website Refresh",
    role: "Website Upgrade",
    url: "https://www.databiqs.com/",
    links: [{ label: "Visit website", href: "https://www.databiqs.com/" }],
    logo: "/projects/databiqs-card.png",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Three.js"],
    category: "industry",
    featured: false,
    summary:
      "Independently upgraded the Databiqs company website with a new theme and modern product presentation for AI and full-stack services.",
    highlights: [
      "Rebuilt the visual theme and page structure for a cleaner, more professional company site.",
      "Improved service storytelling for AI automation, web apps, and client outcomes.",
      "Aligned the marketing site with Databiqs' AI and full-stack delivery positioning.",
    ],
  },
];

export const experience: ExperienceItem[] = [
  {
    company: "DevWhisp",
    role: "Associate Software Engineer",
    location: "Mansehra, Khyber Pakhtunkhwa, Pakistan",
    period: "September 2026 to Present · Contract",
    bullets: [
      "Working on both product development and project-based client delivery at DevWhisp.",
      "Contribute to internal product features and client project deliverables across web and mobile applications.",
      "Build and maintain applications using React.js, Next.js, React Native, and JavaScript.",
      "Implement modular UI, state management, form validation, and REST API integrations.",
      "Debug, test, and optimize performance for product releases and project milestones.",
    ],
  },
  {
    company: "Databiqs",
    role: "Software Engineer (AI & LLM Automation)",
    location: "Lahore District, Punjab, Pakistan",
    period: "July 2025 to August 2026 · Full-time",
    bullets: [
      "Built AI automation workflows and production web applications at Databiqs.",
      "Designed LLM-driven automation using n8n and Zapier, integrating Mailchimp and third-party APIs.",
      "Developed web applications using Next.js, TypeScript, Tailwind CSS, Supabase, and Three.js, including BigWash AI photo-quoting workflows.",
      "Conducted QA testing, debugging, and iterative feature delivery in an Agile team.",
    ],
  },
  {
    company: "Remote Project Base",
    role: "Frontend Developer (Freelance)",
    location: "Remote",
    period: "December 2024 to June 2025 · Full-time",
    bullets: [
      "Worked on multiple real-world client projects using React.js and Next.js.",
      "Built responsive interfaces with Tailwind CSS and delivered production-ready frontend features.",
      "Collaborated remotely with clients on dashboards, marketing sites, and application UI work.",
    ],
  },
];

export const skills: SkillGroups = {
  ai: [
    "Vision-language model integration",
    "Structured prompting",
    "AI safety guardrails",
    "LLM workflows",
    "Gemini / OpenAI APIs",
    "n8n",
    "Zapier",
    "Software testing & debugging",
  ],
  programming: [
    "Python",
    "JavaScript",
    "TypeScript",
    "React",
    "Next.js",
    "React Native",
    "Tailwind CSS",
    "Redux",
    "TanStack Query",
  ],
  backend: [
    "Node.js",
    "NestJS",
    "PostgreSQL",
    "Supabase",
    "Firebase",
    "REST APIs",
    "Git",
  ],
};

export const news: NewsItem[] = [
  {
    date: "2027",
    kind: "milestone",
    text: "Preparing Master's / direct PhD applications for 2027 entry, focused on reliable AI systems and healthcare AI.",
  },
  {
    date: "Sep 2026",
    kind: "milestone",
    text: "Joined DevWhisp as Associate Software Engineer, working on product development and project-based client delivery.",
  },
  {
    date: "Aug 2026",
    kind: "milestone",
    text: "Completed tenure at Databiqs as Software Engineer (AI & LLM Automation).",
  },
  {
    date: "2026",
    kind: "project",
    text: "Contributed to BigWash (fans.bigwash.com): AI photo quoting and pressure-washing operations platform at Databiqs.",
  },
  {
    date: "2026",
    kind: "project",
    text: "Continuing independent development of DocShape (docshape.org), a healthcare SaaS for structured clinical documentation.",
  },
  {
    date: "Jul 2025",
    kind: "milestone",
    text: "Joined Databiqs as Software Engineer (AI & LLM Automation).",
  },
  {
    date: "Jan 2025",
    kind: "milestone",
    text: "Completed BS in Software Engineering at COMSATS University Islamabad, Abbottabad Campus.",
  },
  {
    date: "Dec 2024",
    kind: "milestone",
    text: "Began freelance frontend development (React.js / Next.js client projects; through Jun 2025).",
  },
];

export const activities = [
  "VisioSpark, COMSATS University Islamabad, Wah Campus: participant in a two-member team.",
] as const;

export const languages = [
  "English (medium of instruction)",
  "Urdu (native)",
  "Hindko",
] as const;

export const navLinks: NavLink[] = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/research", label: "Research" },
  { href: "/projects", label: "Projects" },
  { href: "/experience", label: "Experience" },
  { href: "/cv", label: "CV" },
];

export const skillSections = [
  { title: "AI prototyping & automation", items: skills.ai },
  { title: "Programming & web/mobile", items: skills.programming },
  { title: "Backend & tools", items: skills.backend },
] as const;

export function getFeaturedProjects(): Project[] {
  return projects.filter((project) => project.featured);
}

export function getProjectsByCategory(category: Project["category"]): Project[] {
  return projects.filter((project) => project.category === category);
}
