import "server-only";
import { collections, type CollectionKey } from "@/lib/content/collections";
import { seed } from "@/lib/content/seed";
import { requireAdmin } from "./auth";

export interface AdminRow {
  id: string;
  sort_order: number;
  published: boolean;
  data: Record<string, unknown>;
  updated_at: string;
}

export async function listItems(key: CollectionKey): Promise<AdminRow[]> {
  const { db } = await requireAdmin();
  const { data, error } = await db.from(key).select("id,sort_order,published,data,updated_at").order("sort_order").order("created_at");
  if (error) throw error;
  return (data ?? []) as AdminRow[];
}

export async function getItem(key: CollectionKey, id: string): Promise<AdminRow | null> {
  const { db } = await requireAdmin();
  const { data, error } = await db.from(key).select("id,sort_order,published,data,updated_at").eq("id", id).maybeSingle();
  if (error) throw error;
  return data as AdminRow | null;
}

export async function getSingleton(key: "profile" | "settings") {
  const { db } = await requireAdmin();
  const { data } = await db.from("singletons").select("data").eq("key", key).maybeSingle();
  return (data?.data as Record<string, unknown> | undefined) ?? (seed[key] as unknown as Record<string, unknown>);
}

export async function counts() {
  const { db } = await requireAdmin();
  const keys = Object.keys(collections) as CollectionKey[];
  const res = await Promise.all(keys.map((k) => db.from(k).select("id", { count: "exact", head: true })));
  return Object.fromEntries(keys.map((k, i) => [k, res[i].count ?? 0])) as Record<CollectionKey, number>;
}
