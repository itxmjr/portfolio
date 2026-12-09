export const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
export const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";
// Without credentials the site runs entirely from the local seed (src/lib/content/seed.ts) and admin is disabled.
export const hasSupabase = Boolean(supabaseUrl && supabaseAnonKey);
export const MEDIA_BUCKET = "media";
