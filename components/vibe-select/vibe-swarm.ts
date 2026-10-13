// The pixel swarm behind the vibe select. A throwaway full-viewport canvas draws
// square, grid-snapped pixels between two boxes, then removes itself.
//   spill  - out of the trigger, down in a widening wedge, settling into the menu.
//            Pixels leave in the vibe colour and fade to the menu's white as they land.
//   gather - the menu breaks up, turns the new vibe colour, swirls up and sinks into
//            the trigger's label.
// Tune the numbers in `swarm` below. Timing is fractions of the duration.

export type Box = { x: number; y: number; width: number; height: number }
type Rgb = [number, number, number]

export const swarm = {
  // Size of one pixel, CSS px. Positions snap to this grid.
  cell: 3,
  // Share of grid cells that get a pixel (menu area).
  density: 0.55,
  spill: {
    duration: 720,
    // Rows further down leave later, so the shape sweeps downward.
    rowDelay: 0.32,
    jitter: 0.08,
    // Each pixel's own flight, as a share of the whole.
    flight: 0.58,
    // How far the wedge bows out sideways and dips in the middle mid-flight.
    bow: 0.45,
    dip: 40,
    // When the real menu fades in, and the pixels out.
    reveal: [0.68, 1] as [number, number],
  },
  gather: {
    duration: 680,
    jitter: 0.26,
    flight: 0.62,
    swirl: 64,
    lift: 26,
    // Share of pixels aimed at the label rather than the whole trigger.
    toLabel: 0.7,
    reveal: [0.72, 1] as [number, number],
  },
  // Two tones of the vibe colour, as brightness multipliers.
  shades: [0.82, 1, 1.18],
}

const clamp = (v: number) => Math.max(0, Math.min(1, v))
const smooth = (a: number, b: number, v: number) => {
  const t = clamp((v - a) / (b - a))
  return t * t * (3 - 2 * t)
}
const easeOut = (t: number) => 1 - (1 - t) ** 3
const easeInOut = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2
const mix = (a: Rgb, b: Rgb, t: number): Rgb => [
  a[0] + (b[0] - a[0]) * t,
  a[1] + (b[1] - a[1]) * t,
  a[2] + (b[2] - a[2]) * t,
]
const shade = (c: Rgb, k: number): Rgb =>
  k <= 1 ? [c[0] * k, c[1] * k, c[2] * k] : mix(c, [255, 255, 255], k - 1)
const WHITE: Rgb = [255, 255, 255]

// "#1f7ae0" or "rgb(31, 122, 224)" to numbers.
export function parseColor(css: string): Rgb {
  const hex = css.trim().match(/^#([\da-f]{6})$/i)
  if (hex) {
    const n = parseInt(hex[1], 16)
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
  }
  const m = css.match(/[\d.]+/g)
  return m ? [Number(m[0]), Number(m[1]), Number(m[2])] : [17, 17, 17]
}

export const boxOf = (el: Element): Box => {
  const r = el.getBoundingClientRect()
  return { x: r.left, y: r.top, width: r.width, height: r.height }
}

// Grid cells inside a box, thinned to the density.
function cells(box: Box, density: number) {
  const { cell } = swarm
  const out: { x: number; y: number }[] = []
  for (let y = box.y + cell / 2; y < box.y + box.height; y += cell)
    for (let x = box.x + cell / 2; x < box.x + box.width; x += cell)
      if (Math.random() < density) out.push({ x, y })
  return out
}

type Particle = {
  sx: number
  sy: number
  tx: number
  ty: number
  delay: number
  shade: number
  r: number
}

function run(
  bounds: Box,
  duration: number,
  draw: (ctx: CanvasRenderingContext2D, t: number) => void,
  onFrame: (t: number) => void
) {
  const pad = 120
  const left = Math.floor(bounds.x - pad)
  const top = Math.floor(bounds.y - pad)
  const width = Math.ceil(bounds.width + pad * 2)
  const height = Math.ceil(bounds.height + pad * 2)
  const dpr = Math.min(2, window.devicePixelRatio || 1)
  const canvas = document.createElement("canvas")
  canvas.setAttribute("aria-hidden", "true")
  canvas.width = width * dpr
  canvas.height = height * dpr
  Object.assign(canvas.style, {
    position: "fixed",
    left: `${left}px`,
    top: `${top}px`,
    width: `${width}px`,
    height: `${height}px`,
    pointerEvents: "none",
    zIndex: "60",
  })
  document.body.appendChild(canvas)
  const ctx = canvas.getContext("2d")!
  ctx.imageSmoothingEnabled = false

  let frame = 0
  let done = false
  const start = performance.now()
  const stop = () => {
    if (done) return
    done = true
    cancelAnimationFrame(frame)
    canvas.remove()
    onFrame(1)
  }
  const tick = (now: number) => {
    const t = clamp((now - start) / duration)
    ctx.setTransform(dpr, 0, 0, dpr, -left * dpr, -top * dpr)
    ctx.clearRect(left, top, width, height)
    draw(ctx, t)
    onFrame(t)
    if (t < 1) frame = requestAnimationFrame(tick)
    else stop()
  }
  frame = requestAnimationFrame(tick)
  return stop
}

const union = (a: Box, b: Box): Box => {
  const x = Math.min(a.x, b.x)
  const y = Math.min(a.y, b.y)
  return {
    x,
    y,
    width: Math.max(a.x + a.width, b.x + b.width) - x,
    height: Math.max(a.y + a.height, b.y + b.height) - y,
  }
}

const snap = (v: number) => Math.round(v / swarm.cell) * swarm.cell

// Trigger → menu. `onReveal` gets the menu's opacity each frame.
export function spill(
  from: Box,
  to: Box,
  color: Rgb,
  onReveal: (opacity: number) => void
) {
  const s = swarm.spill
  const cx = to.x + to.width / 2
  const particles: Particle[] = cells(to, swarm.density).map((c) => ({
    sx: from.x + Math.random() * from.width,
    // Out of the trigger's lower edge, so the pixels pour from under it.
    sy: from.y + from.height - 3 + Math.random() * 4,
    tx: c.x,
    ty: c.y,
    delay: ((c.y - to.y) / to.height) * s.rowDelay + Math.random() * s.jitter,
    shade: swarm.shades[Math.floor(Math.random() * swarm.shades.length)],
    r: Math.random(),
  }))
  const tones = swarm.shades.map((k) => shade(color, k))

  return run(
    union(from, to),
    s.duration,
    (ctx, t) => {
      const fade = 1 - smooth(s.reveal[0], s.reveal[1], t)
      for (const p of particles) {
        const local = clamp((t - p.delay) / s.flight)
        if (local <= 0) continue
        const e = easeOut(local)
        const arc = Math.sin(Math.PI * e)
        const side = (p.tx - cx) / (to.width / 2)
        const x = p.sx + (p.tx - p.sx) * e + (p.tx - cx) * s.bow * arc
        const y =
          p.sy + (p.ty - p.sy) * e + s.dip * arc * (1 - Math.abs(side))
        const base = tones[swarm.shades.indexOf(p.shade)]
        const [r, g, b] = mix(base, WHITE, smooth(0.35, 1, local))
        ctx.globalAlpha = fade
        ctx.fillStyle = `rgb(${r | 0},${g | 0},${b | 0})`
        ctx.fillRect(snap(x), snap(y), swarm.cell, swarm.cell)
      }
    },
    (t) => onReveal(smooth(s.reveal[0], s.reveal[1], t))
  )
}

// Menu → trigger label. `onReveal` gets the label's opacity each frame.
export function gather(
  from: Box,
  trigger: Box,
  label: Box,
  color: Rgb,
  onReveal: (opacity: number) => void
) {
  const s = swarm.gather
  const particles: Particle[] = cells(from, swarm.density * 0.8).map((c) => {
    const aim = Math.random() < s.toLabel ? label : trigger
    return {
      sx: c.x,
      sy: c.y,
      tx: aim.x + Math.random() * aim.width,
      ty: aim.y + Math.random() * aim.height,
      delay:
        Math.random() * s.jitter + (1 - (c.y - from.y) / from.height) * 0.1,
      shade: swarm.shades[Math.floor(Math.random() * swarm.shades.length)],
      r: Math.random() - 0.5,
    }
  })
  const tones = swarm.shades.map((k) => shade(color, k))

  return run(
    union(from, trigger),
    s.duration,
    (ctx, t) => {
      for (const p of particles) {
        const local = clamp((t - p.delay) / s.flight)
        const e = easeInOut(local)
        const arc = Math.sin(Math.PI * e)
        const x = p.sx + (p.tx - p.sx) * e + p.r * s.swirl * arc
        const y = p.sy + (p.ty - p.sy) * e - s.lift * arc * Math.abs(p.r * 2)
        const base = tones[swarm.shades.indexOf(p.shade)]
        const [r, g, b] = mix(WHITE, base, smooth(0, 0.3, local))
        ctx.globalAlpha = 1 - smooth(0.82, 1, local)
        ctx.fillStyle = `rgb(${r | 0},${g | 0},${b | 0})`
        ctx.fillRect(snap(x), snap(y), swarm.cell, swarm.cell)
      }
    },
    (t) => onReveal(smooth(s.reveal[0], s.reveal[1], t))
  )
}
