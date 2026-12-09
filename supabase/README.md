# Supabase setup (admin panel + live content)

The site reads all content from Supabase and falls back to `src/lib/content/seed.ts` when it isn't configured.
`/admin` writes to the same tables; every save calls `updateTag('content')`, so changes are live on the next request.

## 1. Create the project
1. Create a project at supabase.com (free tier is fine).
2. **Authentication → Providers → Email:** keep Email enabled, **turn off "Allow new users to sign up"**.
3. Copy **Project URL** and **anon public key** (Project Settings → API) into `.env.local` and into Vercel env vars:
   ```
   NEXT_PUBLIC_SUPABASE_URL=...
   NEXT_PUBLIC_SUPABASE_ANON_KEY=...
   ```

## 2. Create the schema and load content
In the SQL editor run, in order:
1. `supabase/migrations/0001_init.sql` (tables, RLS, `media` storage bucket)
2. `supabase/seed.sql` (your current content; regenerate any time with `npm run db:seed-sql`)

Or with the CLI: `npx supabase link --project-ref <ref>` then `npx supabase db push` and run the seed.

## 3. Create your admin login
1. **Authentication → Users → Add user** (email + password, auto-confirm).
2. Allow-list that email (SQL editor):
   ```sql
   insert into public.admins (email) values ('you@example.com');
   ```
3. Sign in at `/admin/login`.

## Security model
- Anyone can read published rows and the public `media` bucket.
- Only signed-in users whose email is in `public.admins` can insert/update/delete (enforced by RLS, not just the UI).
- No service-role key is used by the app.
