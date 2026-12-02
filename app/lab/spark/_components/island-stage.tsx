"use client"

import dynamic from "next/dynamic"
import { parseAsFloat, parseAsStringLiteral, useQueryState } from "nuqs"
import { useState } from "react"

import { Button } from "@/components/ui/button"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

import type { IslandStats } from "./island-scene"
import { postModes, type PostMode } from "./post-modes"

// three and Spark touch window and WebGL at import time, so the scene loads on
// the client only. next/dynamic with ssr:false must be called from a client
// component in this Next version.
const IslandScene = dynamic(() => import("./island-scene"), {
  ssr: false,
  loading: () => <div className="size-full animate-pulse bg-muted/20" />,
})

const ratios = [0.25, 0.5, 1]
const modes: { mode: PostMode; label: string }[] = [
  { mode: "off", label: "full colour" },
  { mode: "depth", label: "ColorDepth (linear)" },
  { mode: "srgb", label: "sRGB posterise" },
  { mode: "dither", label: "posterise + dither" },
]

export function IslandStage() {
  // ?px=0.25 renders at a quarter resolution and scales up with nearest-neighbour.
  const [pixelRatio, setPixelRatio] = useQueryState("px", parseAsFloat.withDefault(0.25))
  // ?post= picks the colour pass after the render (see pixel-post.ts).
  const [post, setPost] = useQueryState("post", parseAsStringLiteral(postModes).withDefault("srgb"))
  const [stats, setStats] = useState<IslandStats | null>(null)
  const [pulseKey, setPulseKey] = useState(0)
  const pulse = () => setPulseKey((k) => k + 1)

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="size-120 overflow-clip rounded-2xl border border-border">
        <IslandScene pixelRatio={pixelRatio} post={post} pulseKey={pulseKey} onPulse={pulse} onStats={setStats} />
      </div>
      <div className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
        <Button variant="outline" size="sm" onClick={pulse}>
          Send pulse
        </Button>
        <ToggleGroup
          type="single"
          size="sm"
          value={String(pixelRatio)}
          onValueChange={(v) => v && setPixelRatio(Number(v))}
        >
          {ratios.map((r) => (
            <ToggleGroupItem key={r} value={String(r)} className="font-mono text-xs">
              dpr {r}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
        <ToggleGroup type="single" size="sm" value={post} onValueChange={(v) => v && setPost(v as PostMode)}>
          {modes.map((m) => (
            <ToggleGroupItem key={m.mode} value={m.mode} className="font-mono text-xs">
              {m.label}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </div>
      <div className="font-mono text-xs text-muted-foreground">
        <span aria-live="polite">
          {stats
            ? `· ${stats.splats.toLocaleString()} splats · built in ${stats.buildMs.toFixed(0)} ms · median frame ${stats.frameMs.toFixed(1)} ms`
            : "· loading"}
        </span>
      </div>
    </div>
  )
}
