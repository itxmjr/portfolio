import type { NextConfig } from "next";

const supabase = process.env.NEXT_PUBLIC_SUPABASE_URL ? new URL(process.env.NEXT_PUBLIC_SUPABASE_URL) : undefined;
const localSupabase = supabase && ["127.0.0.1", "localhost"].includes(supabase.hostname);

const nextConfig: NextConfig = {
  cacheComponents: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 60 * 60 * 24 * 30,
    remotePatterns: supabase
      ? [{ protocol: supabase.protocol.replace(":", "") as "http" | "https", hostname: supabase.hostname, port: supabase.port, pathname: "/storage/v1/object/public/**" }]
      : [],
    // Only for a local Supabase during development.
    dangerouslyAllowLocalIP: Boolean(localSupabase),
  },
  // Project slugs follow the GitHub repo names (renamed 2026-11); old case-study URLs keep working.
  async redirects() {
    const renamed: Record<string, string> = {
      "llm-from-scratch": "minilm",
      "ai-music-generator": "mymusicgen",
      "knowledge-assistant": "askfaq",
      "exploratory-data-analysis": "iriseda",
    };
    return Object.entries(renamed).map(([from, to]) => ({ source: `/projects/${from}`, destination: `/projects/${to}`, permanent: true }));
  },
  experimental: {
    optimizePackageImports: ["motion", "simple-icons"],
  },
};

export default nextConfig;
