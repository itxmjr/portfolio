-- Portfolio v2 schema.
-- Collections share one shape (id, sort_order, published, data jsonb) so the admin CRUD is generic;
-- `data` is validated with zod (src/lib/content/schema.ts) on every write and read.
-- Singletons (profile, settings) live in `singletons`.

create extension if not exists "pgcrypto";

-- Admin allow-list. Only these emails can write. Add yours after creating the auth user:
--   insert into public.admins (email) values ('you@example.com');
create table if not exists public.admins (
  email text primary key,
  created_at timestamptz not null default now()
);
alter table public.admins enable row level security;
-- no policies: invisible to anon/authenticated; read only via the security-definer function below.

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admins where lower(email) = lower(coalesce(auth.jwt() ->> 'email', '')));
$$;
revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated;

create or replace function public.touch_updated_at() returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end $$;

create table if not exists public.singletons (
  key text primary key check (key in ('profile', 'settings')),
  data jsonb not null,
  updated_at timestamptz not null default now()
);
alter table public.singletons enable row level security;
create policy "singletons: public read" on public.singletons for select using (true);
create policy "singletons: admin write" on public.singletons for all to authenticated using (public.is_admin()) with check (public.is_admin());
create trigger singletons_touch before update on public.singletons for each row execute function public.touch_updated_at();

create table if not exists public.ventures (
  id text primary key,
  sort_order integer not null default 0,
  published boolean not null default true,
  data jsonb not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists ventures_order_idx on public.ventures (sort_order);
alter table public.ventures enable row level security;
create policy "ventures: public reads published" on public.ventures for select using (published or public.is_admin());
create policy "ventures: admin insert" on public.ventures for insert to authenticated with check (public.is_admin());
create policy "ventures: admin update" on public.ventures for update to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "ventures: admin delete" on public.ventures for delete to authenticated using (public.is_admin());
create trigger ventures_touch before update on public.ventures for each row execute function public.touch_updated_at();
create table if not exists public.projects (
  id text primary key,
  sort_order integer not null default 0,
  published boolean not null default true,
  data jsonb not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists projects_order_idx on public.projects (sort_order);
alter table public.projects enable row level security;
create policy "projects: public reads published" on public.projects for select using (published or public.is_admin());
create policy "projects: admin insert" on public.projects for insert to authenticated with check (public.is_admin());
create policy "projects: admin update" on public.projects for update to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "projects: admin delete" on public.projects for delete to authenticated using (public.is_admin());
create trigger projects_touch before update on public.projects for each row execute function public.touch_updated_at();
create table if not exists public.experience (
  id text primary key,
  sort_order integer not null default 0,
  published boolean not null default true,
  data jsonb not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists experience_order_idx on public.experience (sort_order);
alter table public.experience enable row level security;
create policy "experience: public reads published" on public.experience for select using (published or public.is_admin());
create policy "experience: admin insert" on public.experience for insert to authenticated with check (public.is_admin());
create policy "experience: admin update" on public.experience for update to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "experience: admin delete" on public.experience for delete to authenticated using (public.is_admin());
create trigger experience_touch before update on public.experience for each row execute function public.touch_updated_at();
create table if not exists public.education (
  id text primary key,
  sort_order integer not null default 0,
  published boolean not null default true,
  data jsonb not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists education_order_idx on public.education (sort_order);
alter table public.education enable row level security;
create policy "education: public reads published" on public.education for select using (published or public.is_admin());
create policy "education: admin insert" on public.education for insert to authenticated with check (public.is_admin());
create policy "education: admin update" on public.education for update to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "education: admin delete" on public.education for delete to authenticated using (public.is_admin());
create trigger education_touch before update on public.education for each row execute function public.touch_updated_at();
create table if not exists public.certifications (
  id text primary key,
  sort_order integer not null default 0,
  published boolean not null default true,
  data jsonb not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists certifications_order_idx on public.certifications (sort_order);
alter table public.certifications enable row level security;
create policy "certifications: public reads published" on public.certifications for select using (published or public.is_admin());
create policy "certifications: admin insert" on public.certifications for insert to authenticated with check (public.is_admin());
create policy "certifications: admin update" on public.certifications for update to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "certifications: admin delete" on public.certifications for delete to authenticated using (public.is_admin());
create trigger certifications_touch before update on public.certifications for each row execute function public.touch_updated_at();
create table if not exists public.achievements (
  id text primary key,
  sort_order integer not null default 0,
  published boolean not null default true,
  data jsonb not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists achievements_order_idx on public.achievements (sort_order);
alter table public.achievements enable row level security;
create policy "achievements: public reads published" on public.achievements for select using (published or public.is_admin());
create policy "achievements: admin insert" on public.achievements for insert to authenticated with check (public.is_admin());
create policy "achievements: admin update" on public.achievements for update to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "achievements: admin delete" on public.achievements for delete to authenticated using (public.is_admin());
create trigger achievements_touch before update on public.achievements for each row execute function public.touch_updated_at();
create table if not exists public.testimonials (
  id text primary key,
  sort_order integer not null default 0,
  published boolean not null default true,
  data jsonb not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists testimonials_order_idx on public.testimonials (sort_order);
alter table public.testimonials enable row level security;
create policy "testimonials: public reads published" on public.testimonials for select using (published or public.is_admin());
create policy "testimonials: admin insert" on public.testimonials for insert to authenticated with check (public.is_admin());
create policy "testimonials: admin update" on public.testimonials for update to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "testimonials: admin delete" on public.testimonials for delete to authenticated using (public.is_admin());
create trigger testimonials_touch before update on public.testimonials for each row execute function public.touch_updated_at();
create table if not exists public.skills (
  id text primary key,
  sort_order integer not null default 0,
  published boolean not null default true,
  data jsonb not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists skills_order_idx on public.skills (sort_order);
alter table public.skills enable row level security;
create policy "skills: public reads published" on public.skills for select using (published or public.is_admin());
create policy "skills: admin insert" on public.skills for insert to authenticated with check (public.is_admin());
create policy "skills: admin update" on public.skills for update to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "skills: admin delete" on public.skills for delete to authenticated using (public.is_admin());
create trigger skills_touch before update on public.skills for each row execute function public.touch_updated_at();
create table if not exists public.radar (
  id text primary key,
  sort_order integer not null default 0,
  published boolean not null default true,
  data jsonb not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists radar_order_idx on public.radar (sort_order);
alter table public.radar enable row level security;
create policy "radar: public reads published" on public.radar for select using (published or public.is_admin());
create policy "radar: admin insert" on public.radar for insert to authenticated with check (public.is_admin());
create policy "radar: admin update" on public.radar for update to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "radar: admin delete" on public.radar for delete to authenticated using (public.is_admin());
create trigger radar_touch before update on public.radar for each row execute function public.touch_updated_at();
create table if not exists public.services (
  id text primary key,
  sort_order integer not null default 0,
  published boolean not null default true,
  data jsonb not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists services_order_idx on public.services (sort_order);
alter table public.services enable row level security;
create policy "services: public reads published" on public.services for select using (published or public.is_admin());
create policy "services: admin insert" on public.services for insert to authenticated with check (public.is_admin());
create policy "services: admin update" on public.services for update to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "services: admin delete" on public.services for delete to authenticated using (public.is_admin());
create trigger services_touch before update on public.services for each row execute function public.touch_updated_at();
create table if not exists public.process (
  id text primary key,
  sort_order integer not null default 0,
  published boolean not null default true,
  data jsonb not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists process_order_idx on public.process (sort_order);
alter table public.process enable row level security;
create policy "process: public reads published" on public.process for select using (published or public.is_admin());
create policy "process: admin insert" on public.process for insert to authenticated with check (public.is_admin());
create policy "process: admin update" on public.process for update to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "process: admin delete" on public.process for delete to authenticated using (public.is_admin());
create trigger process_touch before update on public.process for each row execute function public.touch_updated_at();

-- Media bucket: public read, admin-only writes.
insert into storage.buckets (id, name, public) values ('media', 'media', true) on conflict (id) do nothing;
create policy "media: admin insert" on storage.objects for insert to authenticated with check (bucket_id = 'media' and public.is_admin());
create policy "media: admin update" on storage.objects for update to authenticated using (bucket_id = 'media' and public.is_admin());
create policy "media: admin delete" on storage.objects for delete to authenticated using (bucket_id = 'media' and public.is_admin());
