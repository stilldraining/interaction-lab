// Reads every cell of every frame of one clip: background colour, bead (and its colour),
// glyph (matched against Geist Mono 11 px templates) and the glyph's colour.
// Usage (from the main folder): node <this> <frames dir> <templates.png> <out.json>
import { createRequire } from "module"; import fs from "fs"; import path from "path";
const sharp = createRequire(path.resolve("package.json"))("sharp");
const [dir, tplPng, out] = process.argv.slice(2);
export const CHARS = "+\u00d7\u00b7@#$%&?[]{}<>/=;:!01()_.\"*^~,'-|23456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
const COLS = 83, ROWS = 62, P = 13, X0 = 2, Y0 = 2, W = 1080, FH = 800, R = 5, N = (2 * R + 1) ** 2;
const lum = (r, g, b) => 0.299 * r + 0.587 * g + 0.114 * b;
function norm(v) { let m = 0; for (const x of v) m += x; m /= v.length; let n = 0; for (let i = 0; i < v.length; i++) { v[i] -= m; n += v[i] * v[i]; } n = Math.sqrt(n) || 1; for (let i = 0; i < v.length; i++) v[i] /= n; return v; }
const T = await sharp(tplPng).greyscale().raw().toBuffer({ resolveWithObject: true });
const tpl = [...CHARS].map((_, k) => { const cx = 16 + (k % 48) * 30, cy = 16 + Math.floor(k / 48) * 30; const v = new Float32Array(N); let i = 0; for (let y = -R; y <= R; y++) for (let x = -R; x <= R; x++) v[i++] = T.data[(cy + y) * T.info.width + cx + x]; return norm(v); });
const files = fs.readdirSync(dir).filter(f => /^f\d+\.png$/.test(f)).sort();
const frames = [];
for (const f of files) {
  const { data } = await sharp(path.join(dir, f)).raw().toBuffer({ resolveWithObject: true });
  // paint out the hairline rules (x 61, 743, 1019; y 110, 800) with their neighbours' average
  for (const x of [61, 743, 1019]) for (let y = 0; y < FH; y++) for (let c = 0; c < 3; c++) data[(y * W + x) * 3 + c] = (data[(y * W + x - 1) * 3 + c] + data[(y * W + x + 1) * 3 + c]) >> 1;
  for (const y of [110]) for (let x = 0; x < W; x++) for (let c = 0; c < 3; c++) data[(y * W + x) * 3 + c] = (data[((y - 1) * W + x) * 3 + c] + data[((y + 1) * W + x) * 3 + c]) >> 1;
  for (let x = 0; x < W; x++) for (let c = 0; c < 3; c++) data[(799 * W + x) * 3 + c] = data[(798 * W + x) * 3 + c];
  const at = (x, y) => { x = Math.min(W - 1, Math.max(0, x)); y = Math.min(FH - 1, Math.max(0, y)); const i = (y * W + x) * 3; return [data[i], data[i + 1], data[i + 2]]; };
  const cells = [];
  for (let j = 0; j < ROWS; j++) for (let i = 0; i < COLS; i++) {
    const cx = X0 + i * P, cy = Y0 + j * P;
    // background: median-ish of 4 corner 2x2 patches
    const bgs = []; for (const [dx, dy] of [[-6, -6], [5, -6], [-6, 5], [5, 5]]) for (const [ox, oy] of [[0, 0], [1, 0], [0, 1], [1, 1]]) bgs.push(at(cx + dx + ox, cy + dy + oy));
    bgs.sort((a, b) => lum(...a) - lum(...b)); const mid = bgs.slice(4, 12);
    const bg = [0, 1, 2].map(c => Math.round(mid.reduce((s, p) => s + p[c], 0) / mid.length)); const bgL = lum(...bg);
    // bead: bright all round a ring at r 3.5-4.8
    const rl = [], rp = []; for (let a = 0; a < 16; a++) for (const r of [3.5, 4.8]) { const p = at(Math.round(cx + r * Math.cos(a * Math.PI / 8)), Math.round(cy + r * Math.sin(a * Math.PI / 8))); rl.push(lum(...p)); rp.push(p); }
    // bead colour: ring samples between the 30th and 80th percentile of brightness (skips the dark centre mark and the
    // whitish compression ringing at the rim, which the brightest samples pick up)
    rp.sort((p, q) => lum(...p) - lum(...q)); const rmid = rp.slice(10, 26); const rc = [0, 1, 2].map(c => rmid.reduce((s, p) => s + p[c], 0) * 16 / rmid.length);
    rl.sort((a, b) => a - b); const ringP20 = rl[Math.floor(rl.length * 0.2)];
    const bead = ringP20 - bgL > 30 ? rc.map(v => Math.round(v / 16)) : null;
    // glyph
    let top = [], gcol = null;
    if (!bead) {
      const v = new Float32Array(N); let k = 0, maxL = 0, maxP = null;
      for (let y = -R; y <= R; y++) for (let x = -R; x <= R; x++) { const p = at(cx + x, cy + y); const L = lum(...p); v[k++] = L; if (L > maxL) { maxL = L; maxP = p; } }
      if (maxL - bgL > 12) { norm(v); const sc = []; for (let t = 0; t < tpl.length; t++) { let s = 0; const tt = tpl[t]; for (let q = 0; q < N; q++) s += v[q] * tt[q]; sc.push([t, +s.toFixed(2)]); } sc.sort((a, b) => b[1] - a[1]); top = sc.slice(0, 6).concat(sc.filter(x => x[0] <= 1 && sc.indexOf(x) >= 6)); gcol = maxP; }
    }
    cells.push([bg, bead, top, gcol]);
  }
  frames.push(cells);
}
fs.writeFileSync(out, JSON.stringify({ cols: COLS, rows: ROWS, chars: CHARS, frames }));
console.log("transcribed", frames.length, "frames →", out);
