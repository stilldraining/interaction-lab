"use client";
import { useMemo } from "react";
import DotCanvasField, { type FieldDot } from "@/components/lab-vendor/doto-ui/compare/dot-canvas-field";

const COLS = 80, ROWS = 100, P = 13.5, OX = 7.5, OY = 6;
const hash = (a: number, b = 0, c = 0) => {
  let h = (a * 374761393 + b * 668265263 + c * 2147483647) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177); h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
};
const vn = (x: number, y: number, s: number) => {
  const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
  const f = (t: number) => t * t * (3 - 2 * t);
  const a = hash(xi, yi, s), b = hash(xi + 1, yi, s), c = hash(xi, yi + 1, s), d = hash(xi + 1, yi + 1, s);
  const u = f(xf), v = f(yf);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
};
const fbm = (x: number, y: number, s: number, o = 4) => {
  let a = 0.5, f = 1, sum = 0, n = 0;
  for (let i = 0; i < o; i++) { sum += a * vn(x * f, y * f, s + i); n += a; a /= 2; f *= 2; }
  return sum / n;
};
const MINT = "#83dc90", MID = "#418e58", DARK = "#24623f", SMALL = "#336148", WHITE = "#dff0e0", YEL = "#fad44f";

function build() {
  const n = COLS * ROWS;
  const land = new Float32Array(n), inter = new Float32Array(n);
  for (let j = 0; j < ROWS; j++) for (let i = 0; i < COLS; i++) {
    land[j * COLS + i] = fbm(i * 0.05, j * 0.05, 11);
    inter[j * COLS + i] = fbm(i * 0.11, j * 0.11, 77, 3);
  }
  const sorted = Array.from(land).sort((a, b) => a - b);
  const thr = sorted[Math.floor(n * 0.46)];
  const isLand = (i: number, j: number) => i >= 0 && j >= 0 && i < COLS && j < ROWS && land[j * COLS + i] > thr;
  // distance (chebyshev-ish) to water, capped
  const dist = new Int8Array(n).fill(9);
  for (let j = 0; j < ROWS; j++) for (let i = 0; i < COLS; i++) {
    if (!isLand(i, j)) { dist[j * COLS + i] = 0; continue; }
    let d = 9;
    for (let dj = -2; dj <= 2; dj++) for (let di = -2; di <= 2; di++) {
      if (!isLand(i + di, j + dj)) d = Math.min(d, Math.max(Math.abs(di), Math.abs(dj)) === 0 ? 9 : Math.abs(di) + Math.abs(dj) > 3 ? 9 : Math.max(Math.abs(di), Math.abs(dj)));
    }
    dist[j * COLS + i] = d;
  }
  const iv = Array.from(inter).sort((a, b) => a - b);
  const q = (p: number) => iv[Math.floor(n * p)];
  const q1 = q(0.34), q2 = q(0.64); // lower = small, mid band = dark, top = mid
  const dots: (FieldDot & { land: boolean; ci: number; cj: number })[] = [];
  for (let j = 0; j < ROWS; j++) for (let i = 0; i < COLS; i++) {
    const k = j * COLS + i;
    if (dist[k] === 0) continue;
    let col = SMALL, r = 2.4;
    if (dist[k] <= 1 || (dist[k] === 2 && hash(i, j, 3) < 0.35)) { col = MINT; r = 5.5; }
    else if (inter[k] > q2 + 0.0) { col = MID; r = 4.2; }
    else if (inter[k] > q1) { col = DARK; r = 3.4; }
    dots.push({ x: OX + i * P, y: OY + j * P, r, col, alpha: 1, id: k, land: true, ci: i, cj: j });
  }
  return dots;
}

export default function Terrain() {
  // eslint-disable-next-line react-hooks/use-memo -- comparison trial build, kept as it was judged
  const dots = useMemo(build, []);
  const frame = useMemo(() => {
    const starts = [0.72, 2.33, 3.80], DUR = 0.75;
    // band travels along direction (cos a, sin a) from left-centre, diagonally down-right
    const ang = 0.55, dx = Math.cos(ang), dy = Math.sin(ang);
    const x0 = 0, y0 = 600; // start (left centre)
    return (t: number, d: FieldDot): [string, number] | null => {
      const step = Math.floor(t * 10);
      // twinkle: sparse, slowly changing, 3/4 white, 1/4 yellow
      const tw = hash(d.id, Math.floor((step + Math.floor(hash(d.id, 5) * 4)) / 3), 9);
      let out: [string, number] | null = null;
      if (tw < 0.016) out = [hash(d.id, 3) < 0.75 ? WHITE : YEL, 4.8];
      for (const s of starts) {
        const p = (t - s) / DUR;
        if (p < 0 || p > 1) continue;
        const along = (d.x - x0) * dx + (d.y - y0) * dy;
        const across = -(d.x - x0) * dy + (d.y - y0) * dx;
        const L = 1500;
        const c = p * L - 60;
        const w = 520 * Math.sin(Math.PI * p) ** 0.9 + 30;
        const edge = (hash(d.id, 41) - 0.5) * 150 + (fbmN(d.x, d.y) - 0.5) * 220;
        const inBand = Math.abs(along - c) < w * 0.5 + edge && Math.abs(across) < 360 + 260 * Math.sin(Math.PI * p) + edge;
        if (inBand) out = [WHITE, Math.max(d.r, 4.5)];
      }
      return out;
    };
  }, []);
  return <DotCanvasField width={1080} height={1350} dots={dots} bg="#022512" frame={frame} />;
}
const fbmN = (x: number, y: number) => vn(x * 0.02, y * 0.02, 5);
