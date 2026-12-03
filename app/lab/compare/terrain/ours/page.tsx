"use client";

import { useEffect, useRef } from "react";

const W = 1080, H = 1350, COLS = 80, ROWS = 100, PITCH = 13.5;

function hash(x: number, y: number, s: number) {
  let h = (x * 374761393 + y * 668265263 + s * 982451653) | 0;
  h = (h ^ (h >>> 13)) * 1274126177;
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
}
function vnoise(x: number, y: number, s: number) {
  const xi = Math.floor(x), yi = Math.floor(y);
  const fx = x - xi, fy = y - yi;
  const u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy);
  const a = hash(xi, yi, s), b = hash(xi + 1, yi, s), c = hash(xi, yi + 1, s), d = hash(xi + 1, yi + 1, s);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
function fbm(x: number, y: number, s: number, oct = 4) {
  let amp = 0.5, f = 1, sum = 0, norm = 0;
  for (let i = 0; i < oct; i++) { sum += amp * vnoise(x * f, y * f, s + i * 17); norm += amp; amp *= 0.5; f *= 2; }
  return sum / norm;
}
function quantile(arr: number[], q: number) {
  const s = [...arr].sort((a, b) => a - b);
  return s[Math.min(s.length - 1, Math.floor(q * s.length))];
}

// kind: 0 water, 1 mint, 2 mid, 3 dark, 4 small
function buildMap() {
  const n = COLS * ROWS;
  const noise = new Float32Array(n), fine = new Float32Array(n);
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
    noise[r * COLS + c] = fbm(c / 22, r / 22, 3, 4);
    fine[r * COLS + c] = fbm(c / 7, r / 7, 91, 3);
  }
  const th = quantile(Array.from(noise), 0.45);
  const land = new Uint8Array(n);
  for (let i = 0; i < n; i++) land[i] = noise[i] > th ? 1 : 0;
  const kind = new Uint8Array(n);
  const interior: number[] = [];
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
    const i = r * COLS + c;
    if (!land[i]) continue;
    let near = false;
    const R = 2 + (hash(c, r, 5) > 0.55 ? 1 : 0);
    for (let dr = -R; dr <= R && !near; dr++) for (let dc = -R; dc <= R; dc++) {
      if (dr * dr + dc * dc > R * R + 1) continue;
      const rr = r + dr, cc = c + dc;
      if (rr < 0 || cc < 0 || rr >= ROWS || cc >= COLS) continue;
      if (!land[rr * COLS + cc]) { near = true; break; }
    }
    if (near) kind[i] = 1; else { kind[i] = 4; interior.push(fine[i]); }
  }
  const qMid = quantile(interior, 0.64), qDark = quantile(interior, 0.34);
  for (let i = 0; i < n; i++) if (kind[i] === 4) kind[i] = fine[i] > qMid ? 2 : fine[i] > qDark ? 3 : 4;
  return { kind, land };
}

const COLORS = ["", "#83dc90", "#418e58", "#24623f", "#336148"];
const RADII = [0, 5.5, 4.6, 4.0, 2.4];
const FLASHES = [0.72, 2.33, 3.8];
const DUR = 0.78;

export default function Page() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const { kind } = buildMap();
    const fnoise = new Float32Array(COLS * ROWS);
    for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) fnoise[r * COLS + c] = fbm(c / 9, r / 9, 55, 3);
    const t0 = performance.now();
    let raf = 0;
    const draw = () => {
      const t = (performance.now() - t0) / 1000;
      ctx.fillStyle = "#022512";
      ctx.fillRect(0, 0, W, H);
      let u = -1;
      for (const f of FLASHES) if (t >= f && t < f + DUR) u = (t - f) / DUR;
      const sw = u >= 0 ? Math.pow(Math.sin(Math.PI * u), 0.7) : 0;
      // band: travels from left-centre toward lower right, wide diagonal
      const cx = -100 + 1100 * u, cy = 560 + 360 * u;
      const step = Math.floor(t * 10);
      for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
        const i = r * COLS + c;
        const k = kind[i];
        if (!k) continue;
        const x = 7.5 + c * PITCH, y = 6 + r * PITCH;
        let col = COLORS[k], rad = RADII[k];
        const tw = hash(c, r, 200 + step);
        const lit = hash(c, r, 7) < 0.04; // twinkle eligible
        if (lit && hash(c, r, 300 + Math.floor(step / 3)) < 0.75) {
          col = hash(c, r, 9) < 0.75 ? "#dff0e0" : "#fad44f"; rad = 3.6;
        }
        void tw;
        if (sw > 0) {
          // band across the diagonal: distance from line through (cx,cy), direction (1,-0.6)... use perpendicular dist
          const dx = x - cx, dy = y - cy;
          const along = (dx * 0.5 + dy * 0.87);
          const perp = (dx * 0.87 - dy * 0.5);
          const d = Math.sqrt((perp * 0.55) ** 2 + (along * 0.5) ** 2);
          const th = sw * 240 + (fnoise[i] - 0.5) * 260 - 40;
          const edge = (hash(c, r, 77) - 0.5) * 60;
          if (d + edge < th) { col = "#dff0e0"; rad = 5.4; }
        }
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.arc(x, y, rad, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, []);
  return (
    <div className="fixed left-0 top-0 bg-[#022512]" style={{ width: W, height: H }}>
      <canvas ref={ref} width={W} height={H} style={{ width: W, height: H }} />
    </div>
  );
}
