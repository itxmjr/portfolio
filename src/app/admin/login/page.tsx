import { Suspense } from "react";
import { hasSupabase } from "@/lib/supabase/env";
import { LoginForm } from "@/components/admin/LoginForm";

export default function LoginPage() {
  return (
    <div className="mx-4 mt-[12vh] max-w-md sm:mx-auto rounded-card border border-line bg-surface p-8 shadow-xl shadow-fg/5">
      <p className="text-eyebrow text-accent-ink">Admin</p>
      <h1 className="mt-3 text-h3">Sign in</h1>
      {hasSupabase ? (
        <div className="mt-8">
          <Suspense>
            <LoginForm />
          </Suspense>
        </div>
      ) : (
        <div className="mt-6 space-y-3 text-sm leading-relaxed text-muted">
          <p>The admin panel needs Supabase. The public site is currently running from the local seed content.</p>
          <p>
            Add <code className="rounded bg-fog px-1.5 py-0.5 text-fg">NEXT_PUBLIC_SUPABASE_URL</code> and{" "}
            <code className="rounded bg-fog px-1.5 py-0.5 text-fg">NEXT_PUBLIC_SUPABASE_ANON_KEY</code> to <code className="rounded bg-fog px-1.5 py-0.5 text-fg">.env.local</code>, then follow <code className="rounded bg-fog px-1.5 py-0.5 text-fg">supabase/README.md</code>.
          </p>
        </div>
      )}
    </div>
  );
}
