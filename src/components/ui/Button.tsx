"use client";

import Link from "next/link";
import type { AnchorHTMLAttributes } from "react";
import { cn } from "@/lib/cn";
import { Icon, type IconName } from "./Icon";
import { Magnetic } from "./Magnetic";

type Variant = "primary" | "secondary" | "on-accent" | "on-panel";

interface ButtonProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "children" | "href"> {
  href: string;
  children: string;
  variant?: Variant;
  icon?: IconName;
  size?: "md" | "sm";
}

// Fill sweeps up with a curved edge, the label rolls, the badge turns 45°.
const variants: Record<Variant, { root: string; sweep: string; badge: string }> = {
  primary: { root: "bg-accent text-on-accent hover:text-bg", sweep: "bg-fg", badge: "bg-fg text-bg group-hover:bg-accent group-hover:text-on-accent" },
  secondary: { root: "border-[1.5px] border-fg text-fg hover:text-bg", sweep: "bg-fg", badge: "bg-fg text-bg group-hover:bg-bg group-hover:text-fg" },
  "on-accent": { root: "bg-fg text-bg hover:text-fg", sweep: "bg-bg", badge: "bg-accent text-on-accent group-hover:bg-fg group-hover:text-bg" },
  "on-panel": { root: "bg-accent text-on-accent hover:text-panel", sweep: "bg-on-panel", badge: "bg-panel text-accent" },
};

export function Button({ href, children, variant = "primary", icon = "arrowUpRight", size = "md", className, ...rest }: ButtonProps) {
  const v = variants[variant];
  const external = /^https?:/.test(href);
  const classes = cn(
    "group relative isolate inline-flex items-center overflow-hidden whitespace-nowrap rounded-full font-sans font-condensed font-extrabold uppercase tracking-[0.02em]",
    "transition-colors duration-500 ease-snap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-fg active:scale-[0.97]",
    size === "md"
      ? "min-h-12 gap-2.5 py-1.5 pl-4 pr-1.5 text-[0.9375rem] sm:min-h-14 sm:gap-4 sm:py-2 sm:pl-7 sm:pr-2 sm:text-[1.0625rem]"
      : "min-h-11 gap-3 py-1.5 pl-5 pr-1.5 text-[0.9375rem]",
    v.root,
  );
  const inner = (
    <>
      <span
        aria-hidden="true"
        className={cn(
          "absolute inset-0 -z-10 translate-y-full rounded-t-[50%] transition-[translate,border-radius] duration-500 ease-snap group-hover:translate-y-0 group-hover:rounded-none",
          v.sweep,
        )}
      />
      <span className="relative block overflow-hidden">
        <span className="block transition-transform duration-500 ease-snap group-hover:-translate-y-full">{children}</span>
        <span aria-hidden="true" className="absolute inset-0 block translate-y-full transition-transform duration-500 ease-snap group-hover:translate-y-0">
          {children}
        </span>
      </span>
      <span
        className={cn(
          "grid place-items-center rounded-full transition-[background-color,color,rotate] duration-500 ease-snap group-hover:rotate-45",
          size === "md" ? "size-9 sm:size-10" : "size-8",
          v.badge,
        )}
      >
        <Icon name={icon} className="size-4" />
      </span>
    </>
  );
  return (
    <Magnetic className={className}>
      {external ? (
        <a href={href} target="_blank" rel="noopener noreferrer" className={classes} {...rest}>
          {inner}
        </a>
      ) : (
        <Link href={href} className={classes} {...rest}>
          {inner}
        </Link>
      )}
    </Magnetic>
  );
}
