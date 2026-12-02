// Atlas study 5's field parts on textmode.js (by humanbydefinition): a noise
// glyph field cut into bands, contour dots where bands meet, pulse rings, and
// HUD tags. Two drawing paths for comparison:
//   cpu    - a JavaScript loop drawing every cell each frame (push, translate,
//            char, charColor, point, pop)
//   shader - one rect over the grid with a material shader (field-shader.ts)
// No React here; the component only mounts it and shows the HUD tags.

import type { Textmodifier } from "textmode.js"

import { fieldShader } from "./field-shader"

export type FieldMode = "cpu" | "shader"
export type FieldStats = { cols: number; rows: number; jsMs: number; fps: number }
export type FieldTag = { id: number; x: number; y: number; label: string } // x, y in CSS px

type Pulse = { x: number; y: number; start: number }

const HOSTS = ["api-7", "edge-12", "db-3", "cache-9", "worker-21", "auth-4"]
const GRADIENT = ["#ff70ae", "#70a8ff", "#ffd670"]

function gradientAt(t: number) {
  const hex = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))
  const [a, b] = t < 0.5 ? [GRADIENT[0], GRADIENT[1]] : [GRADIENT[1], GRADIENT[2]]
  const k = t < 0.5 ? t * 2 : t * 2 - 1
  const [ar, ag, ab] = hex(a)
  const [br, bg, bb] = hex(b)
  return [ar + (br - ar) * k, ag + (bg - ag) * k, ab + (bb - ab) * k] as const
}

export async function createGlyphField(
  canvas: HTMLCanvasElement,
  mode: FieldMode,
  { onStats, onTag }: { onStats: (s: FieldStats) => void; onTag: (t: FieldTag) => void },
) {
  const { textmode } = await import("textmode.js")
  // Given an existing canvas, create() keeps the canvas's own size (300×150 by
  // default) and ignores width/height. Calling resizeCanvas() inside setup()
  // trips its loading screen, so size the element before creating.
  canvas.width = canvas.clientWidth
  canvas.height = canvas.clientHeight
  const t: Textmodifier = textmode.create({
    canvas,
    width: canvas.clientWidth,
    height: canvas.clientHeight,
    fontSize: 12,
    seed: 7,
  })

  // t.grid exists once the renderer is ready; before that, a 1×1 stand-in.
  const fallback = { cols: 1, rows: 1, cellWidth: 1, cellHeight: 1 }
  const grid = () => t.grid ?? fallback

  let alive = true
  const pulses: Pulse[] = []
  let tagId = 0
  let shader: Awaited<ReturnType<Textmodifier["createMaterialShader"]>> | null = null
  const glyph = { blank: 0, plus: 0, cross: 0, dot: 0, hash: 0 }
  // ASCII only: the bundled UrsaFont draws the wrong shapes for some non-ASCII
  // characters (• comes out as a heart, · as a corner triangle).
  const chars = { blank: " ", plus: "+", cross: "x", dot: "o", hash: "#" }
  const timings: number[] = []
  let aspect = 1

  // Grid cell (centre-based) to CSS px, for the DOM tags.
  const toPx = (gx: number, gy: number) => {
    const cw = canvas.clientWidth / grid().cols
    const ch = canvas.clientHeight / grid().rows
    return { x: (gx + grid().cols / 2) * cw, y: (gy + grid().rows / 2) * ch }
  }

  function pulseAt(gx: number, gy: number) {
    pulses.push({ x: gx, y: gy, start: t.secs })
    if (pulses.length > 4) pulses.shift()
    const { x, y } = toPx(gx, gy)
    onTag({ id: ++tagId, x, y, label: `NEW HOST ${HOSTS[tagId % HOSTS.length]}` })
  }

  t.setup(async () => {
    // The shader writes each glyph's index in the font: its position in
    // `characters`, which also equals its `color` identity (r·255).
    const list = t.font.characters
    for (const key of Object.keys(chars) as (keyof typeof chars)[]) {
      glyph[key] = Math.max(0, list.findIndex((g) => g.character === chars[key]))
    }
    aspect = grid().cellHeight / grid().cellWidth
    // setup() is async: in React's dev double-mount the first instance can be
    // destroyed before it gets here, and compiling on its dead context throws.
    if (mode === "shader" && alive) shader = await t.createMaterialShader(fieldShader)
  })

  t.mousePressed((data) => pulseAt(Math.round(data.position.x), Math.round(data.position.y)))
  t.windowResized(() => t.resizeCanvas(canvas.clientWidth, canvas.clientHeight))

  let nextAuto = 1.5
  t.draw(() => {
    const start = performance.now()
    const time = t.secs
    if (time > nextAuto) {
      nextAuto = time + 2.6
      pulseAt(Math.round((t.random() - 0.5) * grid().cols * 0.8), Math.round((t.random() - 0.5) * grid().rows * 0.8))
    }

    t.background(10, 11, 16)
    const cols = grid().cols
    const rows = grid().rows

    if (mode === "shader" && shader) {
      t.shader(shader)
      t.setUniforms({
        u_time: time,
        u_grid: [cols, rows],
        u_aspect: aspect,
        u_glyphs: [glyph.blank, glyph.plus, glyph.cross, glyph.dot],
        u_glyphHash: glyph.hash,
      })
      for (let k = 0; k < 4; k++) {
        const p = pulses[k]
        t.setUniform(`u_p${k}`, p ? [p.x + cols / 2, p.y + rows / 2, p.start, 1] : [0, 0, 0, 0])
      }
      t.rect(cols, rows)
      t.resetShader()
    } else if (mode === "cpu") {
      drawCpu(t, cols, rows, time, aspect, pulses, chars)
    }

    timings.push(performance.now() - start)
    if (timings.length === 30) {
      const sorted = [...timings].sort((a, b) => a - b)
      onStats({ cols, rows, jsMs: sorted[15], fps: Number(t.frameRate()) || 0 })
      timings.length = 0
    }
  })

  return {
    pulse: () => pulseAt(Math.round((t.random() - 0.5) * grid().cols * 0.6), Math.round((t.random() - 0.5) * grid().rows * 0.6)),
    destroy: () => {
      alive = false
      t.destroy()
    },
  }
}

function drawCpu(
  t: Textmodifier,
  cols: number,
  rows: number,
  time: number,
  aspect: number,
  pulses: Pulse[],
  chars: Record<"blank" | "plus" | "cross" | "dot" | "hash", string>,
) {
  // Bands first, so each cell can compare with its neighbours.
  const bands = new Int8Array(cols * rows)
  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < cols; i++) {
      const n = t.noise(i * 0.06, j * 0.06 * aspect, time * 0.12)
      bands[j * cols + i] = Math.floor(n * 6)
    }
  }
  const ox = Math.floor(cols / 2)
  const oy = Math.floor(rows / 2)
  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < cols; i++) {
      const b = bands[j * cols + i]
      const edge =
        (i + 1 < cols && bands[j * cols + i + 1] !== b) || (j + 1 < rows && bands[(j + 1) * cols + i] !== b)
      let pulse = 0
      for (const p of pulses) {
        const age = time - p.start
        if (age < 0 || age > 2.4) continue
        const dx = i - ox - p.x
        const dy = (j - oy - p.y) * aspect
        const d = Math.hypot(dx, dy) - age * 16
        pulse += Math.exp(-((d / 1.6) ** 2)) * (1 - age / 2.4)
      }
      let ch = chars.blank
      let r = 59
      let g = 64
      let bl = 84
      if (b % 2 === 1) {
        ch = (i + j) % 2 ? chars.plus : chars.cross
        r = 107
        g = 115
        bl = 148
      }
      if (edge) {
        ;[r, g, bl] = gradientAt(i / cols)
        ch = chars.dot
      }
      if (pulse > 0.18) {
        const k = Math.min(1, pulse)
        r += (255 - r) * k
        g += (255 - g) * k
        bl += (255 - bl) * k
        ch = chars.hash
      }
      if (ch === " ") continue
      t.push()
      t.translate(i - ox, j - oy)
      t.char(ch)
      t.charColor(r, g, bl)
      t.point()
      t.pop()
    }
  }
}
