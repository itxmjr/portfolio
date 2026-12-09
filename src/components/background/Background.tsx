import type { Background as BackgroundKind } from "@/lib/theme";
import { NeuralField } from "./NeuralField";

// Site-wide backdrop, chosen in admin settings.
export function Background({ kind }: { kind: BackgroundKind }) {
  if (kind === "neural") return <NeuralField className="fixed inset-0 z-0" />;
  if (kind === "grid")
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 opacity-60 [background-image:linear-gradient(to_right,color-mix(in_oklab,var(--fg)_6%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_oklab,var(--fg)_6%,transparent)_1px,transparent_1px)] [background-size:44px_44px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_85%)]"
      />
    );
  return null;
}
