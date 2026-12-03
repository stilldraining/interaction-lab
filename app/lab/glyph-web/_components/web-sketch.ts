// Violet glyph web on textmode.js with a custom font (Departure Mono, as TTF).
// textmode.js reads TrueType outlines only (.ttf, or a .woff/.otf wrapping glyf),
// not CFF or WOFF2, so the lab converts the OTF to a TTF. The glyphs are picked from what the font actually has:
// each wanted character falls back down its list, and the choice is reported.
// No React here; the component only mounts it.

import type { Textmodifier } from "textmode.js"

import { webShader } from "./web-shader"

export type WebStats = { cols: number; rows: number; fps: number; font: string; glyphs: string; missing: string }

const FONT = "/lab/fonts/departure-mono/DepartureMono-Regular.ttf"

// Wanted shapes, best first. The first character the font has is used.
const WANTED = {
  filled: ["■", "█"],
  outlined: ["▣", "□", "▢", "#"],
  bracketA: ["┌", "+"],
  bracketB: ["┐", "+"],
  bracketC: ["└", "+"],
  bracketD: ["┘", "+"],
  slash: ["╱", "/"],
  dot: ["·", "•", "."],
  hatch: ["▒", "░", "%"],
} as const

export async function createGlyphWeb(
  canvas: HTMLCanvasElement,
  font: "departure" | "bundled",
  fontSize: number,
  { onStats }: { onStats: (s: WebStats) => void },
) {
  const { textmode } = await import("textmode.js")
  canvas.width = canvas.clientWidth
  canvas.height = canvas.clientHeight
  const t: Textmodifier = textmode.create({
    canvas,
    width: canvas.clientWidth,
    height: canvas.clientHeight,
    fontSize, // Departure Mono is pixel-exact at multiples of 11
    ...(font === "departure" ? { fontSource: FONT } : {}),
  })

  const fallback = { cols: 1, rows: 1, cellWidth: 1, cellHeight: 1 }
  const grid = () => t.grid ?? fallback
  let alive = true
  let shader: Awaited<ReturnType<Textmodifier["createMaterialShader"]>> | null = null
  const index: Record<keyof typeof WANTED | "blank", number> = {
    filled: 0, outlined: 0, bracketA: 0, bracketB: 0, bracketC: 0, bracketD: 0, slash: 0, dot: 0, hatch: 0, blank: 0,
  }
  let chosen = ""
  let missing = ""
  let aspect = 1

  t.setup(async () => {
    const list = t.font.characters
    const has = (c: string) => list.findIndex((g) => g.character === c)
    const miss: string[] = []
    const picks: string[] = []
    for (const key of Object.keys(WANTED) as (keyof typeof WANTED)[]) {
      const options = WANTED[key]
      const pick = options.find((c) => has(c) >= 0) ?? " "
      for (const c of options) {
        if (c === pick) break
        miss.push(c)
      }
      index[key] = Math.max(0, has(pick))
      picks.push(pick)
    }
    index.blank = Math.max(0, has(" "))
    chosen = picks.join(" ")
    missing = [...new Set(miss)].join(" ")
    aspect = grid().cellHeight / grid().cellWidth
    if (alive) shader = await t.createMaterialShader(webShader)
  })

  t.windowResized(() => t.resizeCanvas(canvas.clientWidth, canvas.clientHeight))

  let frames = 0
  t.draw(() => {
    t.background(19, 14, 51)
    if (!shader) return
    const { cols, rows } = grid()
    t.shader(shader)
    t.setUniforms({
      u_time: t.secs,
      u_grid: [cols, rows],
      u_aspect: aspect,
      u_g0: [index.filled, index.outlined, index.bracketA, index.bracketB],
      u_g1: [index.bracketC, index.bracketD, index.slash, index.dot],
      u_g2: [index.hatch, index.blank],
    })
    t.rect(cols, rows)
    t.resetShader()
    if (++frames % 30 === 0) {
      onStats({ cols, rows, fps: Number(t.frameRate()) || 0, font, glyphs: chosen, missing })
    }
  })

  return {
    destroy: () => {
      alive = false
      t.destroy()
    },
  }
}
