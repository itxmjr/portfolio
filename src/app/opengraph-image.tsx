import { ImageResponse } from "next/og";
import { getContent } from "@/lib/content/queries";
import { palette } from "@/lib/theme";

export const alt = "M Jawad ur Rehman — AI Full-Stack Engineer & Co-founder of InferaCode";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Share card: name, headline and the crossing accent bands from the hero.
export default async function Image() {
  const { profile, settings } = await getContent();
  const accent = palette.accent[settings.accent];
  const { bg, fg } = palette.dark;
  const band = settings.band.slice(0, 4).join("  ·  ");
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: bg, color: fg, padding: "64px 72px", position: "relative", overflow: "hidden" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 26 }}>
          <div style={{ width: 14, height: 14, borderRadius: 999, background: "#1f9d55" }} />
          {profile.availability}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 132, fontWeight: 800, letterSpacing: -6, lineHeight: 0.95, display: "flex" }}>
            {`M ${profile.firstName}`}
            <span style={{ color: accent.dark }}>.</span>
          </div>
          <div style={{ fontSize: 44, marginTop: 18, color: "#98a1b1" }}>{profile.headline}</div>
        </div>
        <div style={{ position: "absolute", left: -40, right: -40, bottom: 40, height: 64, background: accent.dark, color: accent.on, transform: "rotate(-2deg)", display: "flex", alignItems: "center", fontSize: 30, fontWeight: 800, paddingLeft: 80 }}>
          {band}
        </div>
      </div>
    ),
    size,
  );
}
