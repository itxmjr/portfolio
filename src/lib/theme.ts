export const accents = ["violet", "cyan", "neon"] as const;
export type Accent = (typeof accents)[number];

export const backgrounds = ["neural", "grid", "none"] as const;
export type Background = (typeof backgrounds)[number];

export const isAccent = (v: unknown): v is Accent => typeof v === "string" && (accents as readonly string[]).includes(v);

// Hex mirrors of the CSS tokens for places that cannot read CSS variables (viewport, manifest, OG image).
export const palette = {
  light: { bg: "#f2f3f5", fg: "#0d0f14" },
  dark: { bg: "#06070a", fg: "#f2f4f8" },
  accent: {
    violet: { light: "#7c3aed", dark: "#a78bfa", on: "#ffffff" },
    cyan: { light: "#06c8f0", dark: "#22d3ee", on: "#03141a" },
    neon: { light: "#00e070", dark: "#00ff7f", on: "#03140b" },
  },
} as const;
