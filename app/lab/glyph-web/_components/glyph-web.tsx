"use client"

import { parseAsInteger, parseAsStringLiteral, useQueryState } from "nuqs"
import { useEffect, useRef, useState } from "react"

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

import type { WebStats } from "./web-sketch"

const fonts = ["departure", "bundled"] as const

// Mounts the textmode.js sketch on a fresh canvas (destroy() kills the WebGL
// context, so a canvas can't be reused across React's dev double-mount).
export function GlyphWeb() {
  const [font, setFont] = useQueryState("font", parseAsStringLiteral(fonts).withDefault("departure"))
  // Font size in px; Departure Mono is pixel-exact at multiples of 11.
  const [size] = useQueryState("size", parseAsInteger.withDefault(11))
  const hostRef = useRef<HTMLDivElement>(null)
  const [stats, setStats] = useState<WebStats | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const host = hostRef.current
    if (!host) return
    const canvas = document.createElement("canvas")
    canvas.className = "size-full"
    canvas.setAttribute("role", "img")
    canvas.setAttribute("aria-label", "Violet glyph web")
    host.appendChild(canvas)
    let web: { destroy: () => void } | undefined
    let cancelled = false
    setError(null)
    import("./web-sketch")
      .then(({ createGlyphWeb }) => createGlyphWeb(canvas, font, size, { onStats: setStats }))
      .then((w) => {
        if (cancelled) w.destroy()
        else web = w
      })
      .catch((e: unknown) => setError(String(e)))
    return () => {
      cancelled = true
      web?.destroy()
      canvas.remove()
    }
  }, [font, size])

  return (
    <div className="flex w-full flex-col items-center gap-4">
      <div className="relative aspect-4/5 w-full max-w-108 overflow-clip rounded-2xl border border-border bg-[#130e33]">
        <div ref={hostRef} className="size-full" />
      </div>
      <div className="flex flex-col items-center gap-2 font-mono text-xs text-muted-foreground">
        <ToggleGroup type="single" size="sm" value={font} onValueChange={(v) => v && setFont(v as (typeof fonts)[number])}>
          <ToggleGroupItem value="departure" className="font-mono text-xs">
            Departure Mono (TTF)
          </ToggleGroupItem>
          <ToggleGroupItem value="bundled" className="font-mono text-xs">
            bundled UrsaFont
          </ToggleGroupItem>
        </ToggleGroup>
        <span aria-live="polite">
          {error
            ? error
            : stats
              ? `${stats.cols}×${stats.rows} cells · ${stats.fps.toFixed(0)} fps · glyphs ${stats.glyphs}`
              : "loading"}
        </span>
        {stats?.missing ? <span>not in this font: {stats.missing}</span> : null}
      </div>
    </div>
  )
}
