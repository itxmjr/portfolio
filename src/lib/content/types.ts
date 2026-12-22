import type { Accent, Background } from "@/lib/theme";

/* Content model. Mirrors the Supabase schema (supabase/migrations) one-to-one,
   so the seed, the database and the admin forms all share these shapes. */

export interface Media {
  src: string;
  alt: string;
  width?: number;
  height?: number;
}

export interface Socials {
  github?: string;
  linkedin?: string;
  youtube?: string;
  x?: string;
  instagram?: string;
  fiverr?: string;
  upwork?: string;
}

export interface Profile {
  firstName: string;
  lastName: string;
  headline: string; // "AI Full-Stack Engineer · Co-founder & CEO, InferaCode"
  roles: string[]; // typewriter cycle
  lead: string; // hero paragraph
  statement: string; // about statement (words reveal)
  bio: string[];
  location: string;
  timezone: string;
  available: boolean;
  availability: string;
  email: string;
  phone?: string;
  whatsapp?: string; // digits only, international format
  calUrl?: string;
  resumeUrl?: string;
  portrait: Media;
  socials: Socials;
}

export interface Stat {
  value: number;
  suffix?: string;
  label: string;
}

export interface Settings {
  accent: Accent;
  background: Background;
  splashEnabled: boolean;
  typewriterEnabled: boolean;
  band: string[];
  stats: Stat[];
  seo: { title: string; description: string; keywords: string[] };
}

export interface Cofounder {
  name: string;
  role: string;
  url?: string;
}

export interface Venture {
  id: string;
  name: string;
  kind: "company" | "startup";
  role: string;
  since: string;
  status: string;
  tagline: string;
  description: string;
  highlights: string[];
  /** Other founders besides you; shown on the card and as founders in JSON-LD. */
  cofounders: Cofounder[];
  url?: string;
  logo?: Media;
}

export type ProjectCategory = "ai" | "fullstack" | "research";

export interface Outcome {
  title: string;
  body: string;
}

export interface Project {
  slug: string;
  title: string;
  /** Short line under the name, e.g. what a repo-named project is. */
  subtitle?: string;
  category: ProjectCategory;
  industry: string;
  year: string;
  summary: string;
  description: string;
  role: string;
  tech: string[];
  outcomes: Outcome[];
  features: string[]; // "Label: body"
  liveUrl?: string;
  githubUrl?: string;
  cover?: Media;
  gallery: Media[];
  featured: boolean;
}

export interface Experience {
  id: string;
  role: string;
  org: string;
  period: string;
  description: string;
  tags: string[];
  /** Public site of the organisation or the work, shown as a link on the name. */
  url?: string;
}

export interface Education {
  id: string;
  degree: string;
  school: string;
  period: string;
  detail: string;
  stats: { label: string; value: string }[];
}

export type CertificationCategory = "technical" | "leadership" | "participation";

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  detail: string;
  skills: string[];
  category: CertificationCategory;
  credentialUrl?: string;
  image?: Media;
}

export interface Achievement {
  id: string;
  title: string;
  event: string;
  placement: string;
  date: string;
  description: string;
  project?: string;
  tags: string[];
  images: Media[];
  url?: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  company: string;
  avatar?: Media;
  url?: string;
}

export interface RadarAxis {
  id: string;
  label: string;
  value: number; // 0-100
}

export interface Skill {
  name: string;
  level: number; // 0-100
  axis: string; // RadarAxis.id
}

export interface SkillGroup {
  id: string;
  label: string;
  skills: Skill[];
}

export interface Service {
  id: string;
  name: string;
  outcome: string;
  deliverables: string[];
  timeline: string;
  stack: string[];
}

export interface ProcessStep {
  id: string;
  title: string;
  when: string;
  body: string;
}

export interface Content {
  profile: Profile;
  settings: Settings;
  ventures: Venture[];
  projects: Project[];
  experience: Experience[];
  education: Education[];
  certifications: Certification[];
  achievements: Achievement[];
  testimonials: Testimonial[];
  radar: RadarAxis[];
  skills: SkillGroup[];
  services: Service[];
  process: ProcessStep[];
}

/* Static UI copy (section headings, labels). Not admin-editable. */
export interface Headline {
  serif: string;
  sans: string;
}

export interface SectionMeta {
  index: string;
  label: string;
  headline: Headline;
}
