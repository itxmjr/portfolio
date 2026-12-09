import Link from "next/link";
import { Suspense } from "react";
import { collectionKeys, collections } from "@/lib/content/collections";
import { signOut } from "@/lib/admin/actions";
import { ThemeToggle } from "@/components/layout/ThemeToggle";

const nav = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/profile", label: "Profile" },
  { href: "/admin/settings", label: "Site settings" },
  ...collectionKeys.map((k) => ({ href: `/admin/${k}`, label: collections[k].label })),
];

export default function AdminPanelLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-svh bg-bg text-fg lg:grid lg:grid-cols-[16rem_1fr]">
      <aside className="border-b border-line bg-surface lg:sticky lg:top-0 lg:h-svh lg:border-b-0 lg:border-r">
        <div className="flex items-center justify-between gap-3 px-5 py-5">
          <Link href="/admin" className="flex items-baseline gap-1.5 text-lg leading-none">
            <span className="font-serif italic">mjr</span>
            <span className="font-extrabold tracking-tight">admin</span>
          </Link>
          <ThemeToggle />
        </div>
        <nav aria-label="Admin" className="flex gap-1 overflow-x-auto px-3 pb-3 lg:flex-col lg:overflow-visible">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="shrink-0 rounded-control px-3 py-2 text-sm font-medium text-muted transition-colors hover:bg-fog hover:text-fg">
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="hidden flex-col gap-2 border-t border-line p-4 lg:flex">
          <Link href="/" target="_blank" className="rounded-control px-3 py-2 text-sm font-medium hover:bg-fog">
            View site ↗
          </Link>
          <form action={signOut}>
            <button className="w-full rounded-control px-3 py-2 text-left text-sm font-medium text-muted hover:bg-fog hover:text-fg">Sign out</button>
          </form>
        </div>
      </aside>
      <main className="mx-auto w-full max-w-5xl px-5 py-8 md:px-10 md:py-12">
        <Suspense fallback={<p className="text-muted">Loading…</p>}>{children}</Suspense>
      </main>
    </div>
  );
}
