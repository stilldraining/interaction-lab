// Reference frames: cuts a window of a reference video into numbered PNGs at its
// own frame rate (or a chosen one), for frame-by-frame comparison with a piece.
//
//   npm run frames:ref -- <video> <out dir> --from <s> --to <s> [--fps 54] [--crop w:h:x:y]
//
// Frame 1 is the first frame at or after --from. Use the same --fps for the piece
// (npm run frames:piece) so frame N on both sides is the same moment.
//
// Frames are always resampled to a steady --fps (default 54). Without that, ffmpeg
// pads a variable-frame-rate clip up to its timebase (120 for X's MP4s), writing
// ~2.2 files per real frame, and every frame count comes out ~2.2× too slow.

import { execFileSync } from "node:child_process"
import { mkdirSync } from "node:fs"
import path from "node:path"

import ffmpeg from "ffmpeg-static"

const args = process.argv.slice(2)
const opt = (flag, fallback) => (args.includes(flag) ? args[args.indexOf(flag) + 1] : fallback)
const [video, out] = args.filter((a, i) => !a.startsWith("--") && !args[i - 1]?.startsWith("--"))
if (!video || !out || !args.includes("--from")) {
  console.error("Usage: npm run frames:ref -- <video> <out dir> --from <s> --to <s> [--fps 54] [--crop w:h:x:y]")
  process.exit(1)
}
const from = Number(opt("--from"))
const to = Number(opt("--to", from + 1))
const fps = opt("--fps", "54")
const crop = opt("--crop")
mkdirSync(out, { recursive: true })
const filters = [fps && `fps=${fps}`, crop && `crop=${crop}`].filter(Boolean).join(",")
execFileSync(ffmpeg, [
  "-v", "error", "-y", "-ss", String(from), "-t", String(to - from), "-i", video,
  ...(filters ? ["-vf", filters] : []), path.join(out, "f%03d.png"),
])
console.log(`frames:ref → ${out} (${from}s to ${to}s${fps ? ` at ${fps} fps` : ""})`)
