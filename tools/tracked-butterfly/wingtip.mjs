// The rendered wing's tip, frame by frame: the rightmost pixel where blue beats green by 45
// (rows 300–860), and the frames where it's narrowest (the flaps' deepest folds).
// node tools/tracked-butterfly/wingtip.mjs <dir> from to
import { createRequire } from "node:module"
import { framePath } from "./frame-path.mjs"
const req = createRequire("C:/Users/Jack/Documents/Code/ui-interaction-replicator/package.json")
const sharp = req("sharp")
const [dir, from, to] = process.argv.slice(2)
const xs = []
for (let n = +from; n <= +to; n++) {
  const { data, info } = await sharp(framePath(dir, n)).raw().toBuffer({ resolveWithObject: true })
  let best = 0
  for (let y = 300; y < 860; y += 2)
    for (let x = 1000; x > best; x--) {
      const i = (y * info.width + x) * info.channels
      if (data[i + 2] - data[i + 1] > 45 && data[i + 2] > 90) { best = x; break }
    }
  xs.push(best)
}
const mins = []
for (let i = 3; i < xs.length - 3; i++) if (xs[i] < 820 && xs[i] === Math.min(...xs.slice(i - 3, i + 4))) mins.push(+from + i)
console.log("tip x:", xs.join(" "))
console.log("deepest folds at:", mins.join(" "))
