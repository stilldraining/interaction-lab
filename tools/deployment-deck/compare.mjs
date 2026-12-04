// Compares the LED bar of a clip frame and a piece capture at the same moment, cell by
// cell (both full resolution, clip px). Reads both grids with cells.mjs's fit, lines the
// columns up by the best index shift, then reports lit-cell agreement behind the edge,
// the edge column, and mean colours of lit cells, gaps, the haze and the end fade.
// node tools/deployment-deck/compare.mjs <clip.png> <piece.png> [first row centre y, clip px: 906 Init, 950 Cloning, 994.5 Installing, 1038.75 Building and Deploying]
import { execFileSync } from "child_process"
import { readFileSync, mkdtempSync } from "fs"
import { tmpdir } from "os"
import path from "path"
const [clip, piece, row] = process.argv.slice(2)
const here = path.dirname(new URL(import.meta.url).pathname.replace(/^\/(\w:)/, "$1"))
const dir = mkdtempSync(path.join(tmpdir(), "deck-"))
const read = (f, pitch, out) => {
  execFileSync("node", [path.join(here, "cells.mjs"), f, "--json", out, "--pitch", pitch, "--row", row ?? "994.5"], { stdio: "ignore" })
  return JSON.parse(readFileSync(out, "utf8"))
}
const a = read(clip, "8.8,9.0", path.join(dir, "a.json"))
const b = read(piece, "8.95,9.05", path.join(dir, "b.json"))
const L = (p) => 0.2126 * p[0] + 0.7152 * p[1] + 0.0722 * p[2]
const hex = (p) => "#" + p.map((v) => Math.round(v).toString(16).padStart(2, "0")).join("")
const edge = (j) => { let e = 0; for (let c = 0; c < j.cells[0].length - 8; c++) { let q = 0; for (const row of j.cells) if (L(row[c]) > 80) q++; if (q >= 12) e = c } return e }
const ea = edge(a)
let best = null
for (let s = -3; s <= 3; s++) {
  let same = 0, n = 0
  for (let r = 0; r < 16; r++) for (let c = 3; c < ea - 6; c++) { const q = b.cells[r][c + s]; if (!q) continue; n++; if ((L(a.cells[r][c]) > 78) === (L(q) > 78)) same++ }
  if (n && (!best || same / n > best.agree)) best = { s, agree: same / n }
}
const B = (r, c) => b.cells[r][c + best.s]
const mean = (xs) => xs.length ? [0, 1, 2].map((i) => xs.reduce((t, p) => t + p[i], 0) / xs.length) : [0, 0, 0]
const stats = (get, e) => {
  const lit = [], gap = [], haze = []
  for (let r = 0; r < 16; r++) {
    for (let c = 3; c < e - 6; c++) { const p = get(r, c); (L(p) > 78 ? lit : gap).push(p) }
    for (let c = e + 1; c <= e + 6; c++) { const p = get(r, c); if (p && L(p) < 75) haze.push(p) }
  }
  return { lit: hex(mean(lit)), gap: hex(mean(gap)), share: (lit.length / (lit.length + gap.length)).toFixed(2), edge: hex(mean(Array.from({ length: 16 }, (_, r) => get(r, e)))), haze: hex(mean(haze)) }
}
const eb = edge({ cells: b.cells.map((row) => row.slice(best.s > 0 ? best.s : 0)) }) + (best.s < 0 ? -best.s : 0)
console.log(JSON.stringify({ shift: best.s, litAgreement: +best.agree.toFixed(3), edge: { clip: ea, piece: eb }, clip: stats((r, c) => a.cells[r][c], ea), piece: stats(B, ea) }))
