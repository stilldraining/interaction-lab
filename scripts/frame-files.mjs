// Shared helpers for folders of numbered frames (f001.png, f0001.png …): list them in
// number order (text order puts f1000 between f100 and f101), find frame n whatever its
// padding, and read the frame tool's record. Used by the frame, sheet and measuring tools.

import { existsSync, readFileSync, readdirSync } from "node:fs"
import path from "node:path"

const FRAME = /^f(\d+)\.png$/i

/** Numeric order for frame file names: f2.png < f10.png < f100.png < f1000.png. */
export const byFrameNumber = (a, b) => frameNumber(a) - frameNumber(b) || a.localeCompare(b)

/** The number in a frame file's name (f0373.png → 373), or NaN. */
export function frameNumber(name) {
  const m = path.basename(name).match(FRAME) ?? path.basename(name).match(/(\d+)\.png$/i)
  return m ? Number(m[1]) : NaN
}

/** Every frame in a folder, in number order: [{ n, file }]. */
export function listFrames(dir) {
  return readdirSync(dir)
    .filter((f) => FRAME.test(f))
    .map((f) => ({ n: frameNumber(f), file: path.join(dir, f) }))
    .sort((a, b) => a.n - b.n)
}

/** A lookup from frame number to file, for folders padded to any width. */
export function frameIndex(dir) {
  return new Map(listFrames(dir).map(({ n, file }) => [n, file]))
}

/** The frame tool's record (frames.json) for a folder, or null. */
export function readRecord(dir) {
  const file = path.join(dir, "frames.json")
  return existsSync(file) ? JSON.parse(readFileSync(file, "utf8")) : null
}

/** "f0373" with the folder's own padding (at least 3 digits). */
export const frameLabel = (n, pad = 4) => `f${String(n).padStart(pad, "0")}`
