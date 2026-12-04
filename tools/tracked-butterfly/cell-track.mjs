// Per-frame core colour of fixed grid cells in the clip: do they change in steps or gradually?
import { framePath } from "./frame-path.mjs"
import { createRequire } from "node:module"
const req = createRequire("C:/Users/Jack/Documents/Code/ui-interaction-replicator/package.json")
const sharp = req("sharp")
const [dir, from, to, j = "20", k0 = "95", k1 = "105", ch = "b"] = process.argv.slice(2)
const y = Math.round(+(process.env.Y0||406.4) + +(process.env.DY||9.45) * +j)
for (let n = +from; n <= +to; n++) {
  const f = framePath(dir, n)
  const { data, info } = await sharp(f).raw().toBuffer({ resolveWithObject: true })
  const row = []
  for (let k = +k0; k <= +k1; k++) {
    let s = [0, 0, 0], c = 0
    for (const x of [7 * k + 3, 7 * k + 4]) for (let yy = y - 2; yy <= y + 2; yy++) {
      const i = (yy * info.width + x) * info.channels
      s[0] += data[i]; s[1] += data[i + 1]; s[2] += data[i + 2]; c++
    }
    const v = s.map((q) => Math.round(q / c))
    row.push(ch === "b" ? v[2] : ch === "g" ? v[1] : v[0])
  }
  console.log(String(n).padStart(3), row.map((v) => String(v).padStart(4)).join(""))
}

