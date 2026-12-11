export type ProjectCategory = "research" | "industry";

export type ProjectLink = {
  label: string;
  href: string;
};

export type Project = {
  id: string;
  title: string;
  role: string;
  url: string | null;
  links: ProjectLink[];
  stack: string[];
  category: ProjectCategory;
  featured: boolean;
  summary: string;
  highlights: string[];
  logo?: string;
};

export type ResearchInterest = {
  id: string;
  title: string;
  question: string;
  methods: string[];
};

export type EducationItem = {
  degree: string;
  institution: string;
  location: string;
  period: string;
  note: string;
};

export type ExperienceItem = {
  company: string;
  role: string;
  location: string;
  period: string;
  bullets: string[];
};

export type NewsItem = {
  date: string;
  kind: "milestone" | "project";
  text: string;
};

export type NavLink = {
  href: string;
  label: string;
};

export type SkillGroups = {
  ai: string[];
  programming: string[];
  backend: string[];
};
