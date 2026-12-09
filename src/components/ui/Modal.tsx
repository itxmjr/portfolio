"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Icon } from "./Icon";

interface ModalProps {
  open: boolean;
  onClose: () => void;
  label: string;
  closeLabel: string;
  children: ReactNode;
  className?: string;
}

// Native <dialog>: real focus trapping, Escape to close, inert page behind. Backdrop click closes.
export function Modal({ open, onClose, label, closeLabel, children, className }: ModalProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-label={label}
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className={cn(
        "m-auto max-h-[92svh] w-[min(64rem,94vw)] overflow-hidden rounded-card border border-line bg-surface p-0 text-fg shadow-2xl",
        "backdrop:bg-black/75 backdrop:backdrop-blur-md open:animate-fade-up [--rise:16px]",
        className,
      )}
    >
      {open && (
        <div className="relative max-h-[92svh] overflow-y-auto p-4 sm:p-6">
          <button
            type="button"
            onClick={onClose}
            aria-label={closeLabel}
            className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-full border border-line bg-surface/90 backdrop-blur transition-colors hover:bg-fg hover:text-bg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fg sm:right-6 sm:top-6"
          >
            <Icon name="close" className="size-4" />
          </button>
          {children}
        </div>
      )}
    </dialog>
  );
}
