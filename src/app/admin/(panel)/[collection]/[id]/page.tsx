import Link from "next/link";
import { notFound } from "next/navigation";
import { getItem } from "@/lib/admin/data";
import { collections, isCollection } from "@/lib/content/collections";
import { EntryForm } from "@/components/admin/EntryForm";
import { Icon } from "@/components/ui/Icon";

// Sensible empty values per field type for the "new" form.
function blank(fields: (typeof collections)[keyof typeof collections]["fields"]) {
  return Object.fromEntries(
    fields.map((f) => [
      f.name,
      f.type === "list" || f.type === "gallery" || f.type === "rows" ? [] : f.type === "boolean" ? false : f.type === "number" ? 0 : f.type === "select" ? f.options?.[0]?.value : f.type === "media" ? undefined : "",
    ]),
  );
}

export default async function EditPage({ params }: PageProps<"/admin/[collection]/[id]">) {
  const { collection, id } = await params;
  if (!isCollection(collection)) notFound();
  const def = collections[collection];
  const isNew = id === "new";
  const row = isNew ? null : await getItem(collection, id);
  if (!isNew && !row) notFound();
  const base = `/admin/${collection}`;
  return (
    <div>
      <Link href={base} className="inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-fg">
        <Icon name="arrowLeft" className="size-4" />
        {def.label}
      </Link>
      <h1 className="mt-4 text-h2-sans">{isNew ? `New ${def.singular}` : String(row?.data[def.titleField] ?? id)}</h1>
      <div className="mt-10">
        <EntryForm
          key={id}
          fields={def.fields}
          initial={row?.data ?? blank(def.fields)}
          folder={collection}
          mode={{ kind: "collection", collection, originalId: isNew ? null : id, basePath: base }}
        />
      </div>
    </div>
  );
}
