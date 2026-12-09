import Link from "next/link";
import { redirect } from "next/navigation";
import { getAdmin } from "@/lib/admin/auth";
import { counts } from "@/lib/admin/data";
import { collectionKeys, collections } from "@/lib/content/collections";

export default async function AdminHome() {
  const admin = await getAdmin();
  if (!admin) redirect("/admin/login");
  const n = await counts();
  return (
    <div>
      <p className="text-eyebrow text-accent-ink">Dashboard</p>
      <h1 className="mt-3 text-h2-sans">Hi, {admin.user.email?.split("@")[0]}.</h1>
      <p className="mt-3 max-w-[60ch] text-muted">Every change you save here is live on the site immediately. No code, no redeploy.</p>
      <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {[
          { href: "/admin/profile", label: "Profile", meta: "Name, bio, contact, portrait" },
          { href: "/admin/settings", label: "Site settings", meta: "Accent, background, splash, SEO" },
          ...collectionKeys.map((k) => ({ href: `/admin/${k}`, label: collections[k].label, meta: `${n[k]} ${n[k] === 1 ? collections[k].singular : "items"}` })),
        ].map((c) => (
          <Link key={c.href} href={c.href} className="group rounded-panel border border-line bg-surface p-5 transition-[border-color,translate] hover:-translate-y-0.5 hover:border-fg">
            <span className="block font-bold">{c.label}</span>
            <span className="mt-1 block text-sm text-muted">{c.meta}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
