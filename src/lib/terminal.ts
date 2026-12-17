import type { Content } from "@/lib/content/types";
import { accents, type Accent } from "@/lib/theme";

/* Command engine for the portfolio terminal (splash, section, overlay).
   Pure: takes the content + an input line, returns output lines and an optional side effect. */

export type Tone = "muted" | "accent" | "ok" | "warn" | "err" | "bold";
export interface Seg {
  text: string;
  tone?: Tone;
  href?: string;
}
export type Line = Seg[];

export type Effect =
  | { type: "clear" }
  | { type: "theme"; value: "light" | "dark" | "system" }
  | { type: "accent"; value: Accent }
  | { type: "navigate"; href: string; external?: boolean }
  | { type: "exit" };

export interface Result {
  lines: Line[];
  effect?: Effect;
}

export type TerminalData = Pick<
  Content,
  "profile" | "ventures" | "projects" | "experience" | "education" | "certifications" | "achievements" | "skills" | "settings"
>;

const s = (text: string, tone?: Tone, href?: string): Seg => ({ text, tone, href });
const line = (...segs: (Seg | string)[]): Line => segs.map((x) => (typeof x === "string" ? s(x) : x));
const blank: Line = [s("")];
const pad = (t: string, n: number) => (t.length >= n ? `${t} ` : t + " ".repeat(n - t.length));

export const commandHelp: [string, string][] = [
  ["help", "list commands"],
  ["about", "who I am"],
  ["inferacode", "my company & ventures"],
  ["projects", "featured work"],
  ["open <project>", "open a case study"],
  ["skills", "top skills"],
  ["experience", "career log"],
  ["hackathons", "wins & awards"],
  ["certs", "certifications"],
  ["education", "degree"],
  ["contact", "ways to reach me"],
  ["resume", "download résumé"],
  ["theme <light|dark>", "switch theme"],
  ["accent <violet|cyan|neon>", "switch accent"],
  ["sudo hire-me", "you know you want to"],
  ["clear", "clear the screen"],
];

export const commandNames = [
  "help", "about", "whoami", "inferacode", "ventures", "projects", "open", "skills", "experience", "hackathons", "certs",
  "education", "contact", "resume", "theme", "accent", "sudo", "ls", "pwd", "date", "echo", "clear", "exit",
];

export function complete(input: string, data: TerminalData): string | null {
  const [cmd, ...rest] = input.trimStart().split(/\s+/);
  if (!rest.length) {
    const hit = commandNames.filter((c) => c.startsWith(cmd.toLowerCase()));
    return hit.length === 1 ? `${hit[0]} ` : null;
  }
  const arg = rest.join(" ").toLowerCase();
  const pool =
    cmd === "open" ? data.projects.map((p) => p.slug) : cmd === "theme" ? ["light", "dark", "system"] : cmd === "accent" ? [...accents] : cmd === "sudo" ? ["hire-me"] : [];
  const hit = pool.filter((p) => p.startsWith(arg));
  return hit.length === 1 ? `${cmd} ${hit[0]}` : null;
}

export function run(raw: string, d: TerminalData): Result {
  const input = raw.trim();
  const [cmdRaw, ...args] = input.split(/\s+/);
  const cmd = (cmdRaw ?? "").toLowerCase();
  const arg = args.join(" ").toLowerCase();
  const p = d.profile;
  const name = `M ${p.firstName} ${p.lastName}`;

  switch (cmd) {
    case "":
      return { lines: [] };
    case "help":
      return {
        lines: [
          line(s("Available commands", "bold")),
          ...commandHelp.map(([c, h]) => line(s(`  ${pad(c, 28)}`, "accent"), s(h, "muted"))),
          blank,
          line(s("Tip: ", "muted"), "Tab completes, ↑/↓ walks history."),
        ],
      };
    case "about":
      return {
        lines: [
          line(s("$ cat about.md", "muted")),
          line(s(name, "bold"), ` — ${p.headline}`),
          ...p.bio.map((b) => line(b)),
          line(s(`📍 ${p.location}`, "muted"), s(`  ·  ${p.availability}`, "ok")),
        ],
      };
    case "whoami":
      return { lines: [line(s("mjr", "accent"), ` — ${name}, ${p.headline}`)] };
    case "inferacode":
    case "ventures":
      return {
        lines: d.ventures.flatMap((v) => [
          line(s(`▍${v.name}`, "accent"), s(`  ${v.role} · since ${v.since} · ${v.status}`, "muted")),
          line(`  ${v.tagline}`),
          line(s(`  ${v.highlights.join("  ·  ")}`, "muted")),
          ...(v.cofounders.length ? [line(s(`  co-founded with ${v.cofounders.map((f) => (f.role ? `${f.name} (${f.role})` : f.name)).join(", ")}`, "muted"))] : []),
          ...(v.url ? [line("  ", s(v.url, "accent", v.url))] : []),
        ]),
      };
    case "projects":
    case "ls":
      if (cmd === "ls" && arg !== "projects")
        return { lines: [line(s("about/  inferacode/  projects/  skills/  experience/  hackathons/  certs/  contact/", "accent"))] };
      return {
        lines: [
          line(s("$ ls ~/projects/", "muted")),
          ...d.projects.map((pr) => line(s(pad(`${pr.slug}/`, 30), "accent"), s(pr.summary, "muted"))),
          blank,
          line(s("open <project>", "accent"), s(" to read the case study", "muted")),
        ],
      };
    case "open": {
      const pr = d.projects.find((x) => x.slug === arg || x.title.toLowerCase() === arg);
      if (!pr) return { lines: [line(s(`open: no project "${arg}". Try `, "err"), s("projects", "accent"))] };
      return { lines: [line(s("→ opening ", "muted"), s(pr.title, "accent"))], effect: { type: "navigate", href: `/projects/${pr.slug}` } };
    }
    case "skills":
      return {
        lines: [
          line(s("$ cat skills.json | jq '.top'", "muted")),
          ...d.skills.map((g) =>
            line(s(pad(g.label, 16), "bold"), s([...g.skills].sort((a, b) => b.level - a.level).slice(0, 5).map((x) => x.name).join(" · "), "accent")),
          ),
        ],
      };
    case "experience":
      return {
        lines: [
          line(s("$ git log --oneline career", "muted")),
          ...d.experience.map((e) => line(s(pad(e.period, 18), "warn"), s(e.role, "bold"), s(` @ ${e.org}`, "accent"))),
        ],
      };
    case "hackathons":
      if (!d.achievements.length) return { lines: [line(s("No entries yet.", "muted"))] };
      return { lines: d.achievements.map((a) => line(s("🏆 ", "warn"), s(a.placement, "bold"), ` — ${a.event}`, s(a.date ? ` (${a.date})` : "", "muted"))) };
    case "certs":
      if (!d.certifications.length) return { lines: [line(s("No entries yet.", "muted"))] };
      return { lines: d.certifications.map((c) => line(s("✓ ", "ok"), c.title, s(` — ${c.issuer}, ${c.date}`, "muted"))) };
    case "education":
      return {
        lines: d.education.flatMap((e) => [
          line(s("🎓 ", "accent"), s(e.degree, "bold"), ` — ${e.school}`),
          line(s(`   ${e.period} | ${e.stats.map((x) => `${x.label}: ${x.value}`).join(" | ")}`, "muted")),
        ]),
      };
    case "contact": {
      const rows: Line[] = [line(s("$ echo $CONTACT", "muted"))];
      if (p.email) rows.push(line(s(pad("email", 10), "muted"), s(p.email, "accent", `mailto:${p.email}`)));
      if (p.calUrl) rows.push(line(s(pad("call", 10), "muted"), s(p.calUrl.replace(/^https?:\/\//, ""), "accent", p.calUrl)));
      for (const [k, v] of Object.entries(p.socials)) if (v) rows.push(line(s(pad(k, 10), "muted"), s(v.replace(/^https?:\/\/(www\.)?/, ""), "accent", v)));
      return { lines: rows };
    }
    case "resume":
      if (!p.resumeUrl) return { lines: [line(s("Résumé coming soon — ask me on a call: ", "muted"), s("contact", "accent"))] };
      return { lines: [line(s("→ downloading résumé…", "ok"))], effect: { type: "navigate", href: p.resumeUrl, external: true } };
    case "theme":
      if (arg === "light" || arg === "dark" || arg === "system") return { lines: [line(s(`✓ theme → ${arg}`, "ok"))], effect: { type: "theme", value: arg } };
      return { lines: [line(s("usage: theme <light|dark|system>", "warn"))] };
    case "accent":
      if ((accents as readonly string[]).includes(arg)) return { lines: [line(s(`✓ accent → ${arg}`, "ok"))], effect: { type: "accent", value: arg as Accent } };
      return { lines: [line(s(`usage: accent <${accents.join("|")}>`, "warn"))] };
    case "sudo":
      if (arg === "hire-me" || arg === "hire me")
        return {
          lines: [line(s("[sudo] password for visitor: ", "muted"), s("********", "muted")), line(s("✓ access granted. ", "ok"), "Taking you to the contact form…")],
          effect: { type: "navigate", href: "/#contact" },
        };
      return { lines: [line(s("visitor is not in the sudoers file. This incident will be reported. 😉", "err"))] };
    case "pwd":
      return { lines: [line("/home/mjr/inferacode")] };
    case "date":
      return { lines: [line(new Date().toString())] };
    case "echo":
      return { lines: [line(args.join(" "))] };
    case "clear":
      return { lines: [], effect: { type: "clear" } };
    case "exit":
    case "enter":
      return { lines: [], effect: { type: "exit" } };
    default:
      return { lines: [line(s(`command not found: ${cmdRaw}. `, "err"), "Type ", s("help", "accent"), ".")] };
  }
}

export function bootSequence(d: TerminalData): Line[] {
  return [
    line(s("Initializing MJR Terminal v3.0…", "muted")),
    line(s("› ", "accent"), "Loading inference engine…"),
    line(s("✓ ", "ok"), `${d.ventures[0]?.name ?? "inferacode"} core online`),
    line(s("✓ ", "ok"), `${d.projects.length} projects indexed`),
    line(s("✓ ", "ok"), `${d.skills.reduce((n, g) => n + g.skills.length, 0)} skills embedded`),
    line(s("✓ ", "ok"), "agents ready"),
    line(s("› ", "accent"), "Establishing connection…"),
    blank,
    line(s(`Welcome. I'm ${d.profile.firstName} — ${d.profile.headline}.`, "bold")),
  ];
}
