import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { hasSupabase } from "@/lib/supabase/env";
import { publicClient } from "@/lib/supabase/public";
import { collectionKeys, collections } from "./collections";
import * as S from "./schema";
import { seed } from "./seed";
import type { Content } from "./types";

export const CONTENT_TAG = "content";

/* Single read path for the public site. Cached and tagged so admin edits
   (server actions -> updateTag) show up on the next request. Falls back to the
   local seed when Supabase isn't configured or can't be reached. */
export async function getContent(): Promise<Content> {
  "use cache";
  cacheTag(CONTENT_TAG);
  cacheLife("max");
  if (!hasSupabase) return seed;
  try {
    return await fromSupabase();
  } catch (err) {
    console.error("[content] Supabase read failed, serving seed:", err);
    return seed;
  }
}

async function fromSupabase(): Promise<Content> {
  const db = publicClient();
  const [singles, ...lists] = await Promise.all([
    db.from("singletons").select("key,data"),
    ...collectionKeys.map((k) => db.from(k).select("id,data").eq("published", true).order("sort_order").order("created_at")),
  ]);
  if (singles.error) throw singles.error;

  const single = (key: string) => singles.data?.find((r) => r.key === key)?.data;
  const profile = S.profile.safeParse(single("profile"));
  const settings = S.settings.safeParse(single("settings"));

  const content = {
    ...seed,
    profile: profile.success ? profile.data : seed.profile,
    settings: settings.success ? settings.data : seed.settings,
  } as Content;

  collectionKeys.forEach((key, i) => {
    const res = lists[i];
    if (res.error) throw res.error;
    const def = collections[key];
    const rows = (res.data ?? []).flatMap((row) => {
      const parsed = def.schema.safeParse(row.data);
      if (!parsed.success) console.warn(`[content] skipping invalid ${key}/${row.id}:`, parsed.error.issues[0]?.message);
      return parsed.success ? [parsed.data] : [];
    });
    (content as unknown as Record<string, unknown>)[key] = rows;
  });
  return content;
}
