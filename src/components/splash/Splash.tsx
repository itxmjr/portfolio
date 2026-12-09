"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { splashCopy } from "@/lib/content/copy";
import { bootSequence, type TerminalData } from "@/lib/terminal";
import { ease } from "@/lib/motion";
import { Terminal } from "@/components/terminal/Terminal";

/* Interactive intro. The page is fully rendered underneath; an inline script (splashGate) decides
   before first paint whether to show this (first visit in the tab, motion allowed, not a crawler). */
export const splashGate = `try{var d=document.documentElement,m=matchMedia("(prefers-reduced-motion: reduce)").matches,b=/bot|crawl|spider|slurp|lighthouse|headless|preview/i.test(navigator.userAgent);if(!m&&!b&&!sessionStorage.getItem("splash-seen")&&location.pathname==="/"&&!location.hash)d.dataset.splash="on"}catch(e){}`;

export function Splash({ data }: { data: TerminalData }) {
  const [show, setShow] = useState(false);
  const [ready, setReady] = useState(false);
  const boot = useMemo(() => bootSequence(data), [data]);
  const leaving = useRef(false);

  useEffect(() => {
    // Read the pre-paint gate decision once on mount (external DOM state, not React state).
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (document.documentElement.dataset.splash === "on") setShow(true);
  }, []);

  const exit = useCallback(() => {
    if (leaving.current) return;
    leaving.current = true;
    try {
      sessionStorage.setItem("splash-seen", "1");
    } catch {}
    window.scrollTo(0, 0);
    // Release the page (scroll, hero entrances) as the wipe starts.
    delete document.documentElement.dataset.splash;
    setShow(false);
  }, []);

  // Once the boot finishes, any scroll / swipe / Enter enters the site.
  useEffect(() => {
    if (!show) return;
    const t = window.setTimeout(() => setReady(true), 1900);
    return () => window.clearTimeout(t);
  }, [show]);

  useEffect(() => {
    if (!show || !ready) return;
    const onWheel = (e: WheelEvent) => e.deltaY > 8 && exit();
    let y0 = 0;
    const onTouchStart = (e: TouchEvent) => (y0 = e.touches[0].clientY);
    const onTouchMove = (e: TouchEvent) => y0 - e.touches[0].clientY > 30 && exit();
    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
    };
  }, [show, ready, exit]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="splash"
          role="dialog"
          aria-modal="true"
          aria-label={splashCopy.title}
          className="fixed inset-0 z-200 flex flex-col items-center justify-center bg-bg px-4"
          initial={false}
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.9, ease: ease.snap }}
        >
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,color-mix(in_oklab,var(--accent)_18%,transparent),transparent_60%)]" />
          <motion.div className="relative w-full max-w-2xl" initial={{ opacity: 0, y: 24, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.8, ease: ease.snap }}>
            <Terminal data={data} boot={boot} autoFocus onExit={exit} onNavigate={exit} className="h-[min(26rem,70svh)]" />
          </motion.div>
          <AnimatePresence>
            {ready && (
              <motion.button
                type="button"
                onClick={exit}
                className="relative mt-8 flex flex-col items-center gap-3 text-sm font-medium text-muted transition-colors hover:text-fg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-fg"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: ease.snap }}
              >
                {splashCopy.enter}
                <span aria-hidden="true" className="relative h-10 w-6 rounded-full border-[1.5px] border-current">
                  <span className="absolute left-1/2 top-2 h-2 w-0.5 -translate-x-1/2 animate-nudge rounded-full bg-accent" />
                </span>
              </motion.button>
            )}
          </AnimatePresence>
          <button type="button" onClick={exit} className="absolute right-5 top-5 rounded-full border border-line px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-muted transition-colors hover:border-fg hover:text-fg">
            {splashCopy.skip}
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
