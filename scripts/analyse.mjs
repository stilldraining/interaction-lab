// Motion analyser: measures how something moves in a video and identifies the curve.
//
//   npm run analyse -- <video.mp4 | reference/<name>> --row <y> [options]
//
// It reads one horizontal line of pixels from every frame, finds the element that
// matches --match on that line, and tracks its left edge, right edge, centre and
// width. Each separate move is fitted two ways:
//   - a damped spring (reported as Motion's visualDuration and bounce, plus
//     stiffness and damping), and
//   - a CSS cubic-bezier with a duration,
// and the better fit says which kind of animation it probably is. Each move is also
// compared with library defaults and named presets (scripts/analyse-presets.mjs).
// Repeated (stale) frames are left out of the fit. Writes
// analysis/<label>.json and an SVG plot per move next to the video.
//
// Options
//   --row <y>          video pixel row to read (required)
//   --x0 <x> --x1 <x>  only look between these columns
//   --match <rule>     which pixels belong to the element:
//                        bright>N (default bright>240), dark<N,
//                        or near:#rrggbb:tol (colour distance under tol)
//   --gap <px>         join matching runs separated by less than this (default 24),
//                        so text or icons inside the element don't split it
//   --from <s> --to <s>  time window to analyse
//   --label <name>     output name (default: track)
//   --min <px>         ignore moves smaller than this (default 4)
//
// Calibration: `npm run record -- analyse-calibration` records scripts/analyse-calibration.html,
// seven lanes of known springs and eases (rows 72, 166 … 636, 94px apart). Each should
// come back within a few percent, and the presets lanes by name.

import { execFileSync } from "node:child_process"
import { existsSync, mkdirSync, readdirSync, writeFileSync } from "node:fs"
import path from "node:path"
import ffmpeg from "ffmpeg-static"
import { easePresets, springPresets } from "./analyse-presets.mjs"
import { browserRgb } from "./video-colour.mjs"

// ---------- arguments ----------
const args = process.argv.slice(2)
const flag = (name, fallback) => {
  const i = args.indexOf(`--${name}`)
  return i >= 0 ? args[i + 1] : fallback
}
const input = args.find((a, i) => !a.startsWith("--") && !args[i - 1]?.startsWith("--"))
if (!input || flag("row") === undefined) {
  console.error("Usage: npm run analyse -- <video.mp4 | reference/<name>> --row <y> [--x0 --x1 --match --gap --from --to --label --min]")
  process.exit(1)
}

// A reference folder: use its source video.
let video = input
let outDir
if (existsSync(input) && !input.endsWith(".mp4")) {
  const source = path.join(input, "source")
  const mp4 = existsSync(source) && readdirSync(source).find((f) => f.endsWith(".mp4"))
  if (!mp4) throw new Error(`No source video in ${source}`)
  video = path.join(source, mp4)
  outDir = path.join(input, "analysis")
} else {
  outDir = path.join(path.dirname(video), "analysis", path.basename(video, ".mp4"))
}
mkdirSync(outDir, { recursive: true })

const row = Number(flag("row"))
const label = flag("label", "track")
const gap = Number(flag("gap", 24))
const minMove = Number(flag("min", 4))
const from = flag("from")
const to = flag("to")

// ---------- read the video ----------
const probe = (() => {
  try {
    execFileSync(ffmpeg, ["-i", video], { stdio: "pipe" })
  } catch (error) {
    return String(error.stderr)
  }
  return ""
})()
const size = probe.match(/(\d{2,5})x(\d{2,5})[, ]/)
const fpsMatch = probe.match(/([\d.]+) fps/)
if (!size || !fpsMatch) throw new Error("Could not read the video's size and frame rate")
const width = Number(size[1])
const fps = Number(fpsMatch[1])
const x0 = Number(flag("x0", 0))
const x1 = Number(flag("x1", width - 1))

const frames = execFileSync(
  ffmpeg,
  [
    ...(from ? ["-ss", from] : []),
    ...(to ? ["-to", to] : []),
    "-i", video,
    "-vf", `${browserRgb(video)},crop=${width}:1:0:${row}`,
    "-f", "rawvideo", "-pix_fmt", "rgb24", "-",
  ],
  { maxBuffer: 1 << 30, stdio: ["ignore", "pipe", "ignore"] }
)
const count = Math.floor(frames.length / (width * 3))
const startTime = from ? Number(from) : 0

// ---------- the matching rule ----------
// Each rule scores a pixel: above 0 belongs to the element, below 0 doesn't. Edges
// are placed where the score crosses 0 between two pixels, so they move in
// sub-pixel steps as an antialiased edge fades from one pixel to the next.
const rule = flag("match", "bright>240")
const score = (() => {
  let m
  if ((m = rule.match(/^bright>(\d+)$/))) {
    const n = Number(m[1])
    return (r, g, b) => (r + g + b) / 3 - n
  }
  if ((m = rule.match(/^dark<(\d+)$/))) {
    const n = Number(m[1])
    return (r, g, b) => n - (r + g + b) / 3
  }
  if ((m = rule.match(/^near:#([0-9a-f]{6}):(\d+)$/i))) {
    const c = parseInt(m[1], 16)
    const [cr, cg, cb] = [(c >> 16) & 255, (c >> 8) & 255, c & 255]
    const tol = Number(m[2])
    return (r, g, b) => tol - Math.hypot(r - cr, g - cg, b - cb)
  }
  throw new Error(`Unknown --match rule: ${rule}`)
})()

// ---------- track edges ----------
// Per frame: the widest run of matching pixels (after joining small gaps).
const samples = []
for (let f = 0; f < count; f++) {
  const base = f * width * 3
  const at = (x) => score(frames[base + x * 3], frames[base + x * 3 + 1], frames[base + x * 3 + 2])
  const runs = []
  let start = -1
  let lastEnd = -Infinity
  for (let x = x0; x <= x1; x++) {
    const on = at(x) > 0
    if (on && start < 0) {
      if (x - lastEnd < gap && runs.length) start = runs.pop()[0]
      else start = x
    }
    if (!on && start >= 0) {
      runs.push([start, x - 1])
      lastEnd = x - 1
      start = -1
    }
  }
  if (start >= 0) runs.push([start, x1])
  const best = runs.sort((a, b) => b[1] - b[0] - (a[1] - a[0]))[0]
  const t = startTime + f / fps
  if (!best) {
    samples.push({ t, left: NaN, right: NaN, centre: NaN, width: NaN })
    continue
  }
  // Where the score crosses 0 between the edge pixel and the one outside it.
  const cross = (inside, outside) => {
    if (outside < x0 || outside > x1) return inside
    const a = at(inside), b = at(outside)
    return inside + (outside - inside) * (a / (a - b))
  }
  const left = cross(best[0], best[0] - 1)
  const right = cross(best[1], best[1] + 1)
  samples.push({ t, left, right, centre: (left + right) / 2, width: right - left })
}

// ---------- split into moves ----------
// A move runs from the last still frame before the signal changes to the first
// frame after which it stays within `still` px for `settle` frames.
function moves(key) {
  const still = 0.75
  const settle = Math.round(fps * 0.15)
  const out = []
  let i = 1
  while (i < samples.length) {
    const prev = samples[i - 1][key]
    const cur = samples[i][key]
    if (!Number.isFinite(prev) || !Number.isFinite(cur) || Math.abs(cur - prev) <= still) {
      i++
      continue
    }
    const begin = i - 1
    let end = i
    let calm = 0
    for (let j = i + 1; j < samples.length; j++) {
      const d = Math.abs(samples[j][key] - samples[j - 1][key])
      if (!Number.isFinite(d)) break
      calm = d <= still ? calm + 1 : 0
      end = j
      if (calm >= settle) break
    }
    const settledAt = end - calm
    const travel = samples[settledAt][key] - samples[begin][key]
    if (Math.abs(travel) >= minMove) out.push({ begin, end, settledAt })
    i = end + 1
  }
  return out
}

// ---------- curve models ----------
// Normalised progress (0 at the start value, 1 at the settled value) against time
// since the move began. Both models have a start offset t0 (the true start falls
// between frames).
function springAt(t, omega, zeta) {
  if (t <= 0) return 0
  if (zeta < 1) {
    const wd = omega * Math.sqrt(1 - zeta * zeta)
    return 1 - Math.exp(-zeta * omega * t) * (Math.cos(wd * t) + ((zeta * omega) / wd) * Math.sin(wd * t))
  }
  if (zeta === 1) return 1 - Math.exp(-omega * t) * (1 + omega * t)
  const r = Math.sqrt(zeta * zeta - 1)
  const a = -omega * (zeta - r)
  const b = -omega * (zeta + r)
  return 1 + (b * Math.exp(a * t) - a * Math.exp(b * t)) / (a - b)
}
function bezierAt(t, duration, [x1, y1, x2, y2]) {
  if (t <= 0) return 0
  if (t >= duration) return 1
  const target = t / duration
  const bx = (u) => 3 * (1 - u) ** 2 * u * x1 + 3 * (1 - u) * u * u * x2 + u ** 3
  const by = (u) => 3 * (1 - u) ** 2 * u * y1 + 3 * (1 - u) * u * u * y2 + u ** 3
  let lo = 0, hi = 1, u = target
  for (let k = 0; k < 40; k++) {
    u = (lo + hi) / 2
    if (bx(u) < target) lo = u
    else hi = u
  }
  return by(u)
}

// Nelder–Mead minimiser.
function minimise(fn, start, steps, iterations = 400) {
  const n = start.length
  let simplex = [start, ...start.map((_, i) => start.map((v, j) => (i === j ? v + steps[j] : v)))]
  let scores = simplex.map(fn)
  for (let k = 0; k < iterations; k++) {
    const order = scores.map((s, i) => [s, i]).sort((a, b) => a[0] - b[0]).map(([, i]) => i)
    simplex = order.map((i) => simplex[i])
    scores = order.map((i) => scores[i])
    const centroid = Array.from({ length: n }, (_, j) => simplex.slice(0, n).reduce((a, p) => a + p[j], 0) / n)
    const towards = (p, f) => centroid.map((c, j) => c + f * (p[j] - c))
    const reflected = towards(simplex[n], -1)
    const rs = fn(reflected)
    if (rs < scores[0]) {
      const expanded = towards(simplex[n], -2)
      const es = fn(expanded)
      ;[simplex[n], scores[n]] = es < rs ? [expanded, es] : [reflected, rs]
    } else if (rs < scores[n - 1]) {
      ;[simplex[n], scores[n]] = [reflected, rs]
    } else {
      const contracted = towards(simplex[n], 0.5)
      const cs = fn(contracted)
      if (cs < scores[n]) [simplex[n], scores[n]] = [contracted, cs]
      else {
        simplex = simplex.map((p) => p.map((v, j) => simplex[0][j] + 0.5 * (v - simplex[0][j])))
        scores = simplex.map(fn)
      }
    }
  }
  const best = scores.indexOf(Math.min(...scores))
  return { params: simplex[best], score: scores[best] }
}

// When the page misses a frame, the recording shows the same picture twice: a step
// of almost nothing between two big ones. That sample is stale, so leave it out.
// Time itself is unaffected, since animations run on the clock, not on frames (a
// missed frame only makes the next step bigger), so every kept sample keeps its time.
function freshSamples(values) {
  return values
    .map((_, i) => i)
    .filter((i) => {
      const d = values[i] - values[i - 1]
      const before = values[i - 1] - values[i - 2]
      const after = values[i + 1] - values[i]
      const steady =
        Number.isFinite(before) &&
        Number.isFinite(after) &&
        Math.sign(before) === Math.sign(after) &&
        Math.min(Math.abs(before), Math.abs(after)) > 2
      return !(steady && Math.abs(d) < 0.2 * Math.min(Math.abs(before), Math.abs(after)))
    })
}

// Spring natural frequency and damping ratio for a preset.
function presetSpring(p) {
  if (p.visual) return { omega: (2 * Math.PI) / (1.2 * p.visual[0]), zeta: 1 - p.visual[1] }
  if (p.perceptual) return { omega: (2 * Math.PI) / p.perceptual[0], zeta: 1 - p.perceptual[1] }
  return { omega: Math.sqrt(p.stiffness / p.mass), zeta: p.damping / (2 * Math.sqrt(p.stiffness * p.mass)) }
}

function fitPoints(points) {
  const rmse = (curve) => Math.sqrt(points.reduce((a, { t, p }) => a + (curve(t) - p) ** 2, 0) / points.length)
  const tEnd = points[points.length - 1].t
  const settled = points.find((p, i) => points.slice(i).every((q) => Math.abs(q.p - 1) < 0.01))
  const settleGuess = Math.max(0.08, settled?.t ?? tEnd * 0.6)
  const t0Bad = (t0) => t0 < -0.05 || t0 > 0.1

  // Spring: [t0, log omega, zeta], from a spread of starts.
  let spring = null
  for (const zeta0 of [0.3, 0.6, 0.9, 1.3])
    for (const w0 of [6, 14, 30]) {
      const r = minimise(
        ([t0, logw, zeta]) => (zeta <= 0.02 || zeta > 3 || t0Bad(t0) ? 1e9 : rmse((t) => springAt(t - t0, Math.exp(logw), zeta))),
        [0, Math.log(w0), zeta0],
        [0.01, 0.4, 0.15],
        300
      )
      if (!spring || r.score < spring.score) spring = r
    }

  // Named presets. Springs only shift in time; eases also get their own duration.
  const springMatches = springPresets
    .map((preset) => {
      const { omega, zeta } = presetSpring(preset)
      const r = minimise(([t0]) => (t0Bad(t0) ? 1e9 : rmse((t) => springAt(t - t0, omega, zeta))), [0], [0.01], 80)
      return { name: preset.name, rmse: r.score }
    })
    .sort((a, b) => a.rmse - b.rmse)
  const easeMatches = easePresets
    .map((preset) => {
      const r = minimise(
        ([t0, d]) => (d <= 0.02 || t0Bad(t0) ? 1e9 : rmse((t) => bezierAt(t - t0, d, preset.curve))),
        [0, settleGuess],
        [0.01, 0.05],
        150
      )
      return { name: preset.name, curve: preset.curve, rmse: r.score, duration: r.params[1] }
    })
    .sort((a, b) => a.rmse - b.rmse)

  // Free bezier: [t0, duration, x1, y1, x2, y2], starting from the closest presets.
  let bezier = null
  for (const start of easeMatches.slice(0, 5)) {
    const r = minimise(
      ([t0, d, ...c]) =>
        d <= 0.02 || c[0] < 0 || c[0] > 1 || c[2] < 0 || c[2] > 1 || t0Bad(t0) ? 1e9 : rmse((t) => bezierAt(t - t0, d, c)),
      [0, start.duration, ...start.curve],
      [0.01, 0.05, 0.1, 0.1, 0.1, 0.1]
    )
    if (!bezier || r.score < bezier.score) bezier = r
  }
  return { spring, bezier, springMatches, easeMatches }
}

function fit(key, move) {
  const { begin, end, settledAt } = move
  const v0 = samples[begin][key]
  const v1 = samples[settledAt][key]
  const values = samples.slice(begin, end + 1).map((s) => s[key])
  const kept = freshSamples(values)
  const points = kept.map((i) => ({ t: i / fps, p: (values[i] - v0) / (v1 - v0) }))
  const { spring, bezier, springMatches, easeMatches } = fitPoints(points)

  const [st0, slogw, zeta] = spring.params
  const omega = Math.exp(slogw)
  const bounce = Math.max(0, 1 - zeta)
  const visualDuration = (2 * Math.PI) / (1.2 * omega)
  const [bt0, bd, ...bc] = bezier.params

  // Direct measurements, independent of any model.
  const peak = Math.max(...points.map((p) => p.p))
  const reach = (level) => points.find((p) => p.p >= level)?.t
  const settleTime = (() => {
    for (let i = points.length - 1; i >= 0; i--) if (Math.abs(points[i].p - 1) > 0.02) return points[Math.min(points.length - 1, i + 1)].t
    return 0
  })()
  // A preset "matches" when it fits about as well as the free curve does, and only
  // for the kind of curve the move looks like.
  const verdict = spring.score < bezier.score * 0.8 ? "spring" : bezier.score < spring.score * 0.8 ? "bezier" : "either"
  const close = (rmse, free, kind) => verdict !== kind && rmse <= free * 2 + 0.002
  const round = (v, n = 3) => +v.toFixed(n)

  return {
    key,
    from: v0,
    to: v1,
    travelPx: v1 - v0,
    startsAt: round(samples[begin].t),
    staleFramesDropped: values.length - kept.length,
    measured: {
      overshoot: round(Math.max(0, peak - 1)),
      rise10to90: reach(0.9) !== undefined && reach(0.1) !== undefined ? round(reach(0.9) - reach(0.1)) : null,
      settleWithin2pct: round(settleTime),
    },
    spring: {
      rmse: round(spring.score, 4),
      visualDuration: round(visualDuration),
      bounce: round(bounce),
      dampingRatio: round(zeta),
      stiffness: round(omega * omega, 1),
      damping: round(2 * zeta * omega, 2),
      startOffset: round(st0),
    },
    bezier: {
      rmse: round(bezier.score, 4),
      duration: round(bd),
      cubicBezier: bc.map((v) => round(v)),
      startOffset: round(bt0),
    },
    verdict,
    presets: {
      springs: springMatches
        .slice(0, 3)
        .map((m) => ({ ...m, rmse: round(m.rmse, 4), matches: close(m.rmse, spring.score, "bezier") })),
      eases: easeMatches.slice(0, 3).map((m) => ({
        name: m.name,
        curve: m.curve,
        duration: round(m.duration),
        rmse: round(m.rmse, 4),
        matches: close(m.rmse, bezier.score, "spring"),
      })),
    },
    points,
    curves: {
      spring: (t) => springAt(t - st0, omega, zeta),
      bezier: (t) => bezierAt(t - bt0, bd, bc),
    },
  }
}

// ---------- plot ----------
function plot(result, file) {
  const W = 520, H = 260, pad = 36
  const tMax = result.points[result.points.length - 1].t
  const pMin = Math.min(-0.05, ...result.points.map((p) => p.p))
  const pMax = Math.max(1.1, ...result.points.map((p) => p.p))
  const X = (t) => pad + (t / tMax) * (W - pad * 2)
  const Y = (p) => H - pad - ((p - pMin) / (pMax - pMin)) * (H - pad * 2)
  const line = (curve) =>
    Array.from({ length: 160 }, (_, i) => {
      const t = (i / 159) * tMax
      return `${i ? "L" : "M"}${X(t).toFixed(1)},${Y(curve(t)).toFixed(1)}`
    }).join("")
  const dots = result.points.map((p) => `<circle cx="${X(p.t).toFixed(1)}" cy="${Y(p.p).toFixed(1)}" r="2.4" fill="#111"/>`).join("")
  const s = result.spring, b = result.bezier
  writeFileSync(
    file,
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" font-family="ui-sans-serif,system-ui" font-size="11">
<rect width="${W}" height="${H}" fill="#fff"/>
<line x1="${pad}" x2="${W - pad}" y1="${Y(1)}" y2="${Y(1)}" stroke="#ddd" stroke-dasharray="4 3"/>
<line x1="${pad}" x2="${W - pad}" y1="${Y(0)}" y2="${Y(0)}" stroke="#ddd"/>
<path d="${line(result.curves.bezier)}" fill="none" stroke="#e08a00" stroke-width="2"/>
<path d="${line(result.curves.spring)}" fill="none" stroke="#2f6fde" stroke-width="2"/>
${dots}
<text x="${pad}" y="16" fill="#111">${result.key} · ${result.travelPx.toFixed(0)}px · verdict: ${result.verdict}</text>
<text x="${pad}" y="${H - 10}" fill="#2f6fde">spring ${s.visualDuration}s, bounce ${s.bounce} (rmse ${s.rmse})</text>
<text x="${W / 2 + 10}" y="${H - 10}" fill="#e08a00">bezier ${b.duration}s [${b.cubicBezier.join(", ")}] (rmse ${b.rmse})</text>
<text x="${W - pad}" y="${Y(1) - 4}" text-anchor="end" fill="#999">settled</text>
</svg>`
  )
}

// ---------- run ----------
const keys = ["left", "right", "centre", "width"]
const results = []
for (const key of keys) {
  for (const [n, move] of moves(key).entries()) {
    const result = fit(key, move)
    const name = `${label}-${key}-${n + 1}`
    plot(result, path.join(outDir, `${name}.svg`))
    const { points, curves, ...summary } = result
    results.push({ name, ...summary })
  }
}
writeFileSync(
  path.join(outDir, `${label}.json`),
  JSON.stringify({ video, row, match: rule, fps, frames: count, moves: results, samples }, null, 1)
)

console.log(`${count} frames at ${fps}fps, row ${row}, match ${rule}`)
for (const r of results) {
  console.log(
    `${r.name.padEnd(22)} t=${String(r.startsAt).padEnd(6)} ${String(Math.round(r.travelPx)).padStart(5)}px  ` +
      `spring ${r.spring.visualDuration}s b${r.spring.bounce} (${r.spring.rmse})  ` +
      `bezier ${r.bezier.duration}s [${r.bezier.cubicBezier.join(",")}] (${r.bezier.rmse})  → ${r.verdict}` +
      `  overshoot ${r.measured.overshoot}${r.staleFramesDropped ? `  (${r.staleFramesDropped} stale frames dropped)` : ""}`
  )
  const named = (list) => list.filter((m) => m.matches).map((m) => m.name + (m.duration ? ` ${m.duration}s` : ""))
  const matches = [...named(r.presets.springs), ...named(r.presets.eases)]
  if (matches.length) console.log(`    matches: ${matches.join(" | ")}`)
}
console.log(`Wrote ${path.relative(process.cwd(), outDir)}`)
