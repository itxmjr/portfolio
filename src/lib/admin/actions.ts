"use server";

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { collections, isCollection, rowId } from "@/lib/content/collections";
import { CONTENT_TAG } from "@/lib/content/queries";
import * as S from "@/lib/content/schema";
import { serverClient } from "@/lib/supabase/server";
import { requireAdmin } from "./auth";

export type ActionResult = { ok: true; id?: string } | { ok: false; error: string };

const fail = (e: unknown): ActionResult => ({ ok: false, error: e instanceof Error ? e.message : String(e) });

function issues(err: { issues: { path: PropertyKey[]; message: string }[] }) {
  return err.issues.map((i) => `${i.path.join(".") || "item"}: ${i.message}`).join("; ");
}

export async function saveItem(collection: string, originalId: string | null, payload: unknown): Promise<ActionResult> {
  try {
    if (!isCollection(collection)) throw new Error("Unknown collection");
    const { db } = await requireAdmin();
    const def = collections[collection];
    const parsed = def.schema.safeParse(payload);
    if (!parsed.success) return { ok: false, error: issues(parsed.error) };
    const data = parsed.data as Record<string, unknown>;
    const id = rowId(def, data);

    if (originalId && originalId !== id) {
      // ID changed: move the row (keep order/publish state).
      const { data: old } = await db.from(collection).select("sort_order,published").eq("id", originalId).single();
      const ins = await db.from(collection).insert({ id, data, sort_order: old?.sort_order ?? 0, published: old?.published ?? true });
      if (ins.error) throw ins.error;
      const del = await db.from(collection).delete().eq("id", originalId);
      if (del.error) throw del.error;
    } else if (originalId) {
      const up = await db.from(collection).update({ data }).eq("id", id);
      if (up.error) throw up.error;
    } else {
      const { data: last } = await db.from(collection).select("sort_order").order("sort_order", { ascending: false }).limit(1);
      const ins = await db.from(collection).insert({ id, data, sort_order: (last?.[0]?.sort_order ?? -1) + 1 });
      if (ins.error) throw ins.error.code === "23505" ? new Error(`An item with ID “${id}” already exists.`) : ins.error;
    }
    updateTag(CONTENT_TAG);
    return { ok: true, id };
  } catch (e) {
    return fail(e);
  }
}

export async function deleteItem(collection: string, id: string): Promise<ActionResult> {
  try {
    if (!isCollection(collection)) throw new Error("Unknown collection");
    const { db } = await requireAdmin();
    const res = await db.from(collection).delete().eq("id", id);
    if (res.error) throw res.error;
    updateTag(CONTENT_TAG);
    return { ok: true };
  } catch (e) {
    return fail(e);
  }
}

export async function setPublished(collection: string, id: string, published: boolean): Promise<ActionResult> {
  try {
    if (!isCollection(collection)) throw new Error("Unknown collection");
    const { db } = await requireAdmin();
    const res = await db.from(collection).update({ published }).eq("id", id);
    if (res.error) throw res.error;
    updateTag(CONTENT_TAG);
    return { ok: true };
  } catch (e) {
    return fail(e);
  }
}

// Persist a full ordering (drag-and-drop result).
export async function reorder(collection: string, ids: string[]): Promise<ActionResult> {
  try {
    if (!isCollection(collection)) throw new Error("Unknown collection");
    const { db } = await requireAdmin();
    const results = await Promise.all(ids.map((id, i) => db.from(collection).update({ sort_order: i }).eq("id", id)));
    const err = results.find((r) => r.error)?.error;
    if (err) throw err;
    updateTag(CONTENT_TAG);
    return { ok: true };
  } catch (e) {
    return fail(e);
  }
}

export async function saveSingleton(key: "profile" | "settings", payload: unknown): Promise<ActionResult> {
  try {
    const { db } = await requireAdmin();
    const schema = key === "profile" ? S.profile : S.settings;
    const parsed = schema.safeParse(payload);
    if (!parsed.success) return { ok: false, error: issues(parsed.error) };
    const res = await db.from("singletons").upsert({ key, data: parsed.data });
    if (res.error) throw res.error;
    updateTag(CONTENT_TAG);
    return { ok: true };
  } catch (e) {
    return fail(e);
  }
}

export async function signOut() {
  const db = await serverClient();
  await db.auth.signOut();
  redirect("/admin/login");
}
