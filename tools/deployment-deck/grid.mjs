// Finds the LED grid in a full-resolution frame (clip px): the bar well's box, the
// cell columns and rows (pitch, origin, cell width) and each cell's centre colour.
// node tools/deployment-deck/grid.mjs <frame.png> [x0 y0 x1 y1]  -> JSON on stdout
import sharp from "sharp"
const [file, ...box] = process.argv.slice(2)
const [X0, Y0, X1, Y1] = box.length ? box.map(Number) : [790, 960, 2440, 1160]
const { data, info } = await sharp(file).raw().toBuffer({ resolveWithObject: true })
const W = info.width, ch = info.channels
const px = (x, y) => { const i = (y * W + x) * ch; return [data[i], data[i + 1], data[i + 2]] }
const lum = (p) => 0.2126 * p[0] + 0.7152 * p[1] + 0.0722 * p[2]
// Column and row profiles: max over the other axis of luminance (cells are brighter than gaps).
const colProf = [], rowProf = []
for (let x = X0; x < X1; x++) { let s = 0; for (let y = Y0; y < Y1; y++) s += lum(px(x, y)); colProf.push(s / (Y1 - Y0)) }
for (let y = Y0; y < Y1; y++) { let s = 0; for (let x = X0; x < X1; x++) s += lum(px(x, y)); rowProf.push(s / (X1 - X0)) }
const peaks = (prof, off) => {
  const out = []
  for (let i = 2; i < prof.length - 2; i++)
    if (prof[i] >= prof[i - 1] && prof[i] > prof[i + 1] && prof[i] >= prof[i - 2] && prof[i] > prof[i + 2]) out.push(i + off)
  return out
}
console.log(JSON.stringify({ colProf: colProf.map((v) => +v.toFixed(1)), rowProf: rowProf.map((v) => +v.toFixed(1)), X0, Y0 }))
