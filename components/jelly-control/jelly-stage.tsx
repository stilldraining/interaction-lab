"use client"

import { parseAsStringLiteral, useQueryState } from "nuqs"

import { JellyControl } from "@/components/jelly-control/jelly-control"
import { jellyVariants } from "@/components/jelly-control/jelly-control-motion"
import {
  jellyTheme,
  jellyThemes,
} from "@/components/jelly-control/jelly-control-theme"
import { cn } from "@/lib/utils"

// The page around the control. ?motion=jelly|stretch and ?theme=glass|light pick the
// variant; the glass theme gets soft colour behind the bar for the glass to blur.
export function JellyStage() {
  const [variant] = useQueryState(
    "motion",
    parseAsStringLiteral(jellyVariants).withDefault("jelly")
  )
  const [theme] = useQueryState(
    "theme",
    parseAsStringLiteral(jellyThemes).withDefault("glass")
  )

  return (
    <main
      className={cn(
        "relative isolate flex min-h-svh items-center justify-center overflow-hidden p-4",
        jellyTheme[theme].stage
      )}
    >
      {theme === "glass" && (
        <div aria-hidden className="absolute inset-0 -z-10">
          <div className="absolute top-1/2 left-1/2 size-56 -translate-x-[95%] -translate-y-[70%] rounded-full bg-jelly-glass-violet opacity-70 blur-3xl" />
          <div className="absolute top-1/2 left-1/2 size-44 -translate-x-[5%] -translate-y-[35%] rounded-full bg-jelly-glass-pink opacity-60 blur-3xl" />
          <div className="absolute top-1/2 left-1/2 size-40 translate-x-[55%] -translate-y-[85%] rounded-full bg-jelly-glass-teal opacity-50 blur-3xl" />
        </div>
      )}
      <JellyControl variant={variant} theme={theme} />
    </main>
  )
}
