"use client";

/* eslint-disable @next/next/no-img-element -- admin previews show arbitrary uploaded URLs */
import { useState, useTransition, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { saveItem, saveSingleton } from "@/lib/admin/actions";
import type { Field } from "@/lib/content/collections";
import type { Media } from "@/lib/content/types";
import { accents, palette, type Accent } from "@/lib/theme";
import { cn } from "@/lib/cn";
import { Icon } from "@/components/ui/Icon";
import { uploadMedia } from "./upload";

type Obj = Record<string, unknown>;
type Mode = { kind: "collection"; collection: string; originalId: string | null; basePath: string } | { kind: "singleton"; key: "profile" | "settings" };

const get = (o: Obj, path: string): unknown => path.split(".").reduce<unknown>((v, k) => (v as Obj | undefined)?.[k], o);
function set(o: Obj, path: string, value: unknown): Obj {
  const [head, ...rest] = path.split(".");
  return { ...o, [head]: rest.length ? set((o[head] as Obj) ?? {}, rest.join("."), value) : value };
}

const input =
  "w-full rounded-control border border-line bg-bg px-3.5 py-2.5 text-sm outline-none transition-colors placeholder:text-muted/60 focus:border-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

function Label({ field, children }: { field: Field; children: ReactNode }) {
  return (
    <div className={cn("flex flex-col gap-2", field.wide && "md:col-span-2")}>
      <span className="text-sm font-semibold">
        {field.label}
        {field.required && <span className="text-danger"> *</span>}
      </span>
      {children}
      {field.help && <span className="text-xs text-muted">{field.help}</span>}
    </div>
  );
}

function MediaInput({ value, onChange, folder }: { value?: Media; onChange: (m?: Media) => void; folder: string }) {
  const [busy, setBusy] = useState(false);
  const pick = async (file?: File) => {
    if (!file) return;
    setBusy(true);
    try {
      onChange(await uploadMedia(file, folder));
      toast.success("Uploaded");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Upload failed");
    } finally {
      setBusy(false);
    }
  };
  return (
    <div className="flex flex-col gap-3 rounded-panel border border-dashed border-line p-3 sm:flex-row">
      <div className="grid aspect-video w-full shrink-0 place-items-center overflow-hidden rounded-control bg-fog sm:w-48">
        {value?.src ? <img src={value.src} alt={value.alt} className="size-full object-contain" /> : <Icon name="layers" className="size-6 text-muted" />}
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <input className={input} placeholder="Image URL" value={value?.src ?? ""} onChange={(e) => onChange(e.target.value ? { ...(value ?? { alt: "" }), src: e.target.value } : undefined)} />
        <input className={input} placeholder="Alt text (describe the image)" value={value?.alt ?? ""} onChange={(e) => value && onChange({ ...value, alt: e.target.value })} />
        <div className="flex flex-wrap gap-2">
          <label className={cn("inline-flex cursor-pointer items-center gap-2 rounded-full bg-fg px-4 py-2 text-xs font-semibold text-bg", busy && "opacity-60")}>
            <Icon name="arrowUp" className="size-3.5" />
            {busy ? "Uploading…" : "Upload"}
            <input type="file" accept="image/*,application/pdf" className="sr-only" disabled={busy} onChange={(e) => pick(e.target.files?.[0])} />
          </label>
          {value && (
            <button type="button" onClick={() => onChange(undefined)} className="rounded-full border border-line px-4 py-2 text-xs font-semibold hover:border-danger hover:text-danger">
              Remove
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function RowsInput({ field, value, onChange }: { field: Field; value: Obj[]; onChange: (v: Obj[]) => void }) {
  const cols = field.columns ?? [];
  const blank = Object.fromEntries(cols.map((c) => [c.name, c.type === "number" ? 0 : ""]));
  const update = (i: number, k: string, v: unknown) => onChange(value.map((r, j) => (j === i ? { ...r, [k]: v } : r)));
  const move = (i: number, d: number) => {
    const n = [...value];
    const [r] = n.splice(i, 1);
    n.splice(i + d, 0, r);
    onChange(n);
  };
  return (
    <div className="flex flex-col gap-2">
      {value.map((row, i) => (
        <div key={i} className="flex items-start gap-2">
          <div className="grid flex-1 gap-2" style={{ gridTemplateColumns: cols.map((c) => (c.type === "number" ? "7rem" : "1fr")).join(" ") }}>
            {cols.map((c) => (
              <input
                key={c.name}
                aria-label={c.label}
                placeholder={c.label}
                type={c.type === "number" ? "number" : "text"}
                className={input}
                value={String(row[c.name] ?? "")}
                onChange={(e) => update(i, c.name, c.type === "number" ? Number(e.target.value) : e.target.value)}
              />
            ))}
          </div>
          <div className="flex gap-1 pt-1">
            <button type="button" aria-label="Move up" disabled={i === 0} onClick={() => move(i, -1)} className="grid size-8 place-items-center rounded-full border border-line disabled:opacity-30">
              <Icon name="arrowUp" className="size-3.5" />
            </button>
            <button type="button" aria-label="Move down" disabled={i === value.length - 1} onClick={() => move(i, 1)} className="grid size-8 place-items-center rounded-full border border-line disabled:opacity-30">
              <Icon name="arrowDown" className="size-3.5" />
            </button>
            <button type="button" aria-label="Remove row" onClick={() => onChange(value.filter((_, j) => j !== i))} className="grid size-8 place-items-center rounded-full border border-line hover:border-danger hover:text-danger">
              <Icon name="close" className="size-3.5" />
            </button>
          </div>
        </div>
      ))}
      <button type="button" onClick={() => onChange([...value, blank])} className="inline-flex w-fit items-center gap-1.5 rounded-full border border-line px-3.5 py-1.5 text-xs font-semibold hover:border-fg">
        <Icon name="plus" className="size-3.5" />
        Add row
      </button>
    </div>
  );
}

function AccentInput({ value, onChange }: { value: Accent; onChange: (a: Accent) => void }) {
  return (
    <div className="flex flex-wrap gap-3">
      {accents.map((a) => (
        <button
          key={a}
          type="button"
          aria-pressed={value === a}
          onClick={() => {
            onChange(a);
            document.documentElement.dataset.accent = a; // live preview
          }}
          className={cn("flex items-center gap-3 rounded-full border px-4 py-2.5 text-sm font-semibold capitalize transition-colors", value === a ? "border-fg bg-fg text-bg" : "border-line hover:border-fg")}
        >
          <span className="flex">
            <span className="size-5 rounded-full border-2 border-surface" style={{ background: palette.accent[a].light }} />
            <span className="-ml-2 size-5 rounded-full border-2 border-surface" style={{ background: palette.accent[a].dark }} />
          </span>
          {a === "neon" ? "Neon green" : a}
        </button>
      ))}
    </div>
  );
}

export function EntryForm({ fields, initial, mode, folder }: { fields: Field[]; initial: Obj; mode: Mode; folder: string }) {
  const router = useRouter();
  const [data, setData] = useState<Obj>(initial);
  const [pending, start] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const change = (name: string, v: unknown) => setData((d) => set(d, name, v));

  const submit = () =>
    start(async () => {
      setError(null);
      const res = mode.kind === "collection" ? await saveItem(mode.collection, mode.originalId, data) : await saveSingleton(mode.key, data);
      if (!res.ok) {
        setError(res.error);
        toast.error("Not saved — check the highlighted message.");
        return;
      }
      toast.success("Saved. The live site is updated.");
      if (mode.kind === "collection" && res.id && res.id !== mode.originalId) router.replace(`${mode.basePath}/${res.id}`);
      router.refresh();
    });

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        submit();
      }}
      className="flex flex-col gap-8"
    >
      <div className="grid gap-x-6 gap-y-6 md:grid-cols-2">
        {fields.map((f) => {
          const v = get(data, f.name);
          switch (f.type) {
            case "textarea":
              return (
                <Label key={f.name} field={f}>
                  <textarea rows={4} className={input} value={String(v ?? "")} required={f.required} onChange={(e) => change(f.name, e.target.value)} />
                </Label>
              );
            case "number":
              return (
                <Label key={f.name} field={f}>
                  <input type="number" className={input} value={String(v ?? 0)} onChange={(e) => change(f.name, Number(e.target.value))} />
                </Label>
              );
            case "boolean":
              return (
                <Label key={f.name} field={f}>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={Boolean(v)}
                    onClick={() => change(f.name, !v)}
                    className={cn("relative h-7 w-12 rounded-full transition-colors", v ? "bg-accent" : "bg-line")}
                  >
                    <span className={cn("absolute top-1 size-5 rounded-full bg-surface shadow transition-[left]", v ? "left-6" : "left-1")} />
                  </button>
                </Label>
              );
            case "select":
              return (
                <Label key={f.name} field={f}>
                  <select className={input} value={String(v ?? "")} onChange={(e) => change(f.name, e.target.value)}>
                    {f.options?.map((o) => (
                      <option key={o.value} value={o.value}>
                        {o.label}
                      </option>
                    ))}
                  </select>
                </Label>
              );
            case "list":
              return (
                <Label key={f.name} field={f}>
                  <textarea
                    rows={Math.max(3, ((v as string[]) ?? []).length + 1)}
                    className={input}
                    value={((v as string[]) ?? []).join("\n")}
                    onChange={(e) => change(f.name, e.target.value.split("\n"))}
                    onBlur={(e) => change(f.name, e.target.value.split("\n").map((s) => s.trim()).filter(Boolean))}
                  />
                </Label>
              );
            case "media":
              return (
                <Label key={f.name} field={f}>
                  <MediaInput value={v as Media | undefined} onChange={(m) => change(f.name, m)} folder={folder} />
                </Label>
              );
            case "gallery": {
              const list = (v as Media[]) ?? [];
              return (
                <Label key={f.name} field={f}>
                  <div className="flex flex-col gap-3">
                    {list.map((m, i) => (
                      <MediaInput key={i} value={m} folder={folder} onChange={(n) => change(f.name, n ? list.map((x, j) => (j === i ? n : x)) : list.filter((_, j) => j !== i))} />
                    ))}
                    <MediaInput key={`new-${list.length}`} value={undefined} folder={folder} onChange={(n) => n && change(f.name, [...list, n])} />
                  </div>
                </Label>
              );
            }
            case "rows":
              return (
                <Label key={f.name} field={f}>
                  <RowsInput field={f} value={(v as Obj[]) ?? []} onChange={(rows) => change(f.name, rows)} />
                </Label>
              );
            case "accent":
              return (
                <Label key={f.name} field={f}>
                  <AccentInput value={(v as Accent) ?? "violet"} onChange={(a) => change(f.name, a)} />
                </Label>
              );
            default:
              return (
                <Label key={f.name} field={f}>
                  <input type={f.type === "url" ? "text" : "text"} inputMode={f.type === "url" ? "url" : undefined} className={input} value={String(v ?? "")} required={f.required} onChange={(e) => change(f.name, e.target.value)} />
                </Label>
              );
          }
        })}
      </div>

      {error && (
        <p role="alert" className="rounded-panel border border-danger/40 bg-danger/10 px-4 py-3 text-sm text-danger">
          {error}
        </p>
      )}

      <div className="sticky bottom-4 z-10 flex justify-end">
        <button type="submit" disabled={pending} className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-bold text-on-accent shadow-xl shadow-black/20 transition-transform hover:scale-[1.02] disabled:opacity-60">
          <Icon name="check" className="size-4" />
          {pending ? "Saving…" : "Save changes"}
        </button>
      </div>
    </form>
  );
}
