"use client";

import { useEffect, useRef } from "react";

const stackUpper = [
  { name: "Python", mark: "Py", category: "Language", color: "#e3a23a" },
  { name: "React", mark: "Re", category: "Frontend", color: "#61dafb" },
  { name: "TypeScript", mark: "TS", category: "Language", color: "#7eb6ff" },
  { name: "Next.js", mark: "Nx", category: "Frontend", color: "#e7f6f1" },
  { name: "Testing", mark: "QA", category: "Quality", color: "#8ee8df" },
] as const;

const stackLower = [
  { name: "SQL", mark: "SQL", category: "Data", color: "#7eb6ff" },
  { name: "Git", mark: "Git", category: "Delivery", color: "#e36a3a" },
  { name: "APIs", mark: "API", category: "Backend", color: "#0d8f84" },
  { name: "Cloud", mark: "Cl", category: "Cloud", color: "#8ee8df" },
] as const;

const LOOPS = 2;
const SPEED = 0.028;

function wrap(value: number) {
  return ((value % 1) + 1) % 1;
}

function place(u: number, row: "top" | "base") {
  const t = u - 0.5;
  const x = t * 112;
  const bow = t * t * (row === "top" ? 64 : 86);
  const y = (row === "top" ? 22 : 58) + bow;
  return {
    x,
    y,
    rotate: t * 30,
    opacity: Math.max(0.1, 1 - Math.abs(t) * 1.9),
    scale: 0.76 + (1 - Math.abs(t)) * 0.24,
    dist: Math.abs(t),
  };
}

function looped<T>(list: readonly T[]) {
  return Array.from({ length: list.length * LOOPS }, (_, index) => ({
    tile: list[index % list.length],
    index,
    count: list.length * LOOPS,
    loop: Math.floor(index / list.length),
  }));
}

export function StackOrbit() {
  const stage = useRef<HTMLDivElement>(null);
  const paused = useRef(false);
  const offset = useRef(0);

  useEffect(() => {
    const root = stage.current;
    if (!root) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const narrow = window.matchMedia("(max-width: 900px)");
    const nodes = [...root.querySelectorAll<HTMLElement>("[data-orbit]")];
    let last = performance.now();
    let frame = 0;

    const paint = () => {
      let bestTop: HTMLElement | null = null;
      let bestBase: HTMLElement | null = null;
      let topDist = 1;
      let baseDist = 1;

      for (const node of nodes) {
        const index = Number(node.dataset.index);
        const count = Number(node.dataset.count);
        const row = node.dataset.row === "base" ? "base" : "top";
        const point = place(wrap(index / count + offset.current), row);
        node.style.left = `calc(50% + ${point.x}%)`;
        node.style.top = `${point.y}%`;
        node.style.opacity = String(point.opacity);
        node.style.transform = `translate(-50%, -50%) rotate(${point.rotate}deg) scale(${point.scale})`;
        node.style.zIndex = point.dist < 0.09 ? "3" : "1";
        node.classList.remove("is-hot");
        if (row === "top" && point.dist < topDist) {
          topDist = point.dist;
          bestTop = node;
        }
        if (row === "base" && point.dist < baseDist) {
          baseDist = point.dist;
          bestBase = node;
        }
      }

      bestTop?.classList.add("is-hot");
      bestBase?.classList.add("is-hot");
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!paused.current && !motion.matches && !narrow.matches) {
        offset.current = wrap(offset.current + dt * SPEED);
      }
      if (!narrow.matches) {
        paint();
      }
      frame = window.requestAnimationFrame(tick);
    };

    paint();
    frame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
  }, []);

  return (
    <div
      className="sv-sky"
      ref={stage}
      onMouseEnter={() => {
        paused.current = true;
      }}
      onMouseLeave={() => {
        paused.current = false;
      }}
    >
      <svg viewBox="0 0 1200 280" aria-hidden="true">
        <path d="M40,70 Q600,210 1160,70" fill="none" stroke="rgba(255,255,255,0.22)" strokeDasharray="2 10" />
        <path d="M80,150 Q600,250 1120,150" fill="none" stroke="rgba(255,255,255,0.12)" strokeDasharray="2 10" />
      </svg>
      <span className="sv-sky-link" aria-hidden="true" />
      {looped(stackUpper).map((item) => (
        <button
          key={`top-${item.index}`}
          type="button"
          data-orbit=""
          data-row="top"
          data-index={item.index}
          data-count={item.count}
          data-loop={item.loop}
        >
          <span className="sv-tile-mark" style={{ color: item.tile.color }}>
            {item.tile.mark}
          </span>
          <span className="sv-tile-copy">
            <b>{item.tile.name}</b>
            <small>{item.tile.category}</small>
          </span>
        </button>
      ))}
      {looped(stackLower).map((item) => (
        <button
          key={`base-${item.index}`}
          type="button"
          data-orbit=""
          data-row="base"
          data-index={item.index}
          data-count={item.count}
          data-loop={item.loop}
        >
          <span className="sv-tile-mark" style={{ color: item.tile.color }}>
            {item.tile.mark}
          </span>
          <span className="sv-tile-copy">
            <b>{item.tile.name}</b>
            <small>{item.tile.category}</small>
          </span>
        </button>
      ))}
    </div>
  );
}
