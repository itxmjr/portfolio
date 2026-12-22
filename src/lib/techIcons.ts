import {
  siAnthropic, siClaude, siCplusplus, siDocker, siFastapi, siGit, siGithub, siGnubash, siGooglegemini, siHuggingface,
  siJavascript, siJupyter, siKotlin, siLangchain, siLanggraph, siMarkdown, siMongodb, siN8n, siNextdotjs, siNodedotjs, siNumpy,
  siNvidia, siOllama, siOpencv, siPandas, siPlotly, siPostgresql, siPython, siPytorch, siReact, siRedis, siScikitlearn,
  siStreamlit, siSupabase, siTailwindcss, siTensorflow, siTypescript, siVercel,
} from "simple-icons";
import type { IconName } from "@/components/ui/Icon";

export type TechIcon = { kind: "brand"; path: string } | { kind: "glyph"; name: IconName };

const brand = (icon: { path: string }): TechIcon => ({ kind: "brand", path: icon.path });
const glyph = (name: IconName): TechIcon => ({ kind: "glyph", name });

// First keyword contained in the lowercased tech name wins, so order matters.
const rules: readonly [string, TechIcon][] = [
  ["next.js", brand(siNextdotjs)],
  ["kotlin", brand(siKotlin)],
  ["react", brand(siReact)],
  ["typescript", brand(siTypescript)],
  ["javascript", brand(siJavascript)],
  ["python", brand(siPython)],
  ["pytorch", brand(siPytorch)],
  ["tensorflow", brand(siTensorflow)],
  ["tailwind", brand(siTailwindcss)],
  ["fastapi", brand(siFastapi)],
  ["node", brand(siNodedotjs)],
  ["postgres", brand(siPostgresql)],
  ["supabase", brand(siSupabase)],
  ["mongodb", brand(siMongodb)],
  ["redis", brand(siRedis)],
  ["langgraph", brand(siLanggraph)],
  ["langchain", brand(siLangchain)],
  ["hugging", brand(siHuggingface)],
  ["ollama", brand(siOllama)],
  ["n8n", brand(siN8n)],
  ["claude", brand(siClaude)],
  ["anthropic", brand(siAnthropic)],
  ["gemini", brand(siGooglegemini)],
  ["cuda", brand(siNvidia)],
  ["numpy", brand(siNumpy)],
  ["pandas", brand(siPandas)],
  ["scikit", brand(siScikitlearn)],
  ["opencv", brand(siOpencv)],
  ["computer vision", brand(siOpencv)],
  ["jupyter", brand(siJupyter)],
  ["streamlit", brand(siStreamlit)],
  ["plotly", brand(siPlotly)],
  ["matplotlib", glyph("scan")],
  ["seaborn", glyph("scan")],
  ["docker", brand(siDocker)],
  ["vercel", brand(siVercel)],
  ["github", brand(siGithub)],
  ["git", brand(siGit)],
  ["bash", brand(siGnubash)],
  ["c++", brand(siCplusplus)],
  ["markdown", brand(siMarkdown)],
  ["llm", glyph("spark")],
  ["transformer", glyph("spark")],
  ["rag", glyph("database")],
  ["vector", glyph("database")],
  ["embedding", glyph("database")],
  ["sql", glyph("database")],
  ["agent", glyph("connect")],
  ["prompt", glyph("code")],
  ["fine-tun", glyph("loop")],
  ["nlp", glyph("scan")],
  ["nltk", glyph("scan")],
  ["yolo", glyph("scan")],
  ["openai", glyph("bolt")],
  ["tone.js", glyph("loop")],
  ["gtts", glyph("loop")],
  ["yfinance", glyph("loop")],
  ["cnn", glyph("layers")],
  ["lstm", glyph("layers")],
  ["diffusion", glyph("layers")],
  ["transfer", glyph("layers")],
];

export function techIcon(name: string): TechIcon {
  const key = name.toLowerCase();
  return rules.find(([k]) => key.includes(k))?.[1] ?? glyph("layers");
}
