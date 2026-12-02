"use client"

import { AnimatePresence, motion } from "motion/react"
import { parseAsStringLiteral, useQueryState } from "nuqs"
import { useEffect, useRef, useState } from "react"

import { Button } from "@/components/ui/button"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

import type { FieldStats, FieldTag } from "./field-sketch"

const modes = ["shader", "cpu"] as const

// Mounts the textmode.js sketch on a canvas and draws the HUD tags as DOM over
// it. textmode.js is imported inside the effect, so nothing runs on the server.
export function GlyphField() {
  const [mode, setMode] = useQueryState("mode", parseAsStringLiteral(modes).withDefault("shader"))
  const hostRef = useRef<HTMLDivElement>(null)
  const pulseRef = useRef<() => void>(() => {})
  const [stats, setStats] = useState<FieldStats | null>(null)
  const [tags, setTags] = useState<FieldTag[]>([])

  useEffect(() => {
    const host = hostRef.current
    if (!host) return
    // A fresh canvas per mount: destroy() releases the WebGL context, so a
    // canvas can't be reused (React's dev double-mount would otherwise hand
    // the second instance a dead context).
    const canvas = document.createElement("canvas")
    canvas.className = "size-full cursor-crosshair"
    canvas.setAttribute("role", "img")
    canvas.setAttribute("aria-label", "Live glyph field")
    host.appendChild(canvas)
    let field: { destroy: () => void; pulse: () => void } | undefined
    let cancelled = false
    import("./field-sketch").then(({ createGlyphField }) =>
      createGlyphField(canvas, mode, {
        onStats: setStats,
        onTag: (tag) => {
          setTags((all) => [...all.slice(-3), tag])
          setTimeout(() => setTags((all) => all.filter((x) => x.id !== tag.id)), 2400)
        },
      }).then((f) => {
        if (cancelled) f.destroy()
        else {
          field = f
          pulseRef.current = f.pulse
        }
      }),
    )
    return () => {
      cancelled = true
      field?.destroy()
      canvas.remove()
    }
  }, [mode])

  return (
    <div className="flex w-full flex-col items-center gap-4">
      <div className="relative h-120 w-full max-w-200 overflow-clip rounded-2xl border border-border bg-[#0a0b10]">
        <div ref={hostRef} className="size-full" />
        <AnimatePresence>
          {tags.map((tag) => (
            <motion.div
              key={tag.id}
              className="pointer-events-none absolute flex items-center gap-1.5 font-mono text-[10px] text-white"
              style={{ left: tag.x, top: tag.y }}
              initial={{ opacity: 0, x: 4, filter: "blur(4px)" }}
              animate={{ opacity: 1, x: 10, filter: "blur(0px)" }}
              exit={{ opacity: 0, filter: "blur(4px)" }}
              transition={{ duration: 0.25 }}
            >
              <span className="size-1.5 -translate-x-3 rounded-full bg-white" />
              <span className="rounded-sm bg-white/10 px-1.5 py-0.5 backdrop-blur">{tag.label}</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-3 font-mono text-xs text-muted-foreground">
        <Button variant="outline" size="sm" onClick={() => pulseRef.current()}>
          Send pulse
        </Button>
        <ToggleGroup type="single" size="sm" value={mode} onValueChange={(v) => v && setMode(v as (typeof modes)[number])}>
          <ToggleGroupItem value="shader" className="font-mono text-xs">
            material shader
          </ToggleGroupItem>
          <ToggleGroupItem value="cpu" className="font-mono text-xs">
            CPU loop
          </ToggleGroupItem>
        </ToggleGroup>
        <span aria-live="polite">
          {stats
            ? `${stats.cols}×${stats.rows} cells · draw callback ${stats.jsMs.toFixed(2)} ms · ${stats.fps.toFixed(0)} fps`
            : "loading"}
        </span>
      </div>
    </div>
  )
}
