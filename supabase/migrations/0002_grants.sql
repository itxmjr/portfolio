-- Explicit table privileges for the Data API roles.
-- New Supabase projects can be created without automatic grants on public tables; without these,
-- every read fails and the site silently falls back to the bundled seed content.
-- RLS policies in 0001 still decide which rows each role may see or change.
-- `admins` is deliberately left out: it is only read through the security-definer is_admin().

grant usage on schema public to anon, authenticated;

grant select on
  public.singletons, public.ventures, public.projects, public.experience, public.education,
  public.certifications, public.achievements, public.testimonials, public.skills, public.radar,
  public.services, public.process
to anon, authenticated;

grant insert, update, delete on
  public.singletons, public.ventures, public.projects, public.experience, public.education,
  public.certifications, public.achievements, public.testimonials, public.skills, public.radar,
  public.services, public.process
to authenticated;
