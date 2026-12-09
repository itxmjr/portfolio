import Link from "next/link";
import { notFound } from "next/navigation";
import { listItems } from "@/lib/admin/data";
import { collections, isCollection } from "@/lib/content/collections";
import type { Media } from "@/lib/content/types";
import { ItemList } from "@/components/admin/ItemList";
import { Icon } from "@/components/ui/Icon";

const thumbOf = (d: Record<string, unknown>) =>
  ((d.cover ?? d.image ?? d.logo ?? d.avatar ?? (d.images as Media[] | undefined)?.[0] ?? (d.gallery as Media[] | undefined)?.[0]) as Media | undefined)?.src;

export default async function CollectionPage({ params }: PageProps<"/admin/[collection]">) {
  const { collection } = await params;
  if (!isCollection(collection)) notFound();
  const def = collections[collection];
  const rows = await listItems(collection);
  const base = `/admin/${collection}`;
  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-eyebrow text-accent-ink">Content</p>
          <h1 className="mt-3 text-h2-sans">{def.label}</h1>
          <p className="mt-2 text-sm text-muted">Drag to reorder. Hidden items stay in the database but not on the site.</p>
        </div>
        <Link href={`${base}/new`} className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-bold text-on-accent">
          <Icon name="plus" className="size-4" />
          New {def.singular}
        </Link>
      </div>
      <div className="mt-8">
        <ItemList
          collection={collection}
          basePath={base}
          items={rows.map((r) => ({
            id: r.id,
            published: r.published,
            title: String(r.data[def.titleField] ?? r.id),
            subtitle: def.subtitleField ? String(r.data[def.subtitleField] ?? "") : undefined,
            thumb: thumbOf(r.data),
          }))}
        />
      </div>
    </div>
  );
}
