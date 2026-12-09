import "server-only";
import { connection } from "next/server";
import { hasSupabase } from "@/lib/supabase/env";
import { serverClient } from "@/lib/supabase/server";

// Session + allow-list check. RLS enforces the same rule in the database; this gives clear errors and redirects.
export async function getAdmin() {
  await connection(); // always request-time: never prerender admin data
  if (!hasSupabase) return null;
  const db = await serverClient();
  const { data } = await db.auth.getUser();
  if (!data.user) return null;
  const { data: ok } = await db.rpc("is_admin");
  return ok ? { db, user: data.user } : null;
}

export async function requireAdmin() {
  const admin = await getAdmin();
  if (!admin) throw new Error("Not authorised. Sign in with an allow-listed admin account.");
  return admin;
}
