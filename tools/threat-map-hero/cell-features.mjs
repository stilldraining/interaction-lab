// Per-cell features for every frame of a clip: background colour (four corner patches),
// centre glyph stats, and a bead score (bright disc with a dark centre).
// Usage: node tools/threat-map-hero/cell-features.mjs <frames dir> <out.json>
import { createRequire } from "module"; import fs from "fs"; import path from "path";
const require = createRequire(path.resolve("package.json"));
const sharp = require("sharp");
const [dir, out] = process.argv.slice(2);
export const GRID = { cols: 83, rows: 62, pitch: 13, x0: 2, y0: 1.5, fieldH: 800 };
const W = 1080;
const files = fs.readdirSync(dir).filter(f => /^f\d+\.png$/.test(f)).sort();
const res = [];
for (const f of files) {
  const { data } = await sharp(path.join(dir, f)).raw().toBuffer({ resolveWithObject: true });
  const px = (x, y) => { const i = (Math.round(y) * W + Math.round(x)) * 3; return [data[i], data[i + 1], data[i + 2]]; };
  const lum = p => 0.299 * p[0] + 0.587 * p[1] + 0.114 * p[2];
  const frame = [];
  for (let j = 0; j < GRID.rows; j++) for (let i = 0; i < GRID.cols; i++) {
    const cx = GRID.x0 + i * GRID.pitch, cy = GRID.y0 + j * GRID.pitch;
    const ok = (x, y) => x >= 0 && x < W && y >= 0 && y < GRID.fieldH;
    // background: 4 corner 2x2 patches at +-5.5
    let bg = [0, 0, 0], nb = 0;
    for (const [dx, dy] of [[-5.5, -5.5], [5.5, -5.5], [-5.5, 5.5], [5.5, 5.5]]) for (const [ox, oy] of [[0, 0], [0.8, 0], [0, 0.8], [0.8, 0.8]]) {
      const x = cx + dx + ox, y = cy + dy + oy; if (!ok(x, y)) continue; const p = px(x, y); bg[0] += p[0]; bg[1] += p[1]; bg[2] += p[2]; nb++;
    }
    bg = bg.map(v => Math.round(v / Math.max(1, nb)));
    // ring at radius 3.5-5 (8 directions x 2 radii) and centre 3x3
    let ring = [0, 0, 0], nr = 0; const ringL = [];
    for (let a = 0; a < 16; a++) for (const r of [3.5, 4.8]) { const x = cx + r * Math.cos(a * Math.PI / 8), y = cy + r * Math.sin(a * Math.PI / 8); if (!ok(x, y)) continue; const p = px(x, y); ring[0] += p[0]; ring[1] += p[1]; ring[2] += p[2]; nr++; ringL.push(lum(p)); }
    ring = ring.map(v => Math.round(v / Math.max(1, nr)));
    ringL.sort((p, q) => p - q); const ringP20 = Math.round(ringL[Math.floor(ringL.length * 0.2)] || 0);
    let cen = [0, 0, 0], nc = 0, maxL = 0, maxP = [0, 0, 0], ink = 0, inkC = [0, 0, 0]; const bgL = lum(bg);
    for (let dy = -4; dy <= 4; dy++) for (let dx = -4; dx <= 4; dx++) { const x = cx + dx, y = cy + dy; if (!ok(x, y)) continue; const p = px(x, y); const L = lum(p); if (L > maxL) { maxL = L; maxP = p; } if (L > bgL + 40) { ink++; inkC[0] += p[0]; inkC[1] += p[1]; inkC[2] += p[2]; } if (Math.abs(dx) <= 1 && Math.abs(dy) <= 1) { cen[0] += p[0]; cen[1] += p[1]; cen[2] += p[2]; nc++; } }
    cen = cen.map(v => Math.round(v / Math.max(1, nc)));
    frame.push([...bg, ...ring, ...cen, Math.round(maxL), ...maxP, ringP20, ink, ...inkC.map(v => Math.round(v / Math.max(1, ink)))]);
  }
  res.push(frame);
}
fs.writeFileSync(out, JSON.stringify({ grid: GRID, layout: "bgR bgG bgB ringR ringG ringB cenR cenG cenB maxL maxR maxG maxB ringP20 ink inkR inkG inkB", frames: res }));
console.log("features:", res.length, "frames →", out);
