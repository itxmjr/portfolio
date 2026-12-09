"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";

// v1's role cycler: types, holds, deletes. Static first role under reduced motion.
export function Typewriter({ words, className }: { words: string[]; className?: string }) {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const [len, setLen] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const word = words[i % words.length] ?? "";

  useEffect(() => {
    if (reduce || words.length === 0) return;
    let delay = deleting ? 40 : 80;
    if (!deleting && len === word.length) delay = 2000;
    const t = window.setTimeout(() => {
      if (!deleting && len === word.length) setDeleting(true);
      else if (deleting && len === 0) {
        setDeleting(false);
        setI((v) => v + 1);
      } else setLen((v) => v + (deleting ? -1 : 1));
    }, delay);
    return () => window.clearTimeout(t);
  }, [len, deleting, word, reduce, words.length]);

  if (reduce) return <span className={className}>{words[0]}</span>;
  return (
    <span className={className}>
      <span className="sr-only">{words.join(", ")}</span>
      <span aria-hidden="true">
        {word.slice(0, len)}
        <span className="ml-0.5 inline-block h-[1em] w-[2px] translate-y-[0.15em] animate-blink bg-accent" />
      </span>
    </span>
  );
}
