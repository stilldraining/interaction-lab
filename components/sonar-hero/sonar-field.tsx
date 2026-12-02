"use client"

import { AnimatePresence, motion } from "motion/react"
import { useEffect, useRef, useState } from "react"

import { hash, simplex } from "@/components/green-dot-terrain/noise"
import { bands, cell, copy, edgeGlyphs, fieldHeight, ink, ping, poster, ringGlyphs } from "@/components/sonar-hero/sonar-config"

type Ping = { id: number; x: number; y: number; born: number; tag: string }

// Thin-film sheen by angle round the ring, cooling to steel as it ages: the same
// family of colours as the task-toast stack's soap-film ring.
function film(angle: number, age: number) {
  const u = (angle / (Math.PI * 2) + 1) % 1
  const stops = [
    [214, 120, 230],
    [170, 160, 255],
    [110, 225, 230],
    [214, 120, 230],
  ]
  const f = u * 3
  const i = Math.floor(f)
  const k = f - i
  const warm = stops[i].map((v, j) => v + (stops[i + 1][j] - v) * k)
  const cool = [120, 150, 175]
  return warm.map((v, j) => Math.round(v + (cool[j] - v) * Math.min(1, age * 1.1)))
}

const lerp = (a: number[], b: number[], k: number) => a.map((v, i) => v + (b[i] - v) * k)
const hex = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))
const beadStops = ink.beads.map(hex)
function bead(u: number) {
  const f = (((u % 1) + 1) % 1) * (beadStops.length - 1)
  const i = Math.floor(f)
  return lerp(beadStops[i], beadStops[i + 1] ?? beadStops[i], f - i)
}

// The live field: drifting currents on a monospace grid, their edges traced in
// glowing beads, and sonar pings that grow out of a point and drop a tag. Drawn on
// one canvas over the whole poster, so the glass panel below blurs it.
export function SonarField({ scale }: { scale: number }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const [pings, setPings] = useState<Ping[]>([])
  const pingsRef = useRef<Ping[]>([])
  const clock = useRef(0)
  const nextId = useRef(0)
  const shown = useRef(0)

  const add = (x: number, y: number) => {
    const id = nextId.current++
    const p = { id, x, y, born: clock.current, tag: copy.tags[id % copy.tags.length] }
    pingsRef.current = [...pingsRef.current, p]
  }

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext("2d")
    if (!canvas || !ctx) return
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const a = simplex(bands.seed)
    const b = simplex(bands.seed + 1)
    const cols = Math.ceil(poster.width / cell)
    const rows = Math.ceil(poster.height / cell)
    const field = new Float32Array(cols * rows)
    // The currents' fog: one pixel per cell, scaled up smoothly, so the bands read
    // as soft fog under the glyph grid rather than as blocks.
    const fog = document.createElement("canvas")
    fog.width = cols
    fog.height = rows
    const fogCtx = fog.getContext("2d")!
    const fogImg = fogCtx.createImageData(cols, rows)
    const deep = hex(ink.currentDeep)
    const lit = hex(ink.current)
    let raf = 0
    let last = performance.now()
    let scheduled = ping.first

    const draw = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      if (!reduced) clock.current += dt
      const t = clock.current
      const dpr = Math.min(2, window.devicePixelRatio || 1)
      const k = scale * dpr
      const w = Math.round(poster.width * k)
      const h = Math.round(poster.height * k)
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w
        canvas.height = h
      }
      ctx.setTransform(k, 0, 0, k, 0, 0)
      ctx.fillStyle = ink.abyss
      ctx.fillRect(0, 0, poster.width, poster.height)

      // The noise for every cell, drifting and slowly morphing.
      const [dx, dy] = bands.drift
      for (let r = 0; r < rows; r++)
        for (let c = 0; c < cols; c++) {
          const x = c * cell + cell / 2 - dx * t
          const y = r * cell + cell / 2 - dy * t
          // Large, smooth bands stretched along the diagonal, like the clip's, with a
          // little slow morphing on top.
          const u = (x * 0.8 - y * 0.6) * bands.scale
          const v = (x * 0.6 + y * 0.8) * bands.scale * 2.2
          field[r * cols + c] =
            0.85 * a(u, v) + 0.15 * b(u * 1.8 + t * bands.morph, v * 1.8 - t * bands.morph)
        }
      for (let i = 0; i < field.length; i++) {
        const v = field[i]
        const on = Math.min(1, Math.max(0, (v - bands.level + 0.12) / 0.24))
        const depth = Math.min(1, Math.max(0, (v - bands.level) / 0.5))
        const col = lerp(lit, deep, depth)
        fogImg.data[i * 4] = col[0]
        fogImg.data[i * 4 + 1] = col[1]
        fogImg.data[i * 4 + 2] = col[2]
        fogImg.data[i * 4 + 3] = Math.round(on * on * (3 - 2 * on) * 255)
      }
      fogCtx.putImageData(fogImg, 0, 0)
      ctx.imageSmoothingEnabled = true
      ctx.imageSmoothingQuality = "high"
      ctx.drawImage(fog, 0, 0, cols * cell, rows * cell)
      const at = (c: number, r: number) => field[Math.min(rows - 1, Math.max(0, r)) * cols + Math.min(cols - 1, Math.max(0, c))]
      const inside = (v: number) => v > bands.level
      const step = Math.floor(t * 2)

      ctx.font = `500 ${cell * 0.82}px "Sonar Mono", ui-monospace, monospace`
      ctx.textAlign = "center"
      ctx.textBaseline = "middle"
      for (let r = 0; r < rows; r++)
        for (let c = 0; c < cols; c++) {
          const v = at(c, r)
          const x = c * cell
          const y = r * cell
          const cx = x + cell / 2
          const cy = y + cell / 2
          const isIn = inside(v)
          // One line per edge: only the inside cell of each crossing gets a bead.
          const edge =
            isIn && (!inside(at(c + 1, r)) || !inside(at(c - 1, r)) || !inside(at(c, r + 1)) || !inside(at(c, r - 1)))
          if (isIn) {
            if (!edge) {
              ctx.fillStyle = ink.plus
              ctx.fillText(hash(c, r, 3) < 0.08 ? "×" : "+", cx, cy)
            }
          } else if (!edge && hash(c, r, 4) < 0.05) {
            ctx.fillStyle = ink.cross
            ctx.fillText("×", cx, cy)
          }
          if (edge) {
            // A bead, its colour shifting along the line and slowly in time.
            const [R, G, B] = bead(cx * 0.0021 + cy * 0.0016 + t * 0.03)
            ctx.fillStyle = `rgb(${R | 0},${G | 0},${B | 0})`
            ctx.shadowColor = `rgba(${R | 0},${G | 0},${B | 0},0.7)`
            ctx.shadowBlur = 4
            ctx.beginPath()
            ctx.arc(cx, cy, 2.6, 0, Math.PI * 2)
            ctx.fill()
            ctx.shadowBlur = 0
          } else if (!isIn && hash(c, r, 5 + step) < 0.5) {
            // Punctuation gathers just outside the contours, flickering slowly.
            const near = [[1, 0], [-1, 0], [0, 1], [0, -1], [2, 0], [-2, 0]].some(([ox, oy]) => inside(at(c + ox, r + oy)))
            if (near) {
              ctx.fillStyle = ink.edge
              ctx.fillText(edgeGlyphs[Math.floor(hash(c, r, step) * edgeGlyphs.length)], cx, cy)
            }
          }
        }

      // A faint code snippet, one character per cell, under everything that moves.
      ctx.fillStyle = ink.code
      copy.code.forEach((line, i) =>
        [...line].forEach((ch, j) => ch !== " " && ctx.fillText(ch, (6 + j) * cell + cell / 2, (19 + i) * cell + cell / 2)),
      )

      // Pings.
      if (!reduced && t >= scheduled) {
        scheduled += ping.every
        const n = nextId.current
        add(60 + hash(n, 1) * 380, 60 + hash(n, 2) * (fieldHeight - 140))
      }
      // Rings live for ping.life; tags hold for ping.tagHold, then fade out.
      const alive = pingsRef.current.filter((p) => t - p.born < ping.life)
      pingsRef.current = alive
      const tagged = alive.filter((p) => t - p.born < ping.tagHold)
      if (tagged.length !== shown.current) {
        shown.current = tagged.length
        setPings(tagged)
      }
      for (const p of alive) {
        const age = (t - p.born) / ping.life
        if (age >= 1 || reduced) continue
        const radius = ping.reach * (1 - (1 - age) ** 2.2) // quick, then slowing, like the clip
        const fade = (1 - age) ** 1.4
        const c0 = Math.floor((p.x - radius - ping.thickness) / cell)
        const c1 = Math.ceil((p.x + radius + ping.thickness) / cell)
        const r0 = Math.floor((p.y - radius - ping.thickness) / cell)
        const r1 = Math.ceil((p.y + radius + ping.thickness) / cell)
        for (let r = Math.max(0, r0); r <= Math.min(rows - 1, r1); r++)
          for (let c = Math.max(0, c0); c <= Math.min(cols - 1, c1); c++) {
            const cx = c * cell + cell / 2
            const cy = r * cell + cell / 2
            const d = Math.hypot(cx - p.x, cy - p.y)
            const disc = t - p.born < ping.disc
            const inRing = disc ? d < radius + 6 : Math.abs(d - radius) < ping.thickness / 2
            if (!inRing) continue
            const [R, G, B] = film(Math.atan2(cy - p.y, cx - p.x) + age * 2, age)
            ctx.fillStyle = `rgba(${R},${G},${B},${(disc ? 0.55 : 0.75) * fade})`
            ctx.fillRect(c * cell + 0.6, r * cell + 0.6, cell - 1.2, cell - 1.2)
            ctx.fillStyle = `rgba(4, 18, 22, ${0.85 * fade})`
            ctx.fillText(ringGlyphs[Math.floor(hash(c, r, p.id) * ringGlyphs.length)], cx, cy)
          }
      }
      raf = requestAnimationFrame(draw)
    }
    raf = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(raf)
  }, [scale])

  return (
    <>
      <canvas
        ref={ref}
        aria-hidden
        className="absolute inset-0 size-full cursor-crosshair"
        onPointerDown={(e) => {
          const box = e.currentTarget.getBoundingClientRect()
          const x = ((e.clientX - box.left) / box.width) * poster.width
          const y = ((e.clientY - box.top) / box.height) * poster.height
          if (y < fieldHeight) add(x, y)
        }}
      />
      <AnimatePresence>
        {pings.map((p) => (
          <motion.div
            key={p.id}
            aria-hidden
            className="pointer-events-none absolute flex items-center gap-[3px] rounded-[3px] border border-sonar-tag-line bg-sonar-tag px-[4px] py-[1.5px] font-['Sonar_Mono',ui-monospace,monospace] text-[5.5px] tracking-[0.08em] text-sonar-tag-ink backdrop-blur-[3px]"
            style={{ left: p.x + 10, top: p.y - 6 }}
            initial={{ opacity: 0, scale: 0.6, filter: "blur(2px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, filter: "blur(2px)", transition: { duration: ping.tagFade } }}
            transition={{ type: "spring", visualDuration: 0.18, bounce: 0.3 }}
          >
            <span className="size-[3.5px] bg-sonar-glow" />
            {p.tag}
          </motion.div>
        ))}
      </AnimatePresence>
    </>
  )
}
