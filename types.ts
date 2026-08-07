
export interface Experience {
  role: string;
  company: string;
  location: string;
  period: string;
  description: string[];
}

export interface Domain {
  name: string;
  tagline: string;
  period: string;
  companies: string;
  description: string[];
}

export interface SkillCategory {
  title: string;
  items: string[];
}

export interface Review {
  name: string;
  role: string;
  content: string;
  platform: string;
  rating: number;
}

export interface ProcessPhase {
  phase: string;
  hours: string;
  tasks: string[];
}

export interface Project {
  /** Keeps the case study out of every listing. Direct /project/:id still resolves. */
  hidden?: boolean;
  /** URL slug — the detail page lives at /project/:id */
  id: string;
  /** Display index shown on the grid card */
  number: string;
  title: string;
  category: string;
  /** Short blurb for the grid card */
  description: string;
  image: string;
  date: string;
  location: string;
  tags: string[];
  overview: string;
  designProcess: ProcessPhase[];
  concepts: string[];
  challenge: string;
  impact: string;
  gallery: string[];
  responsive: string[];
  techStack: string[];
  liveUrl: string;
}
