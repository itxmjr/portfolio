"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import type { ProcessStep } from "@/lib/content/types";
import { ease } from "@/lib/motion";
import { cn } from "@/lib/cn";
import { BentoTile } from "@/components/ui/BentoTile";

// Steps sit on a connecting rail. The ink progress line runs up to the active node;
// hovering or focusing a step moves it, and a lime pulse travels the rail.
export function ProcessNodes({ steps }: { steps: ProcessStep[] }) {
  const last = steps.length - 1;
  const reduce = useReducedMotion();
  const [active, setActive] = useState(last);
  const [inView, setInView] = useState(false);
  const progress = inView ? active / last : 0;

  return (
    <motion.ol
      className="relative grid gap-y-10 lg:grid-flow-col lg:auto-cols-fr"
      onViewportEnter={() => setInView(true)}
      viewport={{ once: true, amount: "some" }}
      onMouseLeave={() => setActive(last)}
    >
      {/* rail: horizontal on desktop, vertical on mobile */}
      <span aria-hidden="true" className="absolute left-6 top-6 bottom-6 w-px bg-line sm:left-7 sm:top-7 sm:bottom-7 lg:inset-x-[12.5%] lg:bottom-auto lg:h-px lg:w-auto" />
      <span aria-hidden="true" className="absolute left-6 top-6 bottom-6 w-px sm:left-7 sm:top-7 sm:bottom-7 lg:inset-x-[12.5%] lg:bottom-auto lg:h-px lg:w-auto">
        <motion.span
          className="absolute inset-0 hidden origin-left bg-fg lg:block"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: progress }}
          transition={{ duration: reduce ? 0 : 0.7, ease: ease.snap }}
        />
        <motion.span
          className="absolute inset-0 origin-top bg-fg lg:hidden"
          initial={{ scaleY: 0 }}
          animate={{ scaleY: progress }}
          transition={{ duration: reduce ? 0 : 0.7, ease: ease.snap }}
        />
        {!reduce && inView && (
          <>
            <motion.span
              className="absolute -top-1 hidden size-2.5 -translate-x-1/2 rounded-full bg-accent ring-2 ring-fg lg:block"
              animate={{ left: ["0%", "100%"], opacity: [0, 1, 1, 0] }}
              transition={{ duration: 3.2, ease: ease.glide, repeat: Infinity, repeatDelay: 0.8 }}
            />
            <motion.span
              className="absolute -left-1 size-2 -translate-y-1/2 rounded-full bg-accent ring-2 ring-fg sm:size-2.5 lg:hidden"
              animate={{ top: ["0%", "100%"], opacity: [0, 1, 1, 0] }}
              transition={{ duration: 3.2, ease: ease.glide, repeat: Infinity, repeatDelay: 0.8 }}
            />
          </>
        )}
      </span>

      {steps.map((step, i) => {
        const reached = inView && i <= active;
        const current = inView && i === active;
        return (
          <motion.li
            key={step.title}
            tabIndex={0}
            onMouseEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
            className="group relative flex gap-4 sm:gap-6 outline-none lg:flex-col lg:items-center lg:gap-8 lg:px-3 lg:text-center"
            initial={{ opacity: 0, y: reduce ? 0 : 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.8, ease: ease.snap, delay: i * 0.12 }}
          >
            <span
              className={cn(
                "relative z-10 grid size-12 sm:size-14 shrink-0 place-items-center rounded-full border-[1.5px] font-serif text-xl sm:text-2xl transition-[background-color,border-color,color,scale] duration-500 ease-snap",
                current ? "scale-105 sm:scale-110 border-fg bg-accent text-on-accent" : reached ? "border-fg bg-fg text-bg" : "border-line bg-bg text-muted",
                "group-focus-visible:outline-2 group-focus-visible:outline-offset-4 group-focus-visible:outline-fg",
              )}
            >
              {String(i + 1).padStart(2, "0")}
              {current && !reduce && (
                <motion.span
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full border-[1.5px] border-fg"
                  initial={{ scale: 1, opacity: 0.6 }}
                  animate={{ scale: 1.6, opacity: 0 }}
                  transition={{ duration: 1.6, repeat: Infinity, ease: "easeOut" }}
                />
              )}
            </span>
            <div className="min-w-0 flex-1 lg:w-full">
              <BentoTile active={current} className="p-5 sm:p-7 md:p-8">
                <p className="flex items-center gap-2.5 text-sm font-medium text-muted lg:justify-center">
                  <span aria-hidden="true" className={cn("size-1.5 rounded-full transition-colors duration-500", current ? "bg-accent ring-1 ring-fg" : "bg-fg")} />
                  {step.when}
                </p>
                <h3 className="mt-3 text-lg font-bold tracking-tight sm:mt-4 sm:text-xl">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base lg:mx-auto lg:max-w-[28ch]">{step.body}</p>
              </BentoTile>
            </div>
          </motion.li>
        );
      })}
    </motion.ol>
  );
}
