// Turns a clip's transcription (transcribe.mjs) into the piece's data file:
// cleans the glyph reads, fills the cells under the wordmark and status boxes,
// builds two colour palettes, and writes deflated, base64 frames to components/threat-map-hero/data/<name>.ts
// Usage: node tools/threat-map-hero/encode.mjs <tx.json> <name>
import fs from "fs"; import zlib from "zlib";
const [src, name] = process.argv.slice(2);
const J = JSON.parse(fs.readFileSync(src)); const TCH = [...J.chars];
const COLS = 83, ROWS = 62, NC = COLS * ROWS, NF = J.frames.length;
// The piece's own glyph list (index + 1 is stored; 0 = none)
export const GLYPHS = [..."+\u00d7\u00b7@#$%&?[]{}<>/=;:!01tahseowkxlr", ..."abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789_().:\"> ,"];
const gl = c => { const k = GLYPHS.indexOf(c); if (k < 0) throw new Error("glyph " + c); return k + 1; };
const ALLOWED = new Set([..."+\u00d7\u00b7@#$%&?[]{}<>/=;:!01tahseowkxlr"]);
const CODE = [[23, 6, "def detect_threat(network):"], [24, 10, "for node in network:"], [25, 14, "if node.risk_score > 0.8:"], [26, 18, "flag(node)"], [27, 18, "isolate(node)"], [28, 18, 'return "THREAT CONTAINED"'], [29, 10, 'return "SYSTEM SECURE"']];
const codeAt = new Map(); for (const [j, c0, L] of CODE) for (let k = 0; k < L.length; k++) if (L[k] !== " ") codeAt.set(j * COLS + c0 + k, L[k]);
const SWEEP = new Set([..."@#$%&?[]{}<>/=;!01"]); // punctuation the sweep column and rings put over code
// cells under the boxes (glyphs and beads hidden; colour taken from the nearest cell outside, same row)
const boxes = [{ i0: 4, i1: 14, j0: 3, j1: 8 }, { i0: 67, i1: 79, j0: 3, j1: 7 }];
// cells under a tag while it shows (event birth +1 to +44): hidden by the real tag, so blank them and carry the colour from just above or below
const EVENTS = [[31, 608, 331], [108, 359.5, 650.5], [183, 899, 422]];
const TAGCHARS = { violet: [17, 16, 16], orange: [23, 11, 15], grey: [18, 20, 15] }[name];
const underTag = (f, idx) => { const i = idx % COLS, j = Math.floor(idx / COLS); const cx = 2 + 13 * i, cy = 2 + 13 * j;
  for (let e = 0; e < 3; e++) { const [b, ex, ey] = EVENTS[e]; const age = f + 1 - b; if (age < 1 || age > 44) continue;
    const x0 = ex + 24, x1 = x0 + 26.8 + 6.83 * TAGCHARS[e], y0 = ey + 25 - 1, y1 = ey + 25 + 26 + 6;
    if (cx + 6 >= x0 && cx - 6 <= x1 && cy + 6 >= y0 && cy - 6 <= y1) return { j0: Math.ceil((y0 - 8) / 13) - 1, j1: Math.floor((y1 + 4) / 13) + 1, j }; }
  return null; };
const inBox = idx => { const i = idx % COLS, j = Math.floor(idx / COLS); return boxes.find(b => i >= b.i0 && i <= b.i1 && j >= b.j0 && j <= b.j1); };
const bgs = new Array(NF), glyph = new Uint8Array(NF * NC), gcols = new Array(NF), beads = new Array(NF);
let stats = { code: 0, kept: 0, dropped: 0 };
for (let f = 0; f < NF; f++) {
  const fr = J.frames[f]; bgs[f] = []; gcols[f] = []; beads[f] = [];
  for (let idx = 0; idx < NC; idx++) {
    const [bg, bead, top, gcol] = fr[idx]; let g = 0, col = null;
    const b = inBox(idx); const tg = underTag(f, idx);
    if (tg) { const i = idx % COLS; const jj = (tg.j - tg.j0 <= tg.j1 - tg.j) ? Math.max(0, tg.j0) : Math.min(ROWS - 1, tg.j1); bgs[f].push(fr[jj * COLS + i][0]); gcols[f].push(null); beads[f].push(null); continue; }
    if (b) { const i = idx % COLS, j = Math.floor(idx / COLS); const ii = (i - b.i0 <= b.i1 - i) ? b.i0 - 1 : b.i1 + 1; bgs[f].push(fr[j * COLS + ii][0]); gcols[f].push(null); beads[f].push(null); continue; }
    bgs[f].push(bg); beads[f].push(bead);
    if (!bead && top.length) {
      const code = codeAt.get(idx);
      if (code) {
        // the code shows only where it isn't covered: take its character when it's among the good matches,
        // otherwise whatever covers it (a letter pair, the sweep column's punctuation, a ring glyph)
        const best = top[0][1], hitCode = top.find(([t, sc]) => TCH[t] === code && sc >= Math.max(0.4, best - 0.12));
        if (hitCode) { g = gl(code); stats.code++; }
        else { const hit = top.find(([t, sc]) => ALLOWED.has(TCH[t]) && sc >= 0.35); if (hit) g = gl(TCH[hit[0]]); }
      } else {
        const hit = top.find(([t, s]) => ALLOWED.has(TCH[t]) && s >= 0.35);
        if (hit) { g = gl(TCH[hit[0]]); stats.kept++; } else stats.dropped++;
      }
      if (g) col = gcol;
    }
    glyph[f * NC + idx] = g; gcols[f].push(col);
  }
}
// smooth each frame's cell colours with their similar neighbours (3 × 3, colour distance under 24), so a band's
// fill reads as one surface instead of a 13 px mosaic, while band edges (big colour steps) stay sharp
for (let f = 0; f < NF; f++) {
  const src = bgs[f], dst = new Array(NC);
  for (let idx = 0; idx < NC; idx++) {
    const i = idx % COLS, j = Math.floor(idx / COLS), p = src[idx]; const acc = [p[0] * 2, p[1] * 2, p[2] * 2]; let w = 2;
    for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) {
      if (!di && !dj) continue; const ii = i + di, jj = j + dj; if (ii < 0 || jj < 0 || ii >= COLS || jj >= ROWS) continue;
      const q = src[jj * COLS + ii]; if ((q[0] - p[0]) ** 2 + (q[1] - p[1]) ** 2 + (q[2] - p[2]) ** 2 > 24 * 24) continue;
      acc[0] += q[0]; acc[1] += q[1]; acc[2] += q[2]; w++;
    }
    dst[idx] = acc.map(v => Math.round(v / w));
  }
  bgs[f] = dst;
}
// palettes: k-means over colours (k-means++ seeding on a sample)
function palette(cols, K) {
  const sample = cols.filter((_, i) => i % Math.max(1, Math.floor(cols.length / 60000)) === 0);
  const C = [sample[0]]; const d = new Float64Array(sample.length).fill(Infinity);
  while (C.length < K) { const c = C[C.length - 1]; let tot = 0; for (let i = 0; i < sample.length; i++) { const p = sample[i]; const e = (p[0] - c[0]) ** 2 + (p[1] - c[1]) ** 2 + (p[2] - c[2]) ** 2; if (e < d[i]) d[i] = e; tot += d[i]; } let r = Math.random() * tot, i = 0; for (; i < sample.length - 1; i++) { r -= d[i]; if (r <= 0) break; } C.push(sample[i].slice()); }
  for (let it = 0; it < 12; it++) { const acc = C.map(() => [0, 0, 0, 0]); for (const p of sample) { let bi = 0, be = Infinity; for (let k = 0; k < K; k++) { const c = C[k]; const e = (p[0] - c[0]) ** 2 + (p[1] - c[1]) ** 2 + (p[2] - c[2]) ** 2; if (e < be) { be = e; bi = k; } } const a = acc[bi]; a[0] += p[0]; a[1] += p[1]; a[2] += p[2]; a[3]++; } acc.forEach((a, k) => { if (a[3]) C[k] = [a[0] / a[3], a[1] / a[3], a[2] / a[3]]; }); }
  return C.map(c => c.map(Math.round));
}
const cache = new Map();
function nearest(P, p, key) { const kk = key + ((p[0] >> 1) << 16 | (p[1] >> 1) << 8 | (p[2] >> 1)); let v = cache.get(kk); if (v !== undefined) return v; let bi = 0, be = Infinity; for (let k = 0; k < P.length; k++) { const c = P[k]; const e = (p[0] - c[0]) ** 2 + (p[1] - c[1]) ** 2 + (p[2] - c[2]) ** 2; if (e < be) { be = e; bi = k; } } cache.set(kk, bi); return bi; }
// three palettes: cell colours, glyph colours, and the beads' on their own (glyphs outnumber beads about
// ten to one, so a shared palette had no room for the beads' limes and cyans)
const PB = palette(bgs.flat(), 256), PI = palette(gcols.flat().filter(Boolean), 255);
// five planes a frame: cell colour, glyph, glyph colour, and the bead's colour as 16-bit 5-6-5 (high, low byte;
// both 0 = no bead). Beads span the whole pastel wheel, so a 255-colour palette was off by ~12 levels.
const PL = 5;
const planes = new Uint8Array(NF * NC * PL);
for (let f = 0; f < NF; f++) for (let idx = 0; idx < NC; idx++) {
  const o = (f * PL) * NC + idx;
  planes[o] = nearest(PB, bgs[f][idx], "b");
  planes[o + NC] = glyph[f * NC + idx];
  planes[o + 2 * NC] = gcols[f][idx] ? nearest(PI, gcols[f][idx], "i") + 1 : 0;
  const b = beads[f][idx];
  const v565 = b ? Math.max(1, ((Math.round(b[0] * 31 / 255) << 11) | (Math.round(b[1] * 63 / 255) << 5) | Math.round(b[2] * 31 / 255))) : 0;
  planes[o + 3 * NC] = v565 >> 8;
  planes[o + 4 * NC] = v565 & 255;
}
// delta against the previous frame (frame 0 against zeros), then deflate
const delta = new Uint8Array(planes.length); const FS = NC * PL;
for (let i = 0; i < planes.length; i++) delta[i] = i < FS ? planes[i] : planes[i] ^ planes[i - FS];
const z = zlib.deflateSync(Buffer.from(delta), { level: 9 });
const outDir = "components/threat-map-hero/data"; fs.mkdirSync(outDir, { recursive: true });
const ts = `// Generated by tools/threat-map-hero/encode.mjs from the clip "${name}" (cell maps read frame by frame). Do not edit.\n` +
  `export const frames = ${NF};\nexport const bgPalette = ${JSON.stringify(PB.map(c => (c[0] << 16) | (c[1] << 8) | c[2]))};\n` +
  `export const inkPalette = ${JSON.stringify(PI.map(c => (c[0] << 16) | (c[1] << 8) | c[2]))};\n` +
  `export const data = "${z.toString("base64")}";\n`;
fs.writeFileSync(`${outDir}/${name}.ts`, ts);
fs.writeFileSync(`${outDir}/glyphs.ts`, `// Generated by tools/threat-map-hero/encode.mjs. Index + 1 is what the cell maps store; 0 = no glyph.\nexport const GLYPHS = ${JSON.stringify(GLYPHS.join(""))};\n`);
console.log(name, "raw", planes.length, "deflated", z.length, "base64", Math.round(z.length * 4 / 3), stats);
