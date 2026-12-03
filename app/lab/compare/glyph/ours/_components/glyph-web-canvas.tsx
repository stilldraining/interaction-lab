"use client";

import { useEffect, useRef } from "react";

const W = 1080;
const H = 1350;
const PITCH = 21;
const COLS = Math.ceil(W / PITCH) + 1;
const ROWS = Math.ceil(H / PITCH) + 1;
const BAND = 0.125;
const SCALE = 0.07;
const REROLL_HZ = 26;
const LOOP = 6;

const VIOLET = "#3c128d";
const PINK = "#ff15a1";
const TEAL = "#00b08e";

function hash(a: number, b: number, c: number, d = 0) {
  let h = (a * 374761393 + b * 668265263 + c * 2147483647 + d * 1274126177) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h = Math.imul(h ^ (h >>> 16), 2246822519);
  return ((h ^ (h >>> 15)) >>> 0) / 4294967296;
}

const fade = (t: number) => t * t * (3 - 2 * t);
function vnoise(x: number, y: number, z: number) {
  const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z);
  const xf = fade(x - xi), yf = fade(y - yi), zf = fade(z - zi);
  const g = (i: number, j: number, k: number) => hash(xi + i, yi + j, zi + k, 7) * 2 - 1;
  const l = (a: number, b: number, t: number) => a + (b - a) * t;
  return l(
    l(l(g(0, 0, 0), g(1, 0, 0), xf), l(g(0, 1, 0), g(1, 1, 0), xf), yf),
    l(l(g(0, 0, 1), g(1, 0, 1), xf), l(g(0, 1, 1), g(1, 1, 1), xf), yf),
    zf,
  );
}
function field(cx: number, cy: number, t: number) {
  const a = (t / LOOP) * Math.PI * 2;
  const r = 0.3;
  const z1 = Math.cos(a) * r, z2 = Math.sin(a) * r;
  const x = cx * SCALE, y = cy * SCALE;
  return vnoise(x + z1, y + z2, 0) * 0.65 + vnoise(x * 2.1 + 40 + z2, y * 2.1 - 17 + z1, 3) * 0.35;
}

function makeHatch() {
  const c = document.createElement("canvas");
  c.width = W; c.height = H;
  const g = c.getContext("2d")!;
  g.fillStyle = "#06010d";
  g.fillRect(0, 0, W, H);
  g.strokeStyle = "#201050";
  g.lineWidth = 1;
  const step = 8.5;
  g.beginPath();
  for (let k = -H; k < W + H; k += step) {
    g.moveTo(k, H);
    g.lineTo(k + H, 0);
  }
  g.stroke();
  return c;
}

function hatchSquare(g: CanvasRenderingContext2D, x: number, y: number, s: number, col: string) {
  g.save();
  g.beginPath();
  g.rect(x, y, s, s);
  g.clip();
  g.fillStyle = col;
  g.fillRect(x, y, s, s);
  g.strokeStyle = "#06010d";
  g.lineWidth = 2;
  g.beginPath();
  for (let k = -s; k < s * 2; k += 5) {
    g.moveTo(x + k, y + s);
    g.lineTo(x + k + s, y);
  }
  g.stroke();
  g.restore();
}

function glyph(g: CanvasRenderingContext2D, x: number, y: number, type: number, col: string, rot: number) {
  const s = 16;
  switch (type) {
    case 0:
      g.fillStyle = col;
      g.fillRect(x, y, s, s);
      break;
    case 1:
      g.strokeStyle = col;
      g.lineWidth = 2;
      g.strokeRect(x + 1, y + 1, s - 2, s - 2);
      g.fillStyle = col;
      g.fillRect(x + 5, y + 5, 6, 6);
      break;
    case 2: {
      g.strokeStyle = col;
      g.lineWidth = 2;
      g.beginPath();
      const L = 9;
      if (rot === 0) { g.moveTo(x + 1, y + L); g.lineTo(x + 1, y + 1); g.lineTo(x + L, y + 1); }
      else if (rot === 1) { g.moveTo(x + s - L, y + 1); g.lineTo(x + s - 1, y + 1); g.lineTo(x + s - 1, y + L); }
      else if (rot === 2) { g.moveTo(x + s - 1, y + s - L); g.lineTo(x + s - 1, y + s - 1); g.lineTo(x + s - L, y + s - 1); }
      else { g.moveTo(x + L, y + s - 1); g.lineTo(x + 1, y + s - 1); g.lineTo(x + 1, y + s - L); }
      g.stroke();
      break;
    }
    case 3:
      g.strokeStyle = col;
      g.lineWidth = 2;
      g.beginPath();
      g.moveTo(x + 2, y + s - 2);
      g.lineTo(x + s - 2, y + 2);
      g.stroke();
      break;
    case 4:
      hatchSquare(g, x, y, s, VIOLET);
      break;
    default:
      g.fillStyle = col;
      g.fillRect(x + 6, y + 6, 4, 4);
  }
}

export function GlyphWebCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const g = canvas.getContext("2d")!;
    const hatch = makeHatch();
    const t0 = performance.now();
    let raf = 0;

    const draw = () => {
      const t = (performance.now() - t0) / 1000;
      g.drawImage(hatch, 0, 0);
      const step = Math.floor(t * REROLL_HZ);
      for (let j = 0; j < ROWS; j++) {
        for (let i = 0; i < COLS; i++) {
          const x = i * PITCH + 3, y = j * PITCH + 3;
          const n = field(i, j, t);
          if (Math.abs(n) < BAND && hash(i, j, 0, 5) < 0.6) {
            const r1 = hash(i, j, step, 1);
            const r2 = hash(i, j, step, 2);
            const r3 = hash(i, j, step, 3);
            const r4 = hash(i, j, step, 4);
            let col = VIOLET;
            if (r2 < 0.15) col = PINK; else if (r2 < 0.29) col = TEAL;
            let type: number;
            if (col === VIOLET) type = r1 < 0.4 ? 0 : r1 < 0.8 ? 4 : 1;
            else type = r1 < 0.3 ? 1 : r1 < 0.55 ? 0 : r1 < 0.75 ? 2 : r1 < 0.85 ? 3 : 5;
            void r3;
            glyph(g, x, y, type, col, Math.floor(r4 * 4));
          } else {
            const s = hash(i, j, Math.floor(t * 6), 9);
            if (s < 0.014) {
              hatchSquare(g, x, y, 12, VIOLET);
            } else if (s < 0.026) {
              g.strokeStyle = TEAL;
              g.lineWidth = 2;
              g.beginPath();
              g.moveTo(x, y + 14);
              g.lineTo(x + 14, y);
              g.stroke();
            }
          }
        }
      }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, []);

  return <canvas ref={ref} width={W} height={H} className="block h-[1350px] w-[1080px]" />;
}
