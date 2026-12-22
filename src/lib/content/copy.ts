import type { SectionMeta } from "./types";

/* Static interface copy. Content that changes (projects, bio, …) lives in the database / seed. */

export const nav = [
  { href: "/#ventures", label: "Ventures", id: "ventures" },
  { href: "/#work", label: "Work", id: "work" },
  { href: "/#services", label: "Services", id: "services" },
  { href: "/#about", label: "About", id: "about" },
  { href: "/#wins", label: "Wins", id: "wins" },
  { href: "/#contact", label: "Contact", id: "contact" },
] as const;

export const ui = {
  skipLink: "Skip to content",
  bookCall: "Book a call",
  seeWork: "See my work",
  scrollDown: "Scroll to content",
  menuOpen: "Open menu",
  menuClose: "Close menu",
  themeToLight: "Switch to light theme",
  themeToDark: "Switch to dark theme",
  social: {
    github: "GitHub",
    linkedin: "LinkedIn",
    youtube: "YouTube",
    x: "X",
    instagram: "Instagram",
    fiverr: "Fiverr",
    upwork: "Upwork",
    whatsapp: "WhatsApp",
    email: "Email",
  },
  socialFab: { open: "Open contact links", close: "Close contact links" },
  backToTop: "Back to top",
} as const;

export const sections = {
  ventures: { index: "01", label: "Ventures", headline: { serif: "Founder first,", sans: "engineer always." } },
  work: { index: "02", label: "Selected work", headline: { serif: "Things I've", sans: "built & shipped." } },
  services: { index: "03", label: "Services", headline: { serif: "How I can", sans: "help you win." } },
  about: { index: "04", label: "About", headline: { serif: "The person", sans: "behind the code." } },
  wins: { index: "05", label: "Hackathons & wins", headline: { serif: "Proof under", sans: "pressure." } },
  testimonials: { index: "06", label: "Testimonials", headline: { serif: "In their", sans: "own words." } },
  terminal: { index: "07", label: "Terminal", headline: { serif: "Prefer the", sans: "command line?" } },
  process: { index: "08", label: "Process", headline: { serif: "From idea", sans: "to production." } },
} satisfies Record<string, SectionMeta>;

export const projectsCopy = {
  filters: [
    { id: "all", label: "All" },
    { id: "ai", label: "AI systems" },
    { id: "fullstack", label: "Full stack" },
    { id: "research", label: "Research & ML" },
  ],
  featured: "Featured",
  live: "Live",
  code: "Code",
  caseStudy: "Case study",
  allOnGithub: "All projects on GitHub",
  back: "Back to work",
  built: "What I built",
  outcomes: "Outcomes",
  stack: "Stack",
  role: "Role",
  year: "Year",
  next: "Next project",
  viewLive: "View live",
  viewCode: "View code",
} as const;

export const venturesCopy = { visit: "Visit", since: "Since", status: "Status", role: "Role", cofounded: "Co-founded with" } as const;

export const servicesCopy = { deliverables: "Deliverables", timeline: "Timeline", stack: "Stack", cta: "Start a project", toggle: "Toggle details" } as const;

export const aboutCopy = {
  snapshot: { role: "Role", based: "Based in", studying: "Studying", time: "Time zone" },
  bioKicker: "Bio",
  experienceKicker: "Experience",
  educationKicker: "Education",
  certs: {
    kicker: "Credentials",
    title: "Certifications",
    hint: "Tap a certificate to inspect it.",
    filters: [
      { id: "all", label: "All" },
      { id: "technical", label: "Technical & AI" },
      { id: "leadership", label: "Leadership & honours" },
      { id: "participation", label: "Participation" },
    ],
    inspect: "Inspect",
    verify: "Verify credential",
    close: "Close",
  },
  toolkit: {
    kicker: "Toolkit",
    title: "Skills, mapped.",
    hint: "Hover a skill to see where it lands on the radar.",
    radarLabel: "Skill radar",
  },
  resume: "Download résumé",
} as const;

export const winsCopy = { inspect: "View photo", source: "View source", close: "Close", project: "Built" } as const;

export const contactCopy = {
  kicker: "Contact",
  headline: { serif: "Let's build", sans: "something real." },
  lead: "Tell me about the product, the workflow or the idea. I reply within 12 hours.",
  whatsapp: { label: "WhatsApp", hint: "Fastest reply", prefill: "Hi Jawad, I found your portfolio and would like to talk about a project." },
  email: { label: "Email", hint: "Detailed briefs" },
  cal: { label: "Book a 30-min call", hint: "Pick a slot that suits you" },
  calTitle: "Book a call",
  loading: "Loading calendar…",
} as const;

export const footerCopy = {
  cta: { serif: "Have an idea?", sans: "Let's build it." },
  navigate: "Navigate",
  sayHello: "Say hello",
  elsewhere: "Elsewhere",
  rights: "All rights reserved.",
  company: "InferaCode",
} as const;

export const terminalCopy = {
  title: "mjr@inferacode",
  prompt: "mjr@inferacode ~ $",
  placeholder: "type a command — try help",
  hint: "Press ` anywhere to open the terminal",
  lead: "Everything on this page, one command away. Try one:",
  overlayClose: "Close terminal",
} as const;

export const splashCopy = {
  enter: "Press ↵ or scroll to enter",
  skip: "Skip intro",
  title: "MJR Terminal v3.0",
} as const;
