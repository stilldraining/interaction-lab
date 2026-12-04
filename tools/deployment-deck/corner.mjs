// The bar well's corner: for each row near the top-left corner, the first x whose
// luminance peaks above the card (the 1 CSS px border line). Fits a circle radius.
// node tools/deployment-deck/corner.mjs <frame.png> <left x> <top y>   (clip px, outer box)
import sharp from "sharp"
const [file, L, T] = process.argv.slice(2)
const left = Number(L), top = Number(T)
const { data, info } = await sharp(file).raw().toBuffer({ resolveWithObject: true })
const W = info.width, ch = info.channels
const lum = (x, y) => { const i = (y * W + x) * ch; return 0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2] }
const pts = []
for (let y = top; y < top + 60; y++) {
  // brightest pixel along the row in the first 60 px: the border's centre
  let best = -1, bx = -1
  for (let x = left; x < left + 60; x++) { const v = lum(x, y); if (v > best) { best = v; bx = x } }
  if (best > 28) pts.push([bx, y, +best.toFixed(1)])
}
console.log(pts.map((p) => p.join(",")).join("  "))
// For a circle of radius r tangent to x = left+1.5 and y = top+1.5: x(y) = cx - sqrt(r² - (cy - y)²)
let fit = null
for (let r = 5; r <= 60; r += 0.5) {
  const cx = left + 1.5 + r, cy = top + 1.5 + r
  let err = 0, n = 0
  for (const [x, y] of pts) if (y < cy) { const d = r * r - (cy - y) ** 2; if (d < 0) continue; err += (x - (cx - Math.sqrt(d))) ** 2; n++ }
  if (n > 5 && (!fit || err / n < fit.e)) fit = { r, e: err / n }
}
console.log("radius (clip px)", fit)
