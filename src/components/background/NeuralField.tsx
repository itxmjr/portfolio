"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/cn";

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  glow: number; // 0..1, decays; set by pointer proximity and passing pulses
}

interface Pulse {
  from: number;
  to: number;
  t: number; // 0..1 along the link
  hops: number;
}

const LINK = 150; // px: max link length
const POINTER = 190; // px: pointer influence radius
const MAX_PULSES = 14;

function rgb(hex: string): [number, number, number] {
  const h = hex.replace("#", "").trim();
  const v = h.length === 3 ? h.split("").map((c) => c + c).join("") : h;
  const n = parseInt(v || "000000", 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

// Seeded PRNG so the field looks the same on every visit (no layout "shuffle" between theme switches).
function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* A quiet neural network behind the page: drifting nodes, proximity links, nodes that wake
   under the cursor and accent "signals" that hop node to node. Colours come from CSS tokens
   and are re-read whenever the theme or accent changes. Static under reduced motion. */
export function NeuralField({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const root = document.documentElement;

    let fg: [number, number, number] = [0, 0, 0];
    let accent: [number, number, number] = [124, 58, 237];
    let dark = false;
    const readColors = () => {
      const cs = getComputedStyle(root);
      fg = rgb(cs.getPropertyValue("--fg"));
      accent = rgb(cs.getPropertyValue("--accent"));
      dark = root.dataset.theme === "dark";
    };
    readColors();

    let w = 0;
    let h = 0;
    let dpr = 1;
    let nodes: Node[] = [];
    const pulses: Pulse[] = [];
    const pointer = { x: -9999, y: -9999, active: false };

    const build = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const rand = mulberry32(20260101);
      const count = Math.round(Math.min(120, Math.max(36, (w * h) / (coarse ? 22000 : 13000))));
      nodes = Array.from({ length: count }, () => ({
        x: rand() * w,
        y: rand() * h,
        vx: (rand() - 0.5) * 0.18,
        vy: (rand() - 0.5) * 0.18,
        r: 1 + rand() * 1.4,
        glow: 0,
      }));
      pulses.length = 0;
    };

    const neighbours = (i: number) => {
      const a = nodes[i];
      const out: number[] = [];
      for (let j = 0; j < nodes.length; j++) {
        if (j === i) continue;
        const dx = nodes[j].x - a.x;
        const dy = nodes[j].y - a.y;
        if (dx * dx + dy * dy < LINK * LINK) out.push(j);
      }
      return out;
    };

    const spawnPulse = (from: number, hops = 0) => {
      if (pulses.length >= MAX_PULSES) return;
      const n = neighbours(from);
      if (!n.length) return;
      pulses.push({ from, to: n[Math.floor(Math.random() * n.length)], t: 0, hops });
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const [fr, fgG, fb] = fg;
      const [ar, ag, ab] = accent;
      const baseLine = dark ? 0.085 : 0.07;
      const baseNode = dark ? 0.32 : 0.26;

      // links
      ctx.lineWidth = 1;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          if (d2 > LINK * LINK) continue;
          const k = 1 - Math.sqrt(d2) / LINK;
          const g = Math.max(a.glow, b.glow);
          if (g > 0.02) {
            ctx.strokeStyle = `rgba(${ar},${ag},${ab},${(k * (baseLine + g * 0.45)).toFixed(3)})`;
          } else {
            ctx.strokeStyle = `rgba(${fr},${fgG},${fb},${(k * baseLine).toFixed(3)})`;
          }
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      // nodes
      for (const n of nodes) {
        if (n.glow > 0.02) {
          ctx.fillStyle = `rgba(${ar},${ag},${ab},${(0.15 * n.glow).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.r + 6 * n.glow, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = `rgba(${ar},${ag},${ab},${(0.5 + 0.5 * n.glow).toFixed(3)})`;
        } else {
          ctx.fillStyle = `rgba(${fr},${fgG},${fb},${baseNode})`;
        }
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // signals
      for (const p of pulses) {
        const a = nodes[p.from];
        const b = nodes[p.to];
        const x = a.x + (b.x - a.x) * p.t;
        const y = a.y + (b.y - a.y) * p.t;
        ctx.fillStyle = `rgba(${ar},${ag},${ab},0.25)`;
        ctx.beginPath();
        ctx.arc(x, y, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = `rgba(${ar},${ag},${ab},0.95)`;
        ctx.beginPath();
        ctx.arc(x, y, 1.8, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    let last = performance.now();
    let spawnClock = 0;
    let raf = 0;

    const step = (now: number) => {
      const dt = Math.min(48, now - last) / 16.67; // in "frames"
      last = now;

      for (const n of nodes) {
        n.x += n.vx * dt;
        n.y += n.vy * dt;
        if (n.x < -20) n.x = w + 20;
        else if (n.x > w + 20) n.x = -20;
        if (n.y < -20) n.y = h + 20;
        else if (n.y > h + 20) n.y = -20;

        let target = 0;
        if (pointer.active) {
          const dx = n.x - pointer.x;
          const dy = n.y - pointer.y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < POINTER) target = 1 - d / POINTER;
        }
        n.glow += (Math.max(target, n.glow * 0.985) - n.glow) * 0.12 * dt;
      }

      // pulses travel and hop onward a few times, waking each node they pass through
      for (let i = pulses.length - 1; i >= 0; i--) {
        const p = pulses[i];
        p.t += 0.022 * dt;
        if (p.t >= 1) {
          nodes[p.to].glow = Math.min(1, nodes[p.to].glow + 0.7);
          pulses.splice(i, 1);
          if (p.hops < 5 && Math.random() < 0.8) spawnPulse(p.to, p.hops + 1);
        }
      }

      spawnClock += dt;
      if (spawnClock > (pointer.active ? 26 : 70)) {
        spawnClock = 0;
        let origin = Math.floor(Math.random() * nodes.length);
        if (pointer.active) {
          let best = Infinity;
          nodes.forEach((n, i) => {
            const d = (n.x - pointer.x) ** 2 + (n.y - pointer.y) ** 2;
            if (d < best) {
              best = d;
              origin = i;
            }
          });
        }
        spawnPulse(origin);
      }

      draw();
      raf = requestAnimationFrame(step);
    };

    const start = () => {
      cancelAnimationFrame(raf);
      if (reduce) {
        draw();
        return;
      }
      last = performance.now();
      raf = requestAnimationFrame(step);
    };

    const onPointer = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };
    const onLeave = () => {
      pointer.active = false;
    };
    const onVisibility = () => {
      if (document.hidden) cancelAnimationFrame(raf);
      else start();
    };

    build();
    start();

    let resizeTimer = 0;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        build();
        if (reduce) draw();
      }, 150);
    };

    const mo = new MutationObserver(() => {
      readColors();
      if (reduce) draw();
    });
    mo.observe(root, { attributes: true, attributeFilter: ["data-theme", "data-accent", "class", "style"] });

    window.addEventListener("resize", onResize);
    window.addEventListener("pointermove", onPointer, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      cancelAnimationFrame(raf);
      mo.disconnect();
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointer);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className={cn("pointer-events-none", className)} />;
}
