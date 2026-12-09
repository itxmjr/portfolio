"use client";

import { useEffect, useImperativeHandle, useRef, useState, type KeyboardEvent, type Ref } from "react";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { terminalCopy } from "@/lib/content/copy";
import { complete, run, type Effect, type Line, type TerminalData, type Tone } from "@/lib/terminal";
import { cn } from "@/lib/cn";

const toneClass: Record<Tone, string> = {
  muted: "text-on-panel/45",
  accent: "text-accent",
  ok: "text-emerald-400",
  warn: "text-amber-300",
  err: "text-rose-400",
  bold: "font-bold text-on-panel",
};

type Entry = { kind: "out"; line: Line } | { kind: "cmd"; text: string };

export interface TerminalHandle {
  exec: (command: string) => void;
}

interface TerminalProps {
  ref?: Ref<TerminalHandle>;
  data: TerminalData;
  boot?: Line[];
  intro?: Line[];
  onExit?: () => void;
  onNavigate?: () => void;
  autoFocus?: boolean;
  className?: string;
  bodyClassName?: string;
  footer?: React.ReactNode;
}

export function setAccent(value: string) {
  document.documentElement.dataset.accent = value;
  try {
    sessionStorage.setItem("accent-preview", value);
  } catch {}
}

// v1's interactive terminal, rebuilt: boot sequence, history (↑/↓), Tab completion, click-to-focus.
export function Terminal({ ref, data, boot, intro, onExit, onNavigate, autoFocus = false, className, bodyClassName, footer }: TerminalProps) {
  const router = useRouter();
  const { setTheme } = useTheme();
  const [entries, setEntries] = useState<Entry[]>(() => (boot ? [] : (intro ?? []).map((line) => ({ kind: "out", line }))));
  const [booting, setBooting] = useState(!!boot);
  const [value, setValue] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [cursor, setCursor] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

  // Boot: print lines one by one, then hand over the prompt.
  useEffect(() => {
    if (!boot) return;
    let i = 0;
    let t = 0;
    const next = () => {
      if (i >= boot.length) {
        setBooting(false);
        return;
      }
      const line = boot[i++];
      setEntries((e) => [...e, { kind: "out", line }]);
      t = window.setTimeout(next, 120 + Math.random() * 160);
    };
    t = window.setTimeout(next, 250);
    return () => window.clearTimeout(t);
  }, [boot]);

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight });
  }, [entries]);

  useEffect(() => {
    if (booting || !autoFocus) return;
    inputRef.current?.focus({ preventScroll: true });
    // Typing anywhere goes to the prompt while this terminal owns the screen.
    const onKey = (e: globalThis.KeyboardEvent) => {
      const el = document.activeElement;
      if (el === inputRef.current || e.metaKey || e.ctrlKey || e.altKey || e.key.length !== 1) return;
      if (el && el !== document.body && el.closest("input, textarea, select, button, a")) return;
      inputRef.current?.focus({ preventScroll: true });
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [booting, autoFocus]);

  const apply = (effect?: Effect) => {
    if (!effect) return;
    if (effect.type === "clear") setEntries([]);
    else if (effect.type === "theme") setTheme(effect.value);
    else if (effect.type === "accent") setAccent(effect.value);
    else if (effect.type === "exit") onExit?.();
    else if (effect.type === "navigate") {
      window.setTimeout(() => {
        if (effect.external) window.open(effect.href, "_blank", "noopener,noreferrer");
        else {
          onNavigate?.();
          if (effect.href.startsWith("/#")) {
            if (location.pathname === "/") document.getElementById(effect.href.slice(2))?.scrollIntoView({ behavior: "smooth" });
            else router.push(effect.href);
          } else router.push(effect.href);
        }
      }, 450);
    }
  };

  const execute = (cmd: string) => {
    const { lines, effect } = run(cmd, data);
    setEntries((e) => (effect?.type === "clear" ? [] : [...e, { kind: "cmd", text: cmd }, ...lines.map((line) => ({ kind: "out" as const, line }))]));
    if (cmd.trim()) setHistory((h) => [cmd, ...h].slice(0, 50));
    setCursor(-1);
    setValue("");
    apply(effect);
  };
  const submit = () => execute(value);

  useImperativeHandle(ref, () => ({ exec: (command: string) => execute(command) }));

  const onKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      if (!value.trim() && onExit) return onExit();
      submit();
    } else if (e.key === "Tab") {
      e.preventDefault();
      const c = complete(value, data);
      if (c) setValue(c);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const n = Math.min(cursor + 1, history.length - 1);
      if (n >= 0) {
        setCursor(n);
        setValue(history[n]);
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      const n = cursor - 1;
      setCursor(n);
      setValue(n >= 0 ? history[n] : "");
    } else if (e.key === "l" && e.ctrlKey) {
      e.preventDefault();
      setEntries([]);
    }
  };

  return (
    <div
      onClick={() => inputRef.current?.focus({ preventScroll: true })}
      className={cn("flex flex-col overflow-hidden rounded-card border border-panel-line bg-panel font-mono text-[13px] text-on-panel shadow-2xl shadow-black/20 sm:text-sm", className)}
    >
      <div className="flex items-center gap-3 border-b border-panel-line px-4 py-3">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="size-3 rounded-full bg-[#ff5f57]" />
          <span className="size-3 rounded-full bg-[#febc2e]" />
          <span className="size-3 rounded-full bg-[#28c840]" />
        </span>
        <span className="flex-1 text-center text-xs text-on-panel/50">{terminalCopy.title}</span>
        <span className="flex items-center gap-1.5 text-[11px] text-on-panel/50">
          <span className="size-1.5 animate-pulse rounded-full bg-accent" />
          live
        </span>
      </div>
      <div ref={bodyRef} role="log" aria-live="polite" className={cn("min-h-0 flex-1 overflow-y-auto px-4 py-4 leading-relaxed sm:px-5", bodyClassName)}>
        {entries.map((entry, i) =>
          entry.kind === "cmd" ? (
            <p key={i} className="mt-2 break-words first:mt-0">
              <span className="text-accent">{terminalCopy.prompt}</span> {entry.text}
            </p>
          ) : (
            <p key={i} className="min-h-[1.5em] whitespace-pre-wrap break-words">
              {entry.line.map((seg, j) =>
                seg.href ? (
                  <a key={j} href={seg.href} target={seg.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className={cn("underline decoration-current/30 underline-offset-2 hover:decoration-current", seg.tone && toneClass[seg.tone])}>
                    {seg.text}
                  </a>
                ) : (
                  <span key={j} className={seg.tone && toneClass[seg.tone]}>
                    {seg.text}
                  </span>
                ),
              )}
            </p>
          ),
        )}
        {booting ? (
          <span aria-hidden="true" className="inline-block h-4 w-2 animate-blink bg-on-panel/70 align-middle" />
        ) : (
          <label className="mt-2 flex items-center gap-2">
            <span className="shrink-0 text-accent">{terminalCopy.prompt}</span>
            <span className="sr-only">Terminal command</span>
            <input
              ref={inputRef}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onKeyDown={onKey}
              spellCheck={false}
              autoCapitalize="off"
              autoComplete="off"
              autoCorrect="off"
              placeholder={terminalCopy.placeholder}
              className="min-w-0 flex-1 bg-transparent caret-accent outline-none placeholder:text-on-panel/25"
            />
          </label>
        )}
        {!booting && footer}
      </div>
    </div>
  );
}
