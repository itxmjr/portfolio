import type { SocialItem } from "@/lib/content/links";
import { cn } from "@/lib/cn";
import { Icon } from "./Icon";
import { Magnetic } from "./Magnetic";

interface SocialLinksProps {
  items: SocialItem[];
  className?: string;
  inverted?: boolean;
  size?: "md" | "sm";
}

export function SocialLinks({ items, className, inverted = false, size = "md" }: SocialLinksProps) {
  return (
    <ul className={cn("flex flex-wrap", size === "sm" ? "gap-1 sm:gap-1.5" : "gap-3", className)}>
      {items.map(({ name, href, label }) => (
        <li key={name}>
          <Magnetic strength={0.4}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className={cn(
                size === "sm" ? "size-8 sm:size-9" : "size-12",
                "inline-flex items-center justify-center rounded-full border-[1.5px] transition-[background-color,color,border-color] duration-300 focus-visible:outline-2 focus-visible:outline-offset-4",
                inverted
                  ? "border-on-panel/30 text-on-panel hover:border-accent hover:bg-accent hover:text-on-accent focus-visible:outline-on-panel"
                  : "border-fg/25 text-fg hover:border-fg hover:bg-fg hover:text-bg focus-visible:outline-fg",
              )}
            >
              <Icon name={name} className={size === "sm" ? "size-3.5" : "size-4.5"} />
            </a>
          </Magnetic>
        </li>
      ))}
    </ul>
  );
}
