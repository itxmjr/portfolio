import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export function Pill({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full border border-fg/15 px-3 py-1.5 text-xs font-medium leading-none", className)}>
      {children}
    </span>
  );
}

// Pinging "available" dot.
export function PingDot({ className }: { className?: string }) {
  return (
    <span className={cn("relative flex size-2.5", className)} aria-hidden="true">
      <span className="absolute inset-0 animate-ping rounded-full bg-signal opacity-60 motion-reduce:hidden" />
      <span className="relative size-2.5 rounded-full bg-signal" />
    </span>
  );
}
