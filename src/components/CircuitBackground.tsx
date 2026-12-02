"use client";

import { useEffect, useRef } from "react";

/**
 * Animated hero background: faint circuit-board traces with pulses of
 * "current" travelling along them. Follows the light/dark theme,
 * pauses when off-screen, and stays still for users who prefer less motion.
 */

type Point = { x: number; y: number };
type Trace = { points: Point[]; length: number; pos: number; speed: number; delay: number };

const GRID = 40;
const DIRS: Point[] = [
  { x: 1, y: 0 },
  { x: 0, y: 1 },
  { x: -1, y: 0 },
  { x: 0, y: -1 },
];

function buildTraces(cols: number, rows: number, count: number): Trace[] {
  const traces: Trace[] = [];
  for (let t = 0; t < count; t++) {
    let x = Math.floor(Math.random() * cols);
    let y = Math.floor(Math.random() * rows);
    let dir = Math.floor(Math.random() * 4);
    const pts: Point[] = [{ x: x * GRID, y: y * GRID }];
    const steps = 6 + Math.floor(Math.random() * 12);
    for (let s = 0; s < steps; s++) {
      if (Math.random() < 0.3) dir = (dir + (Math.random() < 0.5 ? 1 : 3)) % 4; // turn 90°
      const nx = x + DIRS[dir].x;
      const ny = y + DIRS[dir].y;
      if (nx < 0 || ny < 0 || nx > cols || ny > rows) break;
      x = nx;
      y = ny;
      pts.push({ x: x * GRID, y: y * GRID });
    }
    if (pts.length < 3) continue;
    // merge straight runs into corners only
    const simplified = pts.filter((p, i) => {
      if (i === 0 || i === pts.length - 1) return true;
      const a = pts[i - 1];
      const b = pts[i + 1];
      return !((a.x === p.x && p.x === b.x) || (a.y === p.y && p.y === b.y));
    });
    let length = 0;
    for (let i = 1; i < simplified.length; i++) {
      length += Math.abs(simplified[i].x - simplified[i - 1].x) + Math.abs(simplified[i].y - simplified[i - 1].y);
    }
    traces.push({
      points: simplified,
      length,
      pos: Math.random() * length,
      speed: 0.6 + Math.random() * 1.4,
      delay: Math.random() * 200,
    });
  }
  return traces;
}

function pointAt(trace: Trace, dist: number): Point {
  let remaining = Math.max(0, Math.min(dist, trace.length));
  for (let i = 1; i < trace.points.length; i++) {
    const a = trace.points[i - 1];
    const b = trace.points[i];
    const seg = Math.abs(b.x - a.x) + Math.abs(b.y - a.y);
    if (remaining <= seg) {
      const r = seg === 0 ? 0 : remaining / seg;
      return { x: a.x + (b.x - a.x) * r, y: a.y + (b.y - a.y) * r };
    }
    remaining -= seg;
  }
  return trace.points[trace.points.length - 1];
}

export default function CircuitBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let traces: Trace[] = [];
    let width = 0;
    let height = 0;
    let frame = 0;
    let running = true;
    let colors = { trace: "", pulse: "", pad: "" };

    const readColors = () => {
      const css = getComputedStyle(document.documentElement);
      const isDark = document.documentElement.classList.contains("dark");
      colors = {
        trace: isDark ? "rgba(56, 189, 248, 0.10)" : "rgba(37, 99, 235, 0.12)",
        pulse: css.getPropertyValue("--electric").trim() || "#38bdf8",
        pad: css.getPropertyValue("--gold").trim() || "#d4af37",
      };
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const cols = Math.ceil(width / GRID);
      const rows = Math.ceil(height / GRID);
      const count = Math.round(Math.min(46, Math.max(14, (cols * rows) / 18)));
      traces = buildTraces(cols, rows, count);
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Traces
      ctx.lineWidth = 1.5;
      ctx.lineJoin = "round";
      ctx.strokeStyle = colors.trace;
      for (const t of traces) {
        ctx.beginPath();
        ctx.moveTo(t.points[0].x, t.points[0].y);
        for (let i = 1; i < t.points.length; i++) ctx.lineTo(t.points[i].x, t.points[i].y);
        ctx.stroke();
      }

      // Solder pads at the ends
      ctx.fillStyle = colors.pad;
      ctx.globalAlpha = 0.35;
      for (const t of traces) {
        const end = t.points[t.points.length - 1];
        ctx.beginPath();
        ctx.arc(end.x, end.y, 2.5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      if (reduceMotion) return;

      // Travelling pulses with a fading tail
      for (const t of traces) {
        if (t.delay > 0) {
          t.delay -= 1;
          continue;
        }
        t.pos += t.speed;
        if (t.pos > t.length + 60) {
          t.pos = 0;
          t.delay = 60 + Math.random() * 240;
          continue;
        }
        const tail = 60;
        for (let k = 0; k < 6; k++) {
          const d = t.pos - (k * tail) / 6;
          if (d < 0 || d > t.length) continue;
          const p = pointAt(t, d);
          ctx.globalAlpha = 1 - k / 6;
          ctx.fillStyle = colors.pulse;
          ctx.beginPath();
          ctx.arc(p.x, p.y, k === 0 ? 2.6 : 1.8, 0, Math.PI * 2);
          ctx.fill();
        }
        // glow on the head
        if (t.pos <= t.length) {
          const head = pointAt(t, t.pos);
          const g = ctx.createRadialGradient(head.x, head.y, 0, head.x, head.y, 14);
          g.addColorStop(0, colors.pulse);
          g.addColorStop(1, "transparent");
          ctx.globalAlpha = 0.45;
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(head.x, head.y, 14, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      }
    };

    const loop = () => {
      if (!running) return;
      draw();
      frame = requestAnimationFrame(loop);
    };

    readColors();
    resize();
    if (reduceMotion) draw();
    else loop();

    const ro = new ResizeObserver(() => {
      resize();
      if (reduceMotion) draw();
    });
    ro.observe(canvas);

    const themeObserver = new MutationObserver(() => {
      readColors();
      if (reduceMotion) draw();
    });
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    // Pause when the hero is off-screen or the tab is hidden (saves battery)
    const setRunning = (value: boolean) => {
      if (reduceMotion || value === running) return;
      running = value;
      if (running) loop();
      else cancelAnimationFrame(frame);
    };
    const io = new IntersectionObserver(([entry]) => setRunning(entry.isIntersecting && !document.hidden));
    io.observe(canvas);
    const onVisibility = () => setRunning(!document.hidden);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      running = false;
      cancelAnimationFrame(frame);
      ro.disconnect();
      io.disconnect();
      themeObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* soft drifting colour glows */}
      <div className="animate-drift-a absolute -left-32 -top-32 h-[28rem] w-[28rem] rounded-full bg-primary/25 blur-3xl" />
      <div className="animate-drift-b absolute -right-24 top-1/3 h-[26rem] w-[26rem] rounded-full bg-regal/20 blur-3xl" />
      <div className="animate-drift-a absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-electric/10 blur-3xl" />
      <div className="bg-circuit absolute inset-0" />
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      {/* fade into the page at the bottom */}
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-page" />
    </div>
  );
}
