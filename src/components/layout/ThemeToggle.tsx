"use client";

import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import { ui } from "@/lib/content/copy";
import { cn } from "@/lib/cn";

const subscribe = () => () => {};

// Sun/moon morph. The real theme is only known on the client, so render a neutral shell until mounted.
export function ThemeToggle({ className, inverted = false }: { className?: string; inverted?: boolean }) {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(subscribe, () => true, () => false);
  const dark = mounted && resolvedTheme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(dark ? "light" : "dark")}
      aria-label={dark ? ui.themeToLight : ui.themeToDark}
      title={dark ? ui.themeToLight : ui.themeToDark}
      className={cn(
        "group relative grid size-11 place-items-center rounded-full border-[1.5px] transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4",
        inverted ? "border-on-panel/30 text-on-panel hover:border-accent focus-visible:outline-on-panel" : "border-fg/20 text-fg hover:border-fg focus-visible:outline-fg",
        className,
      )}
    >
      <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true">
        <mask id="theme-moon-mask">
          <rect width="24" height="24" fill="white" />
          <circle
            cx={dark ? 17 : 30}
            cy={dark ? 7 : 0}
            r="6"
            fill="black"
            className="transition-[cx,cy] duration-500 ease-snap"
          />
        </mask>
        <circle
          cx="12"
          cy="12"
          r={dark ? 8 : 4.5}
          fill="currentColor"
          mask="url(#theme-moon-mask)"
          className="transition-[r] duration-500 ease-snap"
        />
        <g
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          className={cn("origin-center transition-[opacity,rotate,scale] duration-500 ease-snap", dark ? "rotate-45 scale-50 opacity-0" : "opacity-100")}
        >
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </g>
      </svg>
    </button>
  );
}
