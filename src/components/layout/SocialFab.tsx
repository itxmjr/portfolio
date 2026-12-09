"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ui } from "@/lib/content/copy";
import type { SocialItem } from "@/lib/content/links";
import { ease } from "@/lib/motion";
import { cn } from "@/lib/cn";
import { Icon } from "@/components/ui/Icon";

const ring = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-fg";

export function SocialFab({ items }: { items: SocialItem[] }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onDown = (e: PointerEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  return (
    <div ref={ref} className="fixed bottom-5 right-5 z-80 flex flex-col items-center gap-3 md:bottom-8 md:right-8">
      <AnimatePresence>
        {open && (
          <motion.ul id="social-fab" className="flex flex-col items-center gap-3" exit={{ opacity: 0, transition: { duration: 0.15 } }}>
            {items.map(({ name, href, label }, i) => (
              <motion.li
                key={name}
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.6 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.4, ease: ease.snap, delay: (items.length - 1 - i) * 0.05 }}
              >
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className={cn(
                    "grid size-12 place-items-center rounded-full border border-line bg-surface/90 text-fg shadow-lg shadow-fg/10 backdrop-blur-md transition-[background-color,color,border-color,scale] duration-300 hover:scale-110 hover:border-accent hover:bg-accent hover:text-on-accent",
                    ring,
                  )}
                >
                  <Icon name={name} className="size-4.5" />
                </a>
              </motion.li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
      <button
        type="button"
        aria-expanded={open}
        aria-controls="social-fab"
        aria-label={open ? ui.socialFab.close : ui.socialFab.open}
        onClick={() => setOpen((v) => !v)}
        className={cn(
          "grid size-14 place-items-center rounded-full shadow-xl shadow-black/25 transition-[background-color,color,scale] duration-300 ease-snap hover:scale-105 active:scale-95",
          open ? "bg-accent text-on-accent" : "bg-fg text-bg",
          ring,
        )}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={open ? "close" : "connect"}
            className="grid place-items-center"
            initial={reduce ? false : { rotate: -90, scale: 0.5, opacity: 0 }}
            animate={{ rotate: 0, scale: 1, opacity: 1 }}
            exit={{ rotate: 90, scale: 0.5, opacity: 0 }}
            transition={{ duration: 0.25, ease: ease.snap }}
          >
            <Icon name={open ? "close" : "connect"} className="size-5" />
          </motion.span>
        </AnimatePresence>
      </button>
    </div>
  );
}
