# 🤖 M Jawad ur Rehman · Portfolio v2

[![Live](https://img.shields.io/badge/mjawad.tech-Live-7c3aed?style=for-the-badge&logo=googlechrome&logoColor=white)](https://mjawad.tech)
![Next.js](https://img.shields.io/badge/Next.js-16.4-black?style=for-the-badge&logo=next.js)
![React](https://img.shields.io/badge/React-19.3-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-Admin_CMS-3FCF8E?style=for-the-badge&logo=supabase&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green.svg?style=for-the-badge)

Personal site of an AI engineer and co-founder of **InferaCode**. It is built with **Next.js 16 (Cache Components)**, **Tailwind CSS 4** and **Motion**, and every piece of content is edited in a built-in **Supabase**-backed `/admin` panel, so new projects, wins and certificates go live without touching code.

[**Live Demo**](https://mjawad.tech) · [Report Bug](https://github.com/itxmjr/portfolio/issues) · [Request Feature](https://github.com/itxmjr/portfolio/issues)

<p align="center">
  <img src="./assets/demo.webp" alt="Portfolio v2 hero in dark mode" width="720" />
</p>

> v1 (dark-only, hardcoded content) is preserved on the `portfolio-v1` branch and the `v1.0.0` tag.

## ✨ Features

- **Terminal splash**: a boot sequence on the first visit in a tab; type commands, or press Enter / scroll to enter. Skipped for reduced motion and crawlers.
- **Light & dark themes, 3 accents**: violet, cyan and neon green, chosen in admin and previewable with `?accent=neon`.
- **Neural-network background**: a canvas of nodes that light up under the cursor and pass accent "signals"; static under reduced motion.
- **Terminal everywhere**: a section with command chips plus an overlay on the `` ` `` key (`projects`, `open <slug>`, `inferacode`, `theme dark`, `accent cyan`, `sudo hire-me`…).
- **Data-driven sections**: ventures, projects with case-study pages, services, about bento, certifications, hackathon wins, testimonials and process. Empty sections hide themselves.
- **Skill radar**: a themed SVG radar; hovering a skill lights up its axis.
- **Admin panel**: CRUD for 11 collections plus profile and site settings, drag-to-reorder, publish toggles and in-browser WebP image upload. Saves go live on the next request.
- **SEO**: metadata, Person + Organization JSON-LD, a dynamic OG image, sitemap, robots and manifest.

## 🛠️ Tech Stack

| Layer | Technologies |
|---|---|
| Frontend | [Next.js 16](https://nextjs.org) (App Router, Cache Components, `proxy.ts`), React 19, [Tailwind CSS 4](https://tailwindcss.com), [Motion](https://motion.dev), simple-icons |
| Content | [Supabase](https://supabase.com) Postgres with row-level security, Supabase Storage, [zod](https://zod.dev) validation, `cacheTag` + `updateTag` |
| Auth | Supabase Auth: email/password, allow-listed admins, public sign-up disabled |
| Hosting | [Vercel](https://vercel.com) |

## 🏗️ Architecture

```text
Visitor ──► Next.js static shell ('use cache' + cacheTag('content'))
                │  getContent(): anon read, published rows only (RLS)
                ▼
           Supabase Postgres ◄── RLS: writes only if email ∈ public.admins
                ▲
Admin ──► /admin (proxy.ts session guard) ──► server action ──► zod ──► write ──► updateTag('content')
           │
           └─► image upload (resized to WebP in the browser) ──► Storage bucket "media"
```

Without Supabase env vars the site serves `src/lib/content/seed.ts`, so it always renders.

## 📦 Installation

Prerequisites: Node.js 22.6+ and npm. Docker only if you want a local Supabase.

1. Clone and install:
   ```bash
   git clone https://github.com/itxmjr/portfolio.git
   cd portfolio
   npm install
   ```
2. Environment (optional; without it the site runs from the seed):
   ```bash
   cp .env.example .env.local
   ```
   | Variable | Description |
   |---|---|
   | `NEXT_PUBLIC_SITE_URL` | Canonical URL, e.g. `https://mjawad.tech` |
   | `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
   | `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon key |
3. Supabase (schema, seed, admin login): follow [`supabase/README.md`](supabase/README.md). For a local stack:
   ```bash
   npx supabase start
   ```

## 🎮 Usage

1. Run `npm run dev` and open http://localhost:3000.
2. Open http://localhost:3000/admin, sign in, and edit **Profile**, **Site settings** or any collection. Changes show on the next page load.
3. After editing `src/lib/content/seed.ts`, regenerate the SQL seed with `npm run db:seed-sql`.

| Script | What it does |
|---|---|
| `npm run dev` | Dev server |
| `npm run build` / `npm start` | Production build / serve |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript (`tsc --noEmit`) |
| `npm run db:seed-sql` | Write `supabase/seed.sql` from the seed |

## 📂 Project Structure

```text
src/
  app/
    (site)/              # public site: home, /projects/[slug]
    admin/               # login + (panel): dashboard, [collection], profile, settings
    globals.css          # tokens: themes (data-theme) and accents (data-accent)
    opengraph-image.tsx  # dynamic share card
    sitemap.ts, robots.ts, manifest.ts
  components/            # hero, ventures, projects, about, achievements, terminal, splash, admin, ui…
  lib/
    content/             # types, zod schema, collection registry, seed, getContent()
    admin/               # server actions + auth checks
    supabase/            # public / server / browser clients
    terminal.ts          # command engine shared by splash, section and overlay
  proxy.ts               # /admin session guard
supabase/                # migrations, seed.sql, setup guide
scripts/export-seed.mts  # seed.ts -> supabase/seed.sql
public/media/            # portrait and project images
```

## 🌍 Deployment

Deployed on Vercel at [mjawad.tech](https://mjawad.tech). Set the three env vars above in the Vercel project.

## 🤝 Contributing

1. Fork the repository.
2. Create your feature branch (`git checkout -b feature/AmazingFeature`).
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`).
4. Push to the branch (`git push origin feature/AmazingFeature`).
5. Open a Pull Request.

## 📜 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🌐 Connect

<div align="center">

<a href="https://mjawad.tech"><img src="https://img.shields.io/badge/M%20Jawad-Portfolio-39ff14?style=for-the-badge&logo=googlechrome&logoColor=white&labelColor=000000" alt="Portfolio" /></a>
<a href="https://linkedin.com/in/itxmjr"><img src="https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn" /></a>
<a href="https://github.com/itxmjr"><img src="https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub" /></a>
<a href="https://youtube.com/@aibymjr"><img src="https://img.shields.io/badge/YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white" alt="YouTube" /></a>
<a href="https://www.fiverr.com/aibymjr"><img src="https://img.shields.io/badge/Fiverr-1DBF73?style=for-the-badge&logo=fiverr&logoColor=white" alt="Fiverr" /></a>
<a href="https://www.upwork.com/freelancers/~011c75cbed1d1a6c4b"><img src="https://img.shields.io/badge/Upwork-14A800?style=for-the-badge&logo=upwork&logoColor=white" alt="Upwork" /></a>

<sub>Built with ❤️ by M Jawad ur Rehman.</sub>

</div>
