// Pair frames: puts reference frames (top row) over piece frames (middle row) and
// their difference (bottom row), N frames across, for side-by-side review. Local
// only: reference media is never published.
//
//   npm run frames:pair -- <ref dir> <piece dir> <out.png> [--start 1] [--count 6]
//        [--crop w:h:x:y] [--width 350] [--no-diff]

import { execFileSync } from "node:child_process"
import path from "node:path"

import ffmpeg from "ffmpeg-static"

const args = process.argv.slice(2)
const opt = (flag, fallback) => (args.includes(flag) ? args[args.indexOf(flag) + 1] : fallback)
const [ref, mine, out] = args.filter((a, i) => !a.startsWith("--") && !args[i - 1]?.startsWith("--"))
if (!ref || !mine || !out) {
  console.error("Usage: npm run frames:pair -- <ref dir> <piece dir> <out.png> [--start 1] [--count 6] [--crop w:h:x:y] [--width 350] [--no-diff]")
  process.exit(1)
}
const start = opt("--start", "1")
const count = Number(opt("--count", 6))
const crop = opt("--crop")
const width = opt("--width", "350")
const diff = !args.includes("--no-diff")
const prep = (i) => `[${i}]${crop ? `crop=${crop},` : ""}scale=${width}:-2,tile=${count}x1`
const inputs = [ref, mine].flatMap((dir) => ["-start_number", start, "-i", path.join(dir, "f%03d.png")])
const graph = diff
  ? `${prep(0)}[a];${prep(1)}[b];[a]split[a1][a2];[b]split[b1][b2];[a2][b2]blend=all_mode=difference[d];[a1][b1][d]vstack=3`
  : `${prep(0)}[a];${prep(1)}[b];[a][b]vstack`
execFileSync(ffmpeg, ["-v", "error", "-y", ...inputs, "-filter_complex", graph, "-frames:v", "1", out])
console.log(`frames:pair → ${out}`)
