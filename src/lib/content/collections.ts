import type { z } from "zod";
import * as S from "./schema";
import type { Content } from "./types";

/* One registry drives the public reads, the seed export and the generic admin CRUD. */

export type FieldType =
  | "text"
  | "textarea"
  | "url"
  | "number"
  | "boolean"
  | "select"
  | "list" // string[] (one per line)
  | "media" // single image
  | "gallery" // image[]
  | "rows" // object[] with fixed columns
  | "accent"; // accent picker with live preview

export interface Field {
  name: string;
  label: string;
  type: FieldType;
  help?: string;
  required?: boolean;
  options?: readonly { value: string; label: string }[];
  columns?: readonly { name: string; label: string; type: "text" | "number" }[]; // for "rows"
  wide?: boolean;
}

export interface CollectionDef {
  key: CollectionKey;
  label: string;
  singular: string;
  idField: "id" | "slug";
  titleField: string;
  subtitleField?: string;
  schema: z.ZodType;
  fields: Field[];
}

export const collectionKeys = [
  "projects", "ventures", "achievements", "certifications", "experience", "testimonials", "services", "skills", "radar", "education", "process",
] as const;
export type CollectionKey = (typeof collectionKeys)[number] & keyof Content;

const idField = (help = "Used in links. Lowercase, dashes."): Field => ({ name: "id", label: "ID", type: "text", required: true, help });

export const collections: Record<CollectionKey, CollectionDef> = {
  projects: {
    key: "projects",
    label: "Projects",
    singular: "project",
    idField: "slug",
    titleField: "title",
    subtitleField: "industry",
    schema: S.project,
    fields: [
      { name: "title", label: "Title", type: "text", required: true },
      { name: "subtitle", label: "Subtitle", type: "text", help: "Optional short line under the name" },
      { name: "slug", label: "Slug", type: "text", required: true, help: "URL: /projects/<slug>" },
      { name: "category", label: "Category", type: "select", options: [{ value: "ai", label: "AI systems" }, { value: "fullstack", label: "Full stack" }, { value: "research", label: "Research & ML" }] },
      { name: "featured", label: "Featured (large card)", type: "boolean" },
      { name: "industry", label: "Industry", type: "text" },
      { name: "year", label: "Year", type: "text" },
      { name: "role", label: "Your role", type: "text" },
      { name: "summary", label: "Card summary", type: "textarea", required: true, wide: true },
      { name: "description", label: "Case-study intro", type: "textarea", wide: true },
      { name: "tech", label: "Tech stack", type: "list", help: "One per line" },
      { name: "features", label: "What I built", type: "list", help: "One per line, as “Label: detail”", wide: true },
      { name: "outcomes", label: "Outcomes", type: "rows", columns: [{ name: "title", label: "Title", type: "text" }, { name: "body", label: "Detail", type: "text" }], wide: true },
      { name: "liveUrl", label: "Live URL", type: "url" },
      { name: "githubUrl", label: "GitHub URL", type: "url" },
      { name: "cover", label: "Cover image", type: "media", wide: true },
      { name: "gallery", label: "Gallery", type: "gallery", wide: true },
    ],
  },
  ventures: {
    key: "ventures",
    label: "Ventures",
    singular: "venture",
    idField: "id",
    titleField: "name",
    subtitleField: "kind",
    schema: S.venture,
    fields: [
      { name: "name", label: "Name", type: "text", required: true },
      idField(),
      { name: "kind", label: "Kind", type: "select", options: [{ value: "company", label: "Company" }, { value: "startup", label: "Startup" }] },
      { name: "role", label: "Your role", type: "text" },
      { name: "since", label: "Since", type: "text" },
      { name: "status", label: "Status", type: "text" },
      { name: "tagline", label: "Tagline", type: "text", wide: true },
      { name: "description", label: "Description", type: "textarea", wide: true },
      { name: "highlights", label: "Highlights", type: "list", help: "One per line" },
      { name: "cofounders", label: "Co-founders", type: "rows", help: "Other founders besides you", columns: [{ name: "name", label: "Name", type: "text" }, { name: "role", label: "Role", type: "text" }, { name: "url", label: "Link (optional)", type: "text" }], wide: true },
      { name: "url", label: "Website", type: "url" },
      { name: "logo", label: "Logo", type: "media" },
    ],
  },
  achievements: {
    key: "achievements",
    label: "Hackathons & wins",
    singular: "win",
    idField: "id",
    titleField: "title",
    subtitleField: "event",
    schema: S.achievement,
    fields: [
      { name: "event", label: "Event", type: "text", required: true },
      { name: "title", label: "Headline", type: "text", required: true },
      idField(),
      { name: "placement", label: "Placement / award", type: "text" },
      { name: "date", label: "Date", type: "text" },
      { name: "project", label: "Project built", type: "text" },
      { name: "description", label: "Story", type: "textarea", wide: true },
      { name: "tags", label: "Tags", type: "list" },
      { name: "url", label: "Post / source link", type: "url" },
      { name: "images", label: "Photos", type: "gallery", wide: true },
    ],
  },
  certifications: {
    key: "certifications",
    label: "Certifications",
    singular: "certificate",
    idField: "id",
    titleField: "title",
    subtitleField: "issuer",
    schema: S.certification,
    fields: [
      { name: "title", label: "Title", type: "text", required: true },
      idField(),
      { name: "issuer", label: "Issuer", type: "text" },
      { name: "date", label: "Date", type: "text" },
      { name: "category", label: "Category", type: "select", options: [{ value: "technical", label: "Technical & AI" }, { value: "leadership", label: "Leadership & honours" }, { value: "participation", label: "Participation" }] },
      { name: "detail", label: "Detail", type: "textarea", wide: true },
      { name: "skills", label: "Skills", type: "list" },
      { name: "credentialUrl", label: "Verify URL", type: "url" },
      { name: "image", label: "Certificate image", type: "media", wide: true },
    ],
  },
  experience: {
    key: "experience",
    label: "Experience",
    singular: "role",
    idField: "id",
    titleField: "role",
    subtitleField: "org",
    schema: S.experience,
    fields: [
      { name: "role", label: "Role", type: "text", required: true },
      { name: "org", label: "Organisation", type: "text", required: true },
      idField(),
      { name: "period", label: "Period", type: "text", help: "e.g. 2025 — Present" },
      { name: "url", label: "Link (optional)", type: "url", help: "Public site, shown as a link on the organisation" },
      { name: "description", label: "Description", type: "textarea", wide: true },
      { name: "tags", label: "Tags", type: "list" },
    ],
  },
  testimonials: {
    key: "testimonials",
    label: "Testimonials",
    singular: "testimonial",
    idField: "id",
    titleField: "name",
    subtitleField: "company",
    schema: S.testimonial,
    fields: [
      { name: "name", label: "Name", type: "text", required: true },
      idField(),
      { name: "role", label: "Role", type: "text" },
      { name: "company", label: "Company", type: "text" },
      { name: "quote", label: "Quote", type: "textarea", required: true, wide: true },
      { name: "url", label: "LinkedIn / source", type: "url" },
      { name: "avatar", label: "Photo", type: "media" },
    ],
  },
  services: {
    key: "services",
    label: "Services",
    singular: "service",
    idField: "id",
    titleField: "name",
    schema: S.service,
    fields: [
      { name: "name", label: "Name", type: "text", required: true },
      idField(),
      { name: "outcome", label: "Outcome", type: "textarea", wide: true },
      { name: "deliverables", label: "Deliverables", type: "list" },
      { name: "stack", label: "Stack", type: "list" },
      { name: "timeline", label: "Timeline", type: "text" },
    ],
  },
  skills: {
    key: "skills",
    label: "Skill groups",
    singular: "skill group",
    idField: "id",
    titleField: "label",
    schema: S.skillGroup,
    fields: [
      { name: "label", label: "Tab label", type: "text", required: true },
      idField(),
      { name: "skills", label: "Skills", type: "rows", columns: [{ name: "name", label: "Skill", type: "text" }, { name: "level", label: "Level 0–100", type: "number" }, { name: "axis", label: "Radar axis ID", type: "text" }], wide: true },
    ],
  },
  radar: {
    key: "radar",
    label: "Radar axes",
    singular: "axis",
    idField: "id",
    titleField: "label",
    schema: S.radarAxis,
    fields: [
      { name: "label", label: "Label", type: "text", required: true },
      idField("Skills point at this ID."),
      { name: "value", label: "Value (0–100)", type: "number" },
    ],
  },
  education: {
    key: "education",
    label: "Education",
    singular: "degree",
    idField: "id",
    titleField: "degree",
    subtitleField: "school",
    schema: S.education,
    fields: [
      { name: "degree", label: "Degree", type: "text", required: true },
      { name: "school", label: "School", type: "text", required: true },
      idField(),
      { name: "period", label: "Period", type: "text" },
      { name: "detail", label: "Detail", type: "textarea", wide: true },
      { name: "stats", label: "Stats", type: "rows", columns: [{ name: "label", label: "Label", type: "text" }, { name: "value", label: "Value", type: "text" }], wide: true },
    ],
  },
  process: {
    key: "process",
    label: "Process steps",
    singular: "step",
    idField: "id",
    titleField: "title",
    subtitleField: "when",
    schema: S.processStep,
    fields: [
      { name: "title", label: "Title", type: "text", required: true },
      idField(),
      { name: "when", label: "When", type: "text" },
      { name: "body", label: "Body", type: "textarea", wide: true },
    ],
  },
};

export const isCollection = (k: string): k is CollectionKey => (collectionKeys as readonly string[]).includes(k);
export const rowId = (def: CollectionDef, item: Record<string, unknown>) => String(item[def.idField] ?? "");

/* Singleton forms (dotted names address nested keys). */
export const profileFields: Field[] = [
  { name: "firstName", label: "First name", type: "text", required: true },
  { name: "lastName", label: "Last name", type: "text", required: true },
  { name: "headline", label: "Headline", type: "text", required: true, wide: true },
  { name: "roles", label: "Typewriter roles", type: "list", help: "One per line" },
  { name: "lead", label: "Hero paragraph", type: "textarea", wide: true },
  { name: "statement", label: "About statement", type: "textarea", wide: true },
  { name: "bio", label: "Bio paragraphs", type: "list", help: "One paragraph per line", wide: true },
  { name: "location", label: "Location", type: "text" },
  { name: "timezone", label: "Time zone", type: "text" },
  { name: "available", label: "Available for work", type: "boolean" },
  { name: "availability", label: "Availability text", type: "text" },
  { name: "email", label: "Email", type: "text" },
  { name: "phone", label: "Phone (display)", type: "text" },
  { name: "whatsapp", label: "WhatsApp number", type: "text", help: "International format, digits only, e.g. 923001234567" },
  { name: "calUrl", label: "Cal.com booking URL", type: "url" },
  { name: "resumeUrl", label: "Résumé URL", type: "url", help: "Upload a PDF to Media and paste its URL" },
  { name: "socials.github", label: "GitHub", type: "url" },
  { name: "socials.linkedin", label: "LinkedIn", type: "url" },
  { name: "socials.youtube", label: "YouTube", type: "url" },
  { name: "socials.x", label: "X", type: "url" },
  { name: "socials.instagram", label: "Instagram", type: "url" },
  { name: "socials.fiverr", label: "Fiverr", type: "url" },
  { name: "socials.upwork", label: "Upwork", type: "url" },
  { name: "portrait", label: "Hero portrait (transparent PNG/WebP cut-out)", type: "media", wide: true },
];

export const settingsFields: Field[] = [
  { name: "accent", label: "Accent colour", type: "accent", wide: true },
  {
    name: "background",
    label: "Background",
    type: "select",
    options: [{ value: "neural", label: "Neural network" }, { value: "grid", label: "Grid" }, { value: "none", label: "None" }],
  },
  { name: "splashEnabled", label: "Terminal splash on first visit", type: "boolean" },
  { name: "typewriterEnabled", label: "Typewriter roles in hero", type: "boolean" },
  { name: "band", label: "Hero band phrases", type: "list", help: "One per line" },
  {
    name: "stats",
    label: "Stats strip",
    type: "rows",
    columns: [{ name: "value", label: "Number", type: "number" }, { name: "suffix", label: "Suffix", type: "text" }, { name: "label", label: "Label", type: "text" }],
    wide: true,
  },
  { name: "seo.title", label: "SEO title", type: "text", wide: true },
  { name: "seo.description", label: "SEO description", type: "textarea", wide: true },
  { name: "seo.keywords", label: "SEO keywords", type: "list" },
];
