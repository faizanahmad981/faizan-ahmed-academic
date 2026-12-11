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
  cvPath: "/Faizan_Academic_CV_Fall_2027.pdf",
  links: {
    email: "mailto:khawajfaizan258@gmail.com",
    github: "https://github.com/faizanahmad981",
    linkedin: "https://www.linkedin.com/in/faizan-ahmed258/",
    portfolio: "https://github.com/faizanahmad981",
    docshape: "https://docshape.org",
    theramilo: "https://theramilo.com",
    bigwash: "https://fans.bigwash.com/",
  },
} as const;

export const bio = {
  short: [
    "Faizan Ahmed holds a BS in Software Engineering from COMSATS University Islamabad, Abbottabad Campus, with experience developing AI-enabled applications, LLM-driven automation, and healthcare software systems. Independent product development has motivated an interest in open research challenges in AI reliability and real-world deployment.",
    "He is seeking Master's and direct PhD opportunities to investigate these challenges through systematic experimentation, empirical evaluation, and practical research prototypes.",
  ],
  long: [
    "Faizan Ahmed holds a BS in Software Engineering from COMSATS University Islamabad, Abbottabad Campus (September 2020 to January 2025; medium of instruction: English). He currently works as an Associate Software Engineer at DevWhisp and previously contributed to AI & LLM automation at Databiqs.",
    "His independent and industry work spans healthcare SaaS (DocShape), vision-language medical image analysis (MediMind AI), physiotherapy workflows (TheraMilo), and AI-powered service systems (BigWash). These experiences have shaped research interests in agentic AI and reliable LLM systems, healthcare AI and medical informatics, intelligent software engineering, and human-centered AI.",
    "He is preparing graduate applications for 2027 entry, including Master's pathways and direct PhD tracks depending on the university. His aim is systematic experimentation, empirical evaluation, and practical research prototypes in AI reliability and real-world deployment.",
  ],
};

export const researchInterests = [
  {
    id: "agentic-ai",
    title: "Agentic AI and Reliable LLM Systems",
    question:
      "How can multi-agent orchestration, RAG, tool calling, and hallucination mitigation make LLM systems trustworthy in production?",
    icon: "bot",
  },
  {
    id: "healthcare-ai",
    title: "Healthcare AI and Medical Informatics",
    question:
      "How can vision-language models support structured clinical reporting and safer medical image analysis workflows?",
    icon: "heart",
  },
  {
    id: "intelligent-se",
    title: "Intelligent Software Engineering",
    question:
      "How can workflow orchestration, scalable APIs, and system reliability support AI-enabled services?",
    icon: "code",
  },
  {
    id: "human-ai",
    title: "Human-Centered AI",
    question:
      "How can AI-assisted decision-making remain trustworthy through careful human-AI collaboration design?",
    icon: "users",
  },
  {
    id: "multimodal",
    title: "Applied ML and Multimodal AI",
    question:
      "How should multimodal models be evaluated when deployed in real-world applications?",
    icon: "layers",
  },
] as const;

export const education = [
  {
    degree: "BS in Software Engineering",
    institution: "COMSATS University Islamabad, Abbottabad Campus",
    location: "Pakistan",
    period: "September 2020 to January 2025",
    note: "Medium of instruction: English (official certificate available)",
  },
] as const;

export const projects = [
  {
    id: "docshape",
    title: "DocShape",
    role: "Independent Creator & Developer",
    url: "https://docshape.org",
    links: [{ label: "Website", href: "https://docshape.org" }],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase"],
    category: "research" as const,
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
    links: [] as { label: string; href: string }[],
    stack: [
      "Python",
      "Streamlit",
      "Google Gemini Vision-Language API",
      "Structured prompting",
    ],
    category: "research" as const,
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
    links: [] as { label: string; href: string }[],
    stack: ["React Native", "Redux", "Firebase"],
    category: "research" as const,
    featured: false,
    summary:
      "Mobile application connecting freelancers and businesses with coworking spaces, with map-based discovery and push notifications.",
    highlights: [
      "Built end-to-end mobile workflows for discovery, matching, and notifications.",
    ],
  },
  {
    id: "theramilo",
    title: "TheraMilo",
    role: "Developer Contributor",
    url: "https://theramilo.com",
    links: [{ label: "Website", href: "https://theramilo.com" }],
    stack: ["React Native", "Node.js", "NestJS", "PostgreSQL"],
    category: "industry" as const,
    featured: false,
    summary:
      "Patient-practitioner workflows for physiotherapy session and treatment coordination.",
    highlights: [
      "Implemented responsive interfaces and reliable application state handling.",
    ],
  },
  {
    id: "bigwash",
    title: "BigWash: Pressure Washing Operations Platform",
    role: "Developer Contributor · Databiqs",
    url: "https://fans.bigwash.com/",
    links: [
      { label: "Platform", href: "https://fans.bigwash.com/" },
      { label: "Marketing site", href: "https://bigwash.com" },
    ],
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
    category: "industry" as const,
    featured: true,
    summary:
      "End-to-end operations platform for pressure-washing businesses: AI photo quotes, Stripe deposit/escrow, admin job assignment, and technician field workflows with Stripe Connect.",
    highlights: [
      "Built AI-powered photo-quoting workflows that turn job photos into structured service quotes.",
      "Shipped role-based portals (Client / Technician / Admin / Super Admin) across quote → pay → assign → complete → escrow.",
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
      { label: "Website & CRM", href: "https://sellermargins-website.vercel.app/" },
    ],
    stack: ["Next.js", "Tailwind CSS", "Redux", "Clerk", "Stripe", "API Integration"],
    category: "industry" as const,
    featured: true,
    summary:
      "Marketplace seller platform that connects Amazon, eBay, and related channels and surfaces real-time seller data through a responsive CRM.",
    highlights: [
      "Built a unified, responsive Next.js UI for sellers across marketplaces.",
      "Integrated authentication (Clerk) and subscription billing flows (Stripe).",
      "Focused on clear CRM surfaces for seller metrics, listings, and operational data.",
    ],
  },
] as const;

export const experience = [
  {
    company: "DevWhisp",
    role: "Associate Software Engineer",
    location: "Mansehra, Pakistan",
    period: "August 2026 to Present",
    bullets: [
      "Develop and maintain web and cross-platform mobile applications using React.js, Next.js, React Native, and JavaScript.",
      "Build modular interfaces, manage application state and form validation, and integrate REST APIs.",
      "Perform debugging, testing, and performance optimization across product and client deliverables.",
    ],
  },
  {
    company: "Databiqs",
    role: "Software Engineer, AI & LLM Automation",
    location: "Lahore, Pakistan",
    period: "February 2026 to August 2026",
    bullets: [
      "Built LLM-driven automation workflows using n8n and Zapier, integrating third-party REST APIs and communication services.",
      "Developed web applications using Next.js, TypeScript, Tailwind CSS, Supabase, and Three.js, including BigWash AI photo-quoting workflows.",
      "Conducted QA testing, debugging, and iterative feature delivery in an Agile team.",
    ],
  },
] as const;

export const skills = {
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
} as const;

export const news = [
  {
    date: "2027",
    kind: "milestone" as const,
    text: "Preparing Master's / direct PhD applications for 2027 entry, focused on reliable AI systems and healthcare AI.",
  },
  {
    date: "Aug 2026",
    kind: "milestone" as const,
    text: "Joined DevWhisp as Associate Software Engineer.",
  },
  {
    date: "2026",
    kind: "project" as const,
    text: "Contributed to BigWash (fans.bigwash.com): AI photo quoting and pressure-washing operations platform at Databiqs.",
  },
  {
    date: "2026",
    kind: "project" as const,
    text: "Continuing independent development of DocShape (docshape.org), a healthcare SaaS for structured clinical documentation.",
  },
  {
    date: "Feb 2026",
    kind: "milestone" as const,
    text: "Joined Databiqs as Software Engineer (AI & LLM Automation).",
  },
  {
    date: "Jan 2025",
    kind: "milestone" as const,
    text: "Completed BS in Software Engineering at COMSATS University Islamabad, Abbottabad Campus.",
  },
] as const;

export const activities = [
  "VisioSpark, COMSATS University Islamabad, Wah Campus: participant in a two-member team.",
] as const;

export const languages = [
  "English (medium of instruction)",
  "Urdu (native)",
  "Hindko",
] as const;

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/research", label: "Research" },
  { href: "/projects", label: "Projects" },
  { href: "/experience", label: "Experience" },
  { href: "/cv", label: "CV" },
] as const;
