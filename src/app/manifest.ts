import type { MetadataRoute } from "next";
import { palette } from "@/lib/theme";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "M Jawad ur Rehman · AI Full-Stack Engineer & Co-founder of InferaCode",
    short_name: "MJR",
    start_url: "/",
    display: "standalone",
    background_color: palette.dark.bg,
    theme_color: palette.dark.bg,
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
