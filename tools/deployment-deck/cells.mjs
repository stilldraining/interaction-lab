// Fits the LED grid in a full-resolution clip frame and reads every cell's colour.
// Column and row centres come from the profile's cell plateaus (fitted as a line),
// then each cell is the mean of the 3 × 3 px at its centre.
// node tools/deployment-deck/cells.mjs <frame.png> [--json out.json] [--pitch lo,hi] (default 8.8,9.0 clip px) [--row y]
import sharp from "sharp"
import { writeFileSync } from "fs"
const args = process.argv.slice(2)
const file = args[0]
const out = args.includes("--json") ? args[args.indexOf("--json") + 1] : null
const { data, info } = await sharp(file).raw().toBuffer({ resolveWithObject: true })
const W = info.width, ch = info.channels
const px = (x, y) => { const i = (y * W + x) * ch; return [data[i], data[i + 1], data[i + 2]] }
const lum = (p) => 0.2126 * p[0] + 0.7152 * p[1] + 0.0722 * p[2]
// --row y: the first cell row's centre (clip px), default the Installing card's 994.5
const rowY = args.includes("--row") ? Number(args[args.indexOf("--row") + 1]) : 994.5
const X0 = 815, X1 = 2414, Y0 = Math.round(rowY - 6.5), Y1 = Math.round(rowY + 139.5)
const prof = (horiz) => {
  const a = []
  if (horiz) for (let x = X0; x < X1; x++) { let s = 0; for (let y = Y0; y < Y1; y++) s += lum(px(x, y)); a.push(s) }
  else for (let y = Y0; y < Y1; y++) { let s = 0; for (let x = X0; x < X1; x++) s += lum(px(x, y)); a.push(s) }
  // box-smooth over 5 px so the fit lands on the plateau centre
  return a.map((_, i) => { let t = 0, n = 0; for (let k = -2; k <= 2; k++) if (a[i + k] !== undefined) { t += a[i + k]; n++ } return t / n })
}
// Centres: for a pitch p and offset o, score = sum of profile at o + k p (sub-pixel, linear).
const fit = (a, lo, hi) => {
  let best = null
  for (let p = lo; p <= hi; p += 0.0025)
    for (let o = 0; o < p; o += 0.05) {
      let s = 0, n = 0
      for (let c = o; c < a.length - 1; c += p) { const i = Math.floor(c), f = c - i; s += a[i] * (1 - f) + a[i + 1] * f; n++ }
      s /= n
      if (!best || s > best.s) best = { p, o, s }
    }
  return best
}
const [plo, phi] = args.includes("--pitch") ? args[args.indexOf("--pitch") + 1].split(",").map(Number) : [8.8, 9.0]
const fc = fit(prof(true), plo, phi)
const fr = fit(prof(false), plo, phi)
const cx = (c) => X0 + fc.o + c * fc.p
const cy = (r) => Y0 + fr.o + r * fr.p
const cols = Math.floor((X1 - X0 - fc.o) / fc.p) + 1
const rows = Math.floor((Y1 - Y0 - fr.o) / fr.p) + 1
const cells = []
for (let r = 0; r < rows; r++) {
  const row = []
  for (let c = 0; c < cols; c++) {
    const x = Math.round(cx(c)), y = Math.round(cy(r))
    const s = [0, 0, 0]
    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { const p = px(x + dx, y + dy); s[0] += p[0]; s[1] += p[1]; s[2] += p[2] }
    row.push(s.map((v) => Math.round(v / 9)))
  }
  cells.push(row)
}
const res = { file, col: { pitch: +fc.p.toFixed(4), first: +cx(0).toFixed(2), count: cols }, row: { pitch: +fr.p.toFixed(4), first: +cy(0).toFixed(2), count: rows }, cells }
if (out) writeFileSync(out, JSON.stringify(res))
console.log(JSON.stringify({ col: res.col, row: res.row }))
