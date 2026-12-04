// Colour: decode and encode video the way a browser does, so a colour sampled from our
// frames is the colour the user sees, and a colour we record is the colour X shows.
//
// X's clips (H.264, yuv420p) carry no colour tags. Browsers decode an untagged stream as
// BT.709, limited (tv) range; ffmpeg's default conversion uses BT.601, which shifted every
// colour we sampled (the terrain's ground came out #022512; the browser shows #002213).
//
//   import { browserRgb, BROWSER_ENCODE, BROWSER_TAGS } from "./video-colour.mjs"
//   ffmpeg -i clip.mp4 -vf "fps=60,${browserRgb("clip.mp4")}" f%04d.png
//   ffmpeg -i f%05d.png -vf "${BROWSER_ENCODE}" ...BROWSER_TAGS -c:v libx264 out.mp4
//
// browserRgb honours a stream's own tags (matrix and range) when it has them, and assumes
// BT.709 + tv range when it doesn't. The output is full-range RGB (rgb24). Images and
// GIFs are already RGB: for them it's just format=rgb24.

import { spawnSync } from "node:child_process"

import ffmpeg from "ffmpeg-static"

// ffmpeg's colour space names (as `ffmpeg -i` prints them) → the scale filter's matrix names.
const MATRIX = {
  bt709: "bt709",
  bt470bg: "bt470",
  smpte170m: "smpte170m",
  bt601: "bt601",
  fcc: "fcc",
  smpte240m: "smpte240m",
  bt2020nc: "bt2020",
  bt2020c: "bt2020",
}
// The browser's assumption for a stream with no tags.
const DEFAULT = { matrix: "bt709", range: "tv" }
// Chroma interpolated (not repeated) and rounded accurately, as a GPU decode does.
const FLAGS = "accurate_rnd+full_chroma_int"

// Split on commas that aren't inside brackets: "h264 (High) (avc1 / x), yuv420p(tv, bt709, progressive), 1080x1350"
function topLevel(text) {
  const parts = []
  let depth = 0
  let start = 0
  for (let i = 0; i < text.length; i++) {
    if (text[i] === "(") depth++
    else if (text[i] === ")") depth--
    else if (text[i] === "," && depth === 0) {
      parts.push(text.slice(start, i).trim())
      start = i + 1
    }
  }
  parts.push(text.slice(start).trim())
  return parts
}

const cache = new Map()

/**
 * The first video stream's pixel format and colour tags, and what a browser would decode it
 * with: { pixFmt, yuv, tagged: { matrix, range }, matrix, range }.
 */
export function videoColour(file) {
  if (cache.has(file)) return cache.get(file)
  const info = spawnSync(ffmpeg, ["-hide_banner", "-i", file], { encoding: "utf8" }).stderr ?? ""
  const line = info.match(/Stream #\d+:\d+.*?: Video: (.*)/)?.[1] ?? ""
  const fmt = topLevel(line)[1] ?? ""
  const pixFmt = fmt.match(/^[\w]+/)?.[0] ?? ""
  const inner = fmt.match(/\((.*)\)/)?.[1] ?? ""
  const tokens = inner.split(",").map((t) => t.trim())
  const tagged = { matrix: null, range: null }
  for (const t of tokens) {
    if (t === "tv" || t === "pc") tagged.range = t
    else if (MATRIX[t.split("/")[0]]) tagged.matrix = MATRIX[t.split("/")[0]]
  }
  // yuvj formats are full range by definition (old JPEG-style streams).
  if (!tagged.range && /^yuvj/.test(pixFmt)) tagged.range = "pc"
  const yuv = /^(yuv|nv|p0|p2|y2|uyvy|yuyv|ayuv|v210|v30)/.test(pixFmt)
  const result = { pixFmt, yuv, tagged, matrix: tagged.matrix ?? DEFAULT.matrix, range: tagged.range ?? DEFAULT.range }
  cache.set(file, result)
  return result
}

/**
 * The filter that turns a video's frames into full-range RGB the way a browser shows them:
 * "scale=in_color_matrix=…:in_range=…:out_range=pc:flags=…,format=rgb24". Put it in the
 * filter chain before anything that reads or writes RGB (PNG output, rgb24 rawvideo).
 */
export function browserRgb(file) {
  const c = videoColour(file)
  if (!c.yuv) return "format=rgb24"
  return `scale=in_color_matrix=${c.matrix}:in_range=${c.range}:out_range=pc:flags=${FLAGS},format=rgb24`
}

/** One line for logs: how a video is being decoded. */
export function describeColour(file) {
  const c = videoColour(file)
  if (!c.yuv) return `${c.pixFmt || "unknown format"}: already RGB`
  const tags = c.tagged.matrix || c.tagged.range ? `tagged ${[c.tagged.matrix, c.tagged.range].filter(Boolean).join(", ")}` : "untagged"
  return `${c.pixFmt}, ${tags}: decoded as ${c.matrix}, ${c.range} range (as a browser does)`
}

/** RGB frames → H.264-ready yuv420p, BT.709 limited range, even size. */
export const BROWSER_ENCODE = `scale=trunc(iw/2)*2:trunc(ih/2)*2:out_color_matrix=bt709:out_range=tv:flags=${FLAGS},format=yuv420p`

/** The stream tags that say so, for ffmpeg's output options. */
export const BROWSER_TAGS = ["-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-color_range", "tv"]
