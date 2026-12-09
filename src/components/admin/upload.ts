"use client";

import { browserClient } from "@/lib/supabase/browser";
import { MEDIA_BUCKET } from "@/lib/supabase/env";
import type { Media } from "@/lib/content/types";

const MAX = 2000;

// Downscale + convert images to WebP in the browser before upload (keeps transparency).
async function toWebp(file: File): Promise<{ blob: Blob; width: number; height: number; ext: string }> {
  if (!file.type.startsWith("image/") || file.type === "image/svg+xml" || file.type === "image/gif") {
    return { blob: file, width: 0, height: 0, ext: file.name.split(".").pop() || "bin" };
  }
  const bmp = await createImageBitmap(file);
  const k = Math.min(1, MAX / Math.max(bmp.width, bmp.height));
  const w = Math.round(bmp.width * k);
  const h = Math.round(bmp.height * k);
  const canvas = new OffscreenCanvas(w, h);
  canvas.getContext("2d")!.drawImage(bmp, 0, 0, w, h);
  const blob = await canvas.convertToBlob({ type: "image/webp", quality: 0.86 });
  return { blob, width: w, height: h, ext: "webp" };
}

export async function uploadMedia(file: File, folder: string): Promise<Media> {
  const { blob, width, height, ext } = await toWebp(file);
  const base = file.name.replace(/\.[^.]+$/, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 40) || "file";
  const path = `${folder}/${base}-${crypto.randomUUID().slice(0, 8)}.${ext}`;
  const db = browserClient();
  const { error } = await db.storage.from(MEDIA_BUCKET).upload(path, blob, { contentType: blob.type || file.type, upsert: false });
  if (error) throw error;
  const { data } = db.storage.from(MEDIA_BUCKET).getPublicUrl(path);
  return { src: data.publicUrl, alt: base.replace(/-/g, " "), ...(width ? { width, height } : {}) };
}
