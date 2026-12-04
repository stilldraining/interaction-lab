// Review views for round 3 (clip above or beside piece, labelled), from the clip's
// full-resolution stills and 60 fps third-size frames and the piece's captures.
// Run from the main folder: node <this> <out dir>
//
// Filming setup (also in film.md): PIECE_FROM_MOUNT=1, viewport 1091 × 720, 60 fps;
// scale 3 for full-size stills, scale 1 for sequences; piece time t = clip time t.
import sharp from "sharp"
import { mkdirSync } from "fs"
import path from "path"
const out = process.argv[2]
mkdirSync(out, { recursive: true })
const R = "reference/x-stoicdesignn-2127646050039267684"
const C = `${R}/captures/deployment-deck`
// Clip frames decoded like a browser (BT.709, limited range), re-extracted in round 3.
const clipFrame = (t) => `${R}/r3/709/s60/f${String(Math.round(t * 60) + 1).padStart(4, "0")}.png`
const label = (text, w, h = 26) => Buffer.from(`<svg width="${w}" height="${h}"><rect width="100%" height="100%" fill="#fff"/><text x="6" y="${h - 8}" font-family="Arial" font-size="16" fill="#000">${text}</text></svg>`)
const page = async (file, W, items) => {
  let H = 0
  for (const it of items) H += it.h
  await sharp({ create: { width: W, height: H, channels: 3, background: "#ffffff" } }).composite(items.flatMap((it, i) => it.parts.map((p) => ({ ...p, top: p.top + items.slice(0, i).reduce((s, x) => s + x.h, 0) })))).png().toFile(path.join(out, file))
}
// 1. Full-size bar stills: clip above piece, left and right halves at 1:1.
const stills = [
  ["Init 1.5 s", `${R}/r3/709/full/t1.50.png`, `${C}/r3-stills/f001.png`, 906],
  ["Cloning 3.9 s", `${R}/r3/709/full/t3.90.png`, `${C}/r3-stills/f002.png`, 950],
  ["Installing 7.0 s", `${R}/r3/709/full/t7.00.png`, `${C}/r3-stills/f003.png`, 994],
  ["Building 10.0 s", `${R}/r3/709/full/t10.00.png`, `${C}/r3-stills/f004.png`, 1039],
  ["Deploying 14.8 s", `${R}/r3/709/full/t14.80.png`, `${C}/r3-stills/f005.png`, 1039],
  ["Failed 30.0 s (piece's run 2 starts ~0.12 s earlier)", `${R}/r3/709/full/t30.00.png`, `${C}/r3-fail3/f001.png`, 1039],
]
let n = 1
for (const [name, clip, piece, row] of stills) {
  for (const [half, left] of [["left", 800], ["right", 1620]]) {
    const area = { left, top: row - 30, width: 820, height: 200 }
    const items = [
      { h: 26, parts: [{ input: label(`${name}, ${half} half, full size 1:1. Top: clip. Bottom: piece.`, 820), left: 0, top: 0 }] },
      { h: 204, parts: [{ input: await sharp(clip).extract(area).png().toBuffer(), left: 0, top: 0 }] },
      { h: 204, parts: [{ input: await sharp(piece).extract(area).png().toBuffer(), left: 0, top: 0 }] },
    ]
    await page(`bar-still-${String(n++).padStart(2, "0")}.png`, 820, items)
  }
}
// 2. The bar over time at working size, 2× nearest: Installing 4.95–6.15 s every 6 frames.
const barTop = (t) => (t < 2.68 ? 301 : t < 4.6 ? 316 : t < 8.4 ? 331 : 346) - 6
for (const [file, t0, t1, step] of [["bar-motion-1.png", 4.95, 5.55, 0.1], ["bar-motion-2.png", 5.65, 6.25, 0.1], ["bar-motion-3.png", 6.8, 7.4, 0.1]]) {
  const items = [{ h: 26, parts: [{ input: label(`Installing bar ${t0}–${t1} s every ${step} s, 2× (nearest). Each pair: clip, then piece.`, 1100), left: 0, top: 0 }] }]
  for (let t = t0; t <= t1 + 1e-6; t += step) {
    const k = Math.round((t - 4.5) * 60) + 1
    const area = { left: 268, top: barTop(t), width: 545, height: 64 }
    const big = (src) => sharp(src).extract(area).resize(1090, 128, { kernel: "nearest" }).png().toBuffer()
    items.push({ h: 22, parts: [{ input: label(`${t.toFixed(2)} s`, 1100, 22), left: 0, top: 0 }] })
    items.push({ h: 130, parts: [{ input: await big(clipFrame(t)), left: 0, top: 0 }] })
    items.push({ h: 136, parts: [{ input: await big(`${C}/r3-run/f${String(k).padStart(3, "0")}.png`), left: 0, top: 0 }] })
  }
  await page(file, 1100, items)
}
// 3. Whole deck at working size, clip | piece: a fold, the Deployed card, the failure.
const deckArea = { left: 230, top: 180, width: 630, height: 360 }
for (const [file, title, times, src, offset] of [
  ["deck-fold.png", "Fold Cloning → Installing", [4.55, 4.6, 4.65, 4.7, 4.75, 4.8, 4.9, 5.05], (t) => `${C}/r3-run/f${String(Math.round((t - 4.5) * 60) + 1).padStart(3, "0")}.png`, 0],
  ["deck-deployed.png", "Deploying → Deployed", [15.35, 15.45, 15.55, 15.65, 15.75, 15.9, 16.1, 16.35], (t) => `${C}/r3-run/f${String(Math.round((t - 4.5) * 60) + 1).padStart(3, "0")}.png`, 0],
  ["deck-fail.png", "Run 2 failing in Building (piece time shown; clip +0.117 s)", [28.9, 29.05, 29.15, 29.25, 29.35, 29.5, 29.7, 29.85], (t) => `${C}/r3-failrun/f${String(Math.round((t - 28.85) * 60) + 1).padStart(3, "0")}.png`, 0.117],
]) {
  const items = [{ h: 26, parts: [{ input: label(`${title}. Left: clip. Right: piece. Working size 1:1.`, 1270), left: 0, top: 0 }] }]
  for (const t of times) {
    items.push({ h: 22, parts: [{ input: label(`${t.toFixed(2)} s`, 1270, 22), left: 0, top: 0 }] })
    items.push({ h: 364, parts: [
      { input: await sharp(clipFrame(t + offset)).extract(deckArea).png().toBuffer(), left: 0, top: 0 },
      { input: await sharp(src(t)).extract(deckArea).png().toBuffer(), left: 640, top: 0 },
    ] })
  }
  for (let i = 0; i < 2; i++) await page(file.replace(".png", `-${i + 1}.png`), 1270, [items[0], ...items.slice(1 + i * 8, 1 + (i + 1) * 8)])
}
console.log("views in", out)
