// Ring radius per frame: along the line from an origin toward a target point, the
// distance of the strongest magenta (R + B − 2G) peak, for every frame in a folder.
// Works on reference frames (npm run frames:ref) and piece frames alike.
//
//   npm run measure:ring -- <frames dir> <origin x> <origin y> <target x> <target y> [width height]
//
// Frames are scaled to width × height (default 1200 × 920) before sampling.
import { execFileSync } from "node:child_process"
import { readdirSync } from "node:fs"
import ffmpeg from "ffmpeg-static"
import { byFrameNumber, frameNumber } from "./frame-files.mjs"
const [dir, ox, oy, tx, ty, W = 1200, H = 920] = process.argv.slice(2)
const dx = tx - ox, dy = ty - oy, len = Math.hypot(dx, dy)
const out = []
// In frame-number order (text order puts f1000 between f100 and f101).
for (const f of readdirSync(dir).filter((n) => n.endsWith(".png")).sort(byFrameNumber)) {
  const b = execFileSync(ffmpeg, ["-v", "error", "-i", `${dir}/${f}`, "-vf", `scale=${W}:${H}`, "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], { maxBuffer: 1 << 27 })
  let best = 0, at = 0
  for (let r = 20; r < len; r += 2) {
    const x = Math.round(+ox + dx * r / len), y = Math.round(+oy + dy * r / len)
    let s = 0
    for (let k = -2; k <= 2; k++) { const i = ((y + k) * +W + x) * 3; s += b[i] + b[i + 2] - 2 * b[i + 1] }
    if (s > best) { best = s; at = r }
  }
  out.push(`${String(frameNumber(f)).padStart(3, "0")}:${best > 150 ? at : "-"}`)
}
console.log(out.join(" "))
