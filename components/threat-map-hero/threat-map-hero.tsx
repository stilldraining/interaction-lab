"use client"

import { parseAsStringLiteral, useQueryState } from "nuqs"
import { useEffect, useMemo, useRef, useState } from "react"

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { decode, drawFrame, type Clip, type Decoded } from "./field"
import { feel, structure, type Colourway } from "./threat-map-config"

import "./threat-map-fonts.css"

const colourways = ["violet", "orange", "grey"] as const
const loaders: Record<Colourway, () => Promise<Clip>> = {
  violet: () => import("./data/violet"),
  orange: () => import("./data/orange"),
  grey: () => import("./data/grey"),
}

const W = structure.poster.width
const H = structure.poster.height
const FH = structure.field.height
const sans = "font-['Threat_Sans',ui-sans-serif,sans-serif]"
const mono = "font-['Threat_Mono',ui-monospace,monospace]"

// Static grain: a grey noise layer, soft-light blended, so it leaves flat 50% grey untouched.
function grainCanvas(w: number, h: number, amount: number, seed: number) {
  const c = document.createElement("canvas")
  c.width = w
  c.height = h
  const g = c.getContext("2d")!
  const img = g.createImageData(w, h)
  let s = seed >>> 0
  const rnd = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296)
  for (let i = 0; i < w * h; i++) {
    const v = 128 + (rnd() + rnd() + rnd() - 1.5) * amount * 2
    img.data[i * 4] = img.data[i * 4 + 1] = img.data[i * 4 + 2] = v
    img.data[i * 4 + 3] = 255
  }
  g.putImageData(img, 0, 0)
  return c.toDataURL()
}

// The panel's paper: a flat grey plus value-noise clouds at 1–64 px, each octave at the
// strength measured on the clip's empty panel (tools/threat-map-hero/README.md).
function cloudCanvas(w: number, h: number, base: number, octaves: [number, number][], seed: number) {
  const c = document.createElement("canvas")
  c.width = w
  c.height = h
  const g = c.getContext("2d")!
  const img = g.createImageData(w, h)
  let s = seed >>> 0
  const rnd = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296)
  const gauss = () => (rnd() + rnd() + rnd() + rnd() - 2) * 1.732
  const acc = new Float32Array(w * h).fill(base)
  for (const [size, amp] of octaves) {
    const gw = Math.ceil(w / size) + 2, gh = Math.ceil(h / size) + 2
    const lat = Float32Array.from({ length: gw * gh }, gauss)
    // bilinear value noise loses ~1/3 of its spread between lattice points; scale back up
    const k = size === 1 ? amp : amp * 1.5
    for (let y = 0; y < h; y++) {
      const fy = y / size, y0 = Math.floor(fy), ty = fy - y0
      for (let x = 0; x < w; x++) {
        const fx = x / size, x0 = Math.floor(fx), tx = fx - x0
        const a = lat[y0 * gw + x0], b = lat[y0 * gw + x0 + 1], cc = lat[(y0 + 1) * gw + x0], d = lat[(y0 + 1) * gw + x0 + 1]
        acc[y * w + x] += k * ((a * (1 - tx) + b * tx) * (1 - ty) + (cc * (1 - tx) + d * tx) * ty)
      }
    }
  }
  for (let i = 0; i < w * h; i++) {
    img.data[i * 4] = img.data[i * 4 + 1] = img.data[i * 4 + 2] = acc[i]
    img.data[i * 4 + 3] = 255
  }
  g.putImageData(img, 0, 0)
  return c.toDataURL()
}

export function ThreatMapHero() {
  const [colourway, setColourway] = useQueryState("colourway", parseAsStringLiteral(colourways).withDefault("violet"))
  const look = feel.colourways[colourway]
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [frame, setFrame] = useState(0)
  const [ready, setReady] = useState<Decoded | null>(null)
  const [grain, setGrain] = useState<{ field: string; panel: string } | null>(null)

  useEffect(() => {
    setGrain({ field: grainCanvas(W, FH, feel.grain.field, 7), panel: cloudCanvas(W, H - FH, feel.paper.base, feel.paper.octaves, 11) })
  }, [])

  // A ?colourway= in the page's own address wins once on mount (the exported page keeps URL state in memory).
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("colourway")
    if (q && (colourways as readonly string[]).includes(q)) setColourway(q as Colourway)
  }, [setColourway])

  // Decode the chosen clip's cell maps.
  useEffect(() => {
    let live = true
    setReady(null)
    loaders[colourway]().then(decode).then((d) => live && setReady(d))
    return () => {
      live = false
    }
  }, [colourway])

  // The clock: the page's own time, so clip frame n shows at (n − 1) / 30 s into each 8 s loop.
  useEffect(() => {
    if (!ready) return
    const ctx = canvasRef.current!.getContext("2d")!
    let raf = 0
    let last = -1
    const tick = () => {
      // round, not floor: whole-millisecond clocks land within a hair of each frame boundary, and floor
      // tipped every 12th frame into the next one (a 2.5 Hz judder on film)
      const f = (((Math.round((performance.now() / 1000) * structure.fps) - 1) % ready.frames) + ready.frames) % ready.frames
      if (f !== last) {
        drawFrame(ctx, ready, f)
        setFrame(f)
        last = f
      }
      raf = requestAnimationFrame(tick)
    }
    document.fonts.load(structure.glyphFont).then(() => {
      raf = requestAnimationFrame(tick)
    })
    return () => cancelAnimationFrame(raf)
  }, [ready])

  const tags = useMemo(
    () =>
      structure.events.map((e, k) => {
        const age = frame + 1 - e.birth // frames since birth (clip frames are 1-based)
        let opacity = 0
        let dy = 0
        if (age >= 1 && age <= structure.tagIn.length) [opacity, dy] = structure.tagIn[age - 1]
        else if (age > structure.tagIn.length && age < structure.tagOutStart) opacity = 1
        else if (age >= structure.tagOutStart && age < structure.tagOutStart + structure.tagOut.length)
          [opacity, dy] = structure.tagOut[age - structure.tagOutStart]
        return { ...look.tags[k], x: e.centre[0] + structure.tag.dx, y: e.centre[1] + structure.tag.dy + dy, opacity }
      }),
    [frame, look]
  )

  const t = feel.type
  const c = feel.colours
  const px = (v: number) => `${v}px`

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-neutral-950 p-6">
      <div id="poster" className="relative overflow-hidden" style={{ width: W / 2, height: H / 2 }} aria-label="Threat map hero">
        <div className="absolute left-0 origin-top-left" style={{ top: -1, width: W, height: H + 2, transform: "scale(0.5)", background: c.panel }}>
          {/* the field */}
          <canvas ref={canvasRef} width={W} height={FH} className="absolute left-0 top-0" style={{ width: W, height: FH }} aria-hidden />
          {grain && (
            <div className="pointer-events-none absolute left-0 top-0 mix-blend-soft-light" style={{ width: W, height: FH, backgroundImage: `url(${grain.field})` }} aria-hidden />
          )}
          {/* the panel's paper */}
          {grain && <div className="pointer-events-none absolute left-0" style={{ top: FH, width: W, height: H - FH, backgroundImage: `url(${grain.panel})` }} aria-hidden />}
          {/* the wordmark's and status's translucent boxes; the rules show through them */}
          <div className="absolute" style={{ left: structure.wordmarkBox.x, top: structure.wordmarkBox.y, width: structure.wordmarkBox.w, height: structure.wordmarkBox.h, background: c.box }} />
          <div className="absolute" style={{ left: structure.statusBox.x, top: structure.statusBox.y, width: structure.statusBox.w, height: structure.statusBox.h, background: c.box }} />
          {/* hairline rules and crosses */}
          {structure.rules.x.map((x) => (
            <div key={`x${x}`} className="absolute top-0" style={{ left: x, width: 1, height: H, background: c.rule }} aria-hidden />
          ))}
          {structure.rules.y.map((y) => (
            <div key={`y${y}`} className="absolute left-0" style={{ top: y, height: 1, width: W, background: c.rule }} aria-hidden />
          ))}
          {structure.crosses.map(([x, y]) => (
            <div key={`c${x},${y}`} aria-hidden>
              <div className="absolute" style={{ left: x - 6, top: y, width: 13, height: 1, background: c.cross }} />
              <div className="absolute" style={{ left: x, top: y - 6, width: 1, height: 13, background: c.cross }} />
            </div>
          ))}
          {/* wordmark and status (their boxes are drawn under the rules) */}
          <div className={`absolute ${sans} leading-none`} style={{ left: t.wordmark.x, top: t.wordmark.top, fontSize: t.wordmark.size, color: look.wordmark }}>
            {feel.wordmark}
          </div>
          <div className={`absolute ${mono} text-right uppercase`} style={{ right: W - t.status.right, top: t.status.top, fontSize: t.status.size, lineHeight: px(t.status.lineHeight), color: c.status }}>
            {feel.status.map((l) => (
              <div key={l}>{l}</div>
            ))}
          </div>
          {/* event tags, stepped with the field's frames */}
          {tags.map(
            (g) =>
              g.opacity > 0 && (
                <div
                  key={g.text}
                  className={`absolute flex items-center whitespace-pre rounded-[4px] shadow-[0_0_0_1px_rgba(0,0,0,0.55)] ${mono}`}
                  style={{ left: g.x, top: g.y, height: structure.tag.h, paddingLeft: t.tag.padL, paddingRight: t.tag.padR, background: g.fill, color: g.ink, opacity: g.opacity, fontSize: t.tag.size, letterSpacing: t.tag.tracking, fontWeight: t.tag.weight }}
                >
                  {g.text}
                </div>
              )
          )}
          {/* the panel */}
          <div className={`absolute ${mono} whitespace-pre leading-none`} style={{ left: t.eyebrow.x, top: t.eyebrow.top, fontSize: t.eyebrow.size, letterSpacing: t.eyebrow.tracking, color: c.eyebrow }}>
            {look.eyebrow}
          </div>
          <div className="absolute" aria-hidden style={{ left: 407, top: 829, width: 13, height: 1, background: look.accent }} />
          <div className="absolute" aria-hidden style={{ left: 413, top: 823, width: 1, height: 13, background: look.accent }} />
          <h1 className={`absolute m-0 whitespace-pre ${sans}`} style={{ left: t.head.x, top: t.head.top, fontSize: t.head.size, lineHeight: px(t.head.lineHeight), letterSpacing: t.head.tracking, fontWeight: t.head.weight }}>
            <span className="block" style={{ color: c.head1 }}>{look.head[0]}</span>
            <span className="block" style={{ color: c.head2 }}>{look.head[1]}</span>
          </h1>
          <p className={`absolute m-0 whitespace-pre ${sans}`} style={{ left: t.body.x, top: t.body.top, fontSize: t.body.size, lineHeight: px(t.body.lineHeight), fontWeight: t.body.weight, color: c.body }}>
            {look.body.join("\n")}
          </p>
          <div className={`absolute ${mono} whitespace-pre leading-none`} style={{ left: t.footer.x, top: t.footer.top, fontSize: t.footer.size, letterSpacing: t.footer.tracking, color: c.footer }}>
            {feel.footer.left}
          </div>
          <div className={`absolute ${mono} leading-none`} style={{ right: W - t.footer.right, top: t.footer.top, fontSize: t.footer.size, letterSpacing: t.footer.tracking, color: c.footer }}>
            {feel.footer.right}
          </div>
        </div>
      </div>
      <ToggleGroup type="single" variant="outline" value={colourway} onValueChange={(v) => v && setColourway(v as Colourway)}>
        {colourways.map((k) => (
          <ToggleGroupItem key={k} value={k} className="px-4 text-neutral-300">
            {feel.colourways[k].label}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </div>
  )
}
