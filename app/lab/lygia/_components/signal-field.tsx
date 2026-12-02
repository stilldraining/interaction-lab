"use client"

import type { PaperShaderElement } from "@paper-design/shaders"
import { ShaderMount } from "@paper-design/shaders-react"
import { useMotionValueEvent, useReducedMotion, useSpring } from "motion/react"
import { useEffect, useMemo, useRef, useState } from "react"

import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

type Props = { fragmentShader: string; files: string[] }

// A generative field card: lygia GLSL functions on Paper's ShaderMount.
// The pointer pulls the field like a lens (Motion springs feed the uniforms),
// and the dither toggle switches lygia's Bayer quantise on and off.
export function SignalField({ fragmentShader, files }: Props) {
  const ref = useRef<PaperShaderElement>(null)
  const reduced = useReducedMotion()
  const [mode, setMode] = useState<"smooth" | "dither">("smooth")
  const [levels, setLevels] = useState(4)

  // Memoised once: a new uniforms object makes the mount reset every uniform,
  // including the ones the springs are driving.
  const uniforms = useMemo(
    () => ({ u_pointer: [0.5, 0.5], u_pull: 0, u_dither: 0, u_levels: 4 }),
    [],
  )
  const push = (u: Record<string, number | number[]>) => ref.current?.paperShaderMount?.setUniforms(u)

  const spring = { stiffness: 120, damping: 20, mass: 0.6 }
  const px = useSpring(0.5, spring)
  const py = useSpring(0.5, spring)
  const pull = useSpring(0, { stiffness: 90, damping: 18 })
  useMotionValueEvent(px, "change", (x) => push({ u_pointer: [x, py.get()] }))
  useMotionValueEvent(py, "change", (y) => push({ u_pointer: [px.get(), y] }))
  useMotionValueEvent(pull, "change", (v) => push({ u_pull: v }))

  useEffect(() => {
    ref.current?.paperShaderMount?.setUniforms({ u_dither: mode === "dither" ? 1 : 0, u_levels: levels })
  }, [mode, levels])

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const box = e.currentTarget.getBoundingClientRect()
    px.set((e.clientX - box.left) / box.width)
    py.set((e.clientY - box.top) / box.height)
  }

  return (
    <div className="flex w-full max-w-180 flex-col gap-4">
      <div
        className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-border bg-[#0b0614]"
        onPointerEnter={() => pull.set(1)}
        onPointerLeave={() => pull.set(0)}
        onPointerMove={onMove}
      >
        <ShaderMount
          ref={ref}
          fragmentShader={fragmentShader}
          uniforms={uniforms}
          speed={reduced ? 0 : 1}
          className="absolute inset-0"
        />
        <span className="pointer-events-none absolute bottom-3 left-4 font-mono text-xs text-white/70">
          signal field · move the pointer over it
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-6">
        <ToggleGroup
          type="single"
          size="sm"
          variant="outline"
          value={mode}
          onValueChange={(v) => v && setMode(v as "smooth" | "dither")}
        >
          <ToggleGroupItem value="smooth">Smooth</ToggleGroupItem>
          <ToggleGroupItem value="dither">Bayer dither</ToggleGroupItem>
        </ToggleGroup>
        <div className="flex min-w-56 flex-1 items-center gap-3">
          <Label className="text-xs whitespace-nowrap">Levels</Label>
          <Slider
            min={2}
            max={8}
            step={1}
            value={[levels]}
            onValueChange={([v]) => setLevels(v)}
            disabled={mode !== "dither"}
          />
          <span className="w-4 font-mono text-xs tabular-nums">{levels}</span>
        </div>
      </div>

      <p className="font-mono text-xs text-muted-foreground">
        lygia files inlined on the server ({files.length}): {files.join(", ")}
      </p>
    </div>
  )
}
