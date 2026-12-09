"use client";

export default function AdminError({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <div className="max-w-xl rounded-card border border-danger/30 bg-danger/5 p-8">
      <h1 className="text-h3">Something went wrong</h1>
      <p className="mt-3 text-sm text-muted">{error.message}</p>
      <p className="mt-2 text-sm text-muted">If you just signed in, make sure your email is in the <code>admins</code> table (see supabase/README.md).</p>
      <button onClick={reset} className="mt-6 rounded-full bg-fg px-5 py-2.5 text-sm font-bold text-bg">
        Try again
      </button>
    </div>
  );
}
