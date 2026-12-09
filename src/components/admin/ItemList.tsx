"use client";

/* eslint-disable @next/next/no-img-element -- admin thumbnails show arbitrary uploaded URLs */
import { useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { deleteItem, reorder, setPublished } from "@/lib/admin/actions";
import { cn } from "@/lib/cn";
import { Icon } from "@/components/ui/Icon";

export interface ListItem {
  id: string;
  title: string;
  subtitle?: string;
  thumb?: string;
  published: boolean;
}

export function ItemList({ collection, items: initial, basePath }: { collection: string; items: ListItem[]; basePath: string }) {
  const router = useRouter();
  const [items, setItems] = useState(initial);
  const [drag, setDrag] = useState<number | null>(null);
  const [, start] = useTransition();

  const persist = (next: ListItem[]) => {
    setItems(next);
    start(async () => {
      const res = await reorder(collection, next.map((i) => i.id));
      if (res.ok) toast.success("Order saved");
      else toast.error(res.error);
    });
  };
  const move = (from: number, to: number) => {
    if (to < 0 || to >= items.length || from === to) return;
    const next = [...items];
    const [it] = next.splice(from, 1);
    next.splice(to, 0, it);
    persist(next);
  };
  const toggle = (it: ListItem) =>
    start(async () => {
      setItems((l) => l.map((x) => (x.id === it.id ? { ...x, published: !x.published } : x)));
      const res = await setPublished(collection, it.id, !it.published);
      if (!res.ok) toast.error(res.error);
      else toast.success(it.published ? "Hidden from the site" : "Published");
    });
  const remove = (it: ListItem) => {
    if (!window.confirm(`Delete “${it.title}”? This can't be undone.`)) return;
    start(async () => {
      const res = await deleteItem(collection, it.id);
      if (!res.ok) {
        toast.error(res.error);
        return;
      }
      setItems((l) => l.filter((x) => x.id !== it.id));
      toast.success("Deleted");
      router.refresh();
    });
  };

  if (!items.length) return <p className="rounded-panel border border-dashed border-line p-10 text-center text-muted">Nothing here yet.</p>;

  return (
    <ol className="flex flex-col gap-2">
      {items.map((it, i) => (
        <li
          key={it.id}
          draggable
          onDragStart={() => setDrag(i)}
          onDragOver={(e) => e.preventDefault()}
          onDrop={() => {
            if (drag !== null) move(drag, i);
            setDrag(null);
          }}
          onDragEnd={() => setDrag(null)}
          className={cn("flex items-center gap-3 rounded-panel border border-line bg-surface p-3 transition-[opacity,border-color]", drag === i && "opacity-40", !it.published && "opacity-60")}
        >
          <span aria-hidden="true" className="cursor-grab px-1 text-muted active:cursor-grabbing">
            ⋮⋮
          </span>
          <span className="grid size-12 shrink-0 place-items-center overflow-hidden rounded-control bg-fog">
            {it.thumb ? <img src={it.thumb} alt="" className="size-full object-cover" /> : <span className="font-serif text-xl italic text-muted">{it.title.charAt(0)}</span>}
          </span>
          <Link href={`${basePath}/${it.id}`} className="min-w-0 flex-1 rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fg">
            <span className="block truncate font-semibold">{it.title}</span>
            <span className="block truncate text-xs text-muted">
              {it.subtitle ? `${it.subtitle} · ` : ""}
              {it.id}
            </span>
          </Link>
          <div className="flex shrink-0 items-center gap-1">
            <button type="button" aria-label="Move up" onClick={() => move(i, i - 1)} disabled={i === 0} className="grid size-8 place-items-center rounded-full border border-line disabled:opacity-30">
              <Icon name="arrowUp" className="size-3.5" />
            </button>
            <button type="button" aria-label="Move down" onClick={() => move(i, i + 1)} disabled={i === items.length - 1} className="grid size-8 place-items-center rounded-full border border-line disabled:opacity-30">
              <Icon name="arrowDown" className="size-3.5" />
            </button>
            <button
              type="button"
              onClick={() => toggle(it)}
              className={cn("ml-1 rounded-full px-3 py-1.5 text-xs font-semibold", it.published ? "bg-signal/15 text-signal" : "bg-fog text-muted")}
            >
              {it.published ? "Live" : "Hidden"}
            </button>
            <button type="button" aria-label={`Delete ${it.title}`} onClick={() => remove(it)} className="grid size-8 place-items-center rounded-full text-muted hover:bg-danger/10 hover:text-danger">
              <Icon name="close" className="size-4" />
            </button>
          </div>
        </li>
      ))}
    </ol>
  );
}
