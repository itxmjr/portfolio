"use client";

import { useRef } from "react";
import type { TerminalData } from "@/lib/terminal";
import { terminalCopy } from "@/lib/content/copy";
import { Reveal } from "@/components/ui/Reveal";
import { Terminal, type TerminalHandle } from "./Terminal";

const intro = [
  [{ text: "Welcome to MJR Terminal v3.0", tone: "bold" as const }],
  [{ text: "Interactive portfolio explorer. Type ", tone: "muted" as const }, { text: "help", tone: "accent" as const }, { text: " or pick a command.", tone: "muted" as const }],
];

const suggestions = ["whoami", "inferacode", "projects", "skills", "experience", "hackathons", "accent neon", "theme dark", "sudo hire-me"];

// Command chips on the left drive the live terminal on the right.
export function TerminalPlayground({ data, hint }: { data: TerminalData; hint: string }) {
  const term = useRef<TerminalHandle>(null);
  return (
    <div className="grid grid-cols-12 gap-x-8 gap-y-8">
      <Reveal className="col-span-12 lg:col-span-4">
        <p className="max-w-[34ch] text-lead">{terminalCopy.lead}</p>
        <ul className="mt-6 flex flex-wrap gap-2">
          {suggestions.map((cmd) => (
            <li key={cmd}>
              <button
                type="button"
                onClick={() => term.current?.exec(cmd)}
                className="rounded-full border border-line bg-surface px-3.5 py-2 font-mono text-sm transition-[background-color,color,border-color,translate] duration-300 hover:-translate-y-0.5 hover:border-fg hover:bg-fg hover:text-bg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fg"
              >
                <span className="text-accent-ink">$</span> {cmd}
              </button>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-muted">{hint}</p>
      </Reveal>
      <Reveal delay={0.1} className="col-span-12 lg:col-span-8">
        <Terminal ref={term} data={data} intro={intro} className="h-[26rem] md:h-[28rem]" />
      </Reveal>
    </div>
  );
}
