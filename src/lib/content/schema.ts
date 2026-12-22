import { z } from "zod";
import { accents, backgrounds } from "@/lib/theme";
import type * as T from "./types";

/* Runtime mirrors of ./types. Used to validate admin writes and database reads. */

const str = z.string().trim();
const opt = str.transform((v) => (v ? v : undefined)).optional();
const url = z
  .union([z.literal(""), z.url(), z.string().startsWith("/")])
  .transform((v) => (v ? v : undefined))
  .optional();
const strs = z.array(str.min(1)).default([]);

export const media = z.object({
  src: str.min(1),
  alt: str.default(""),
  width: z.coerce.number().int().positive().optional(),
  height: z.coerce.number().int().positive().optional(),
});

export const profile = z.object({
  firstName: str.min(1),
  lastName: str.min(1),
  headline: str.min(1),
  roles: strs,
  lead: str.min(1),
  statement: str.min(1),
  bio: strs,
  location: str,
  timezone: str,
  available: z.boolean(),
  availability: str,
  email: z.union([z.literal(""), z.email()]),
  phone: str.optional(),
  whatsapp: str.optional(),
  calUrl: url,
  resumeUrl: url,
  portrait: media,
  socials: z.object({
    github: url,
    linkedin: url,
    youtube: url,
    x: url,
    instagram: url,
    fiverr: url,
    upwork: url,
  }),
});

export const stat = z.object({ value: z.coerce.number(), suffix: opt, label: str.min(1) });

export const settings = z.object({
  accent: z.enum(accents),
  background: z.enum(backgrounds),
  splashEnabled: z.boolean(),
  typewriterEnabled: z.boolean(),
  band: strs,
  stats: z.array(stat).default([]),
  seo: z.object({ title: str.min(1), description: str.min(1), keywords: strs }),
});

const id = str.min(1).regex(/^[a-z0-9-]+$/, "lowercase letters, numbers and dashes");

export const venture = z.object({
  id,
  name: str.min(1),
  kind: z.enum(["company", "startup"]),
  role: str,
  since: str,
  status: str,
  tagline: str,
  description: str,
  highlights: strs,
  cofounders: z.array(z.object({ name: str.min(1), role: str, url })).default([]),
  url,
  logo: media.optional(),
});

export const project = z.object({
  slug: id,
  title: str.min(1),
  subtitle: opt,
  category: z.enum(["ai", "fullstack", "research"]),
  industry: str,
  year: str,
  summary: str.min(1),
  description: str,
  role: str,
  tech: strs,
  outcomes: z.array(z.object({ title: str.min(1), body: str })).default([]),
  features: strs,
  liveUrl: url,
  githubUrl: url,
  cover: media.optional(),
  gallery: z.array(media).default([]),
  featured: z.boolean().default(false),
});

export const experience = z.object({ id, role: str.min(1), org: str.min(1), period: str, description: str, tags: strs, url });

export const education = z.object({
  id,
  degree: str.min(1),
  school: str.min(1),
  period: str,
  detail: str,
  stats: z.array(z.object({ label: str.min(1), value: str })).default([]),
});

export const certification = z.object({
  id,
  title: str.min(1),
  issuer: str,
  date: str,
  detail: str,
  skills: strs,
  category: z.enum(["technical", "leadership", "participation"]),
  credentialUrl: url,
  image: media.optional(),
});

export const achievement = z.object({
  id,
  title: str.min(1),
  event: str.min(1),
  placement: str,
  date: str,
  description: str,
  project: opt,
  tags: strs,
  images: z.array(media).default([]),
  url,
});

export const testimonial = z.object({
  id,
  quote: str.min(1),
  name: str.min(1),
  role: str,
  company: str,
  avatar: media.optional(),
  url,
});

export const radarAxis = z.object({ id, label: str.min(1), value: z.coerce.number().min(0).max(100) });

export const skillGroup = z.object({
  id,
  label: str.min(1),
  skills: z.array(z.object({ name: str.min(1), level: z.coerce.number().min(0).max(100), axis: str })).default([]),
});

export const service = z.object({ id, name: str.min(1), outcome: str, deliverables: strs, timeline: str, stack: strs });

export const processStep = z.object({ id, title: str.min(1), when: str, body: str });

// Compile-time guard: schemas and hand-written types must stay in sync.
type Assert<A, B> = [A] extends [B] ? ([B] extends [A] ? true : never) : never;
export const _typecheck: [
  Assert<z.output<typeof venture>, T.Venture>,
  Assert<z.output<typeof project>, T.Project>,
  Assert<z.output<typeof experience>, T.Experience>,
  Assert<z.output<typeof certification>, T.Certification>,
  Assert<z.output<typeof achievement>, T.Achievement>,
  Assert<z.output<typeof testimonial>, T.Testimonial>,
  Assert<z.output<typeof processStep>, T.ProcessStep>,
  Assert<z.output<typeof service>, T.Service>,
] = [true, true, true, true, true, true, true, true];
