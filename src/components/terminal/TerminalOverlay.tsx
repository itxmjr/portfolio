"use client";

import { useEffect, useState } from "react";
import { terminalCopy } from "@/lib/content/copy";
import type { TerminalData } from "@/lib/terminal";
import { Icon } from "@/components/ui/Icon";
import { Modal } from "@/components/ui/Modal";
import { Terminal } from "./Terminal";

const intro = [[{ text: "Quick terminal — type ", tone: "muted" as const }, { text: "help", tone: "accent" as const }, { text: ", Esc to close.", tone: "muted" as const }]];

// Backtick (`) anywhere opens a terminal overlay; a small launcher sits bottom-left.
export function TerminalOverlay({ data }: { data: TerminalData }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement;
      if (el.closest("input, textarea, select, [contenteditable=true]")) return;
      if (e.key === "`" && !e.metaKey && !e.ctrlKey && !e.altKey && document.documentElement.dataset.splash !== "on") {
        e.preventDefault();
        setOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={terminalCopy.hint}
        title={terminalCopy.hint}
        className="fixed bottom-5 left-5 z-80 hidden size-12 place-items-center rounded-full border border-line bg-surface/85 text-fg shadow-lg shadow-fg/10 backdrop-blur-md transition-[background-color,color,scale] duration-300 hover:scale-105 hover:bg-fg hover:text-bg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-fg md:bottom-8 md:left-8 md:grid"
      >
        <Icon name="terminal" className="size-5" />
      </button>
      <Modal open={open} onClose={() => setOpen(false)} label={terminalCopy.title} closeLabel={terminalCopy.overlayClose} className="border-panel-line bg-panel [&>div]:p-0">
        <Terminal data={data} intro={intro} autoFocus onNavigate={() => setOpen(false)} className="h-[min(36rem,80svh)] rounded-none border-0 shadow-none" />
      </Modal>
    </>
  );
}
