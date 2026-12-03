import type { Textmodifier } from "textmode.js"

import { shader as src } from "./shader"

const FONTS: Record<string, string | undefined> = {
  departure: "/lab/fonts/departure-mono/DepartureMono-Regular.ttf",
  geist: "/lab/fonts/Geist-Regular.ttf",
  bundled: undefined,
}

const WANTED = {
  filled: ["■", "█"],
  outlined: ["▣", "□", "#"],
  bracketA: ["┌", "+"],
  bracketB: ["┐", "+"],
  bracketC: ["└", "+"],
  bracketD: ["┘", "+"],
  slash: ["╱", "/"],
  dot: ["·", "."],
  hatch: ["▒", "%"],
} as const

export async function createSketch(canvas: HTMLCanvasElement, clock: () => number, params: URLSearchParams) {
  const { textmode } = await import("textmode.js")
  const font = params.get("font") ?? "bundled"
  const fontSize = Number(params.get("size") ?? 21)
  const fontSource = FONTS[font]
  const t: Textmodifier = textmode.create({
    canvas,
    width: 1080,
    height: 1350,
    fontSize,
    ...(fontSource ? { fontSource } : {}),
  })
  let alive = true
  let sh: Awaited<ReturnType<Textmodifier["createMaterialShader"]>> | null = null
  const idx: Record<string, number> = {}
  let aspect = 1
  t.setup(async () => {
    const list = t.font.characters
    const has = (c: string) => list.findIndex((g) => g.character === c)
    for (const k of Object.keys(WANTED) as (keyof typeof WANTED)[]) {
      const pick = (WANTED[k] as readonly string[]).find((c) => has(c) >= 0) ?? " "
      idx[k] = Math.max(0, has(pick))
    }
    idx.blank = Math.max(0, has(" "))
    if (font === "bundled") Object.assign(idx, { filled: 31, outlined: 17, bracketA: has("r"), bracketB: has("7"), bracketC: has("L"), bracketD: has("J"), slash: has("/"), dot: has("."), hatch: Number(params.get("hatch") ?? 170) })
    const g = t.grid!
    aspect = g.cellHeight / g.cellWidth
    ;(globalThis as Record<string, unknown>).__tm = { chars: list.map((g, i) => i + ":" + g.character).join(" "), cols: t.grid!.cols, rows: t.grid!.rows, cw: t.grid!.cellWidth, ch: t.grid!.cellHeight, idx }
    if (alive) sh = await t.createMaterialShader(src)
  })
  t.draw(() => {
    t.clear()
    if (!sh) return
    const { cols, rows } = t.grid!
    t.shader(sh)
    t.setUniforms({
      u_time: clock(),
      u_grid: [cols, rows],
      u_aspect: aspect,
      u_dbg: Number(params.get("dbg") ?? -1),
      u_band: Number(params.get("band") ?? 0.047),
      u_g0: [idx.filled, idx.outlined, idx.bracketA, idx.bracketB],
      u_g1: [idx.bracketC, idx.bracketD, idx.slash, idx.dot],
      u_g2: [idx.hatch, idx.blank],
    })
    t.rect(cols, rows)
    t.resetShader()
  })
  return { destroy: () => { alive = false; t.destroy() } }
}
