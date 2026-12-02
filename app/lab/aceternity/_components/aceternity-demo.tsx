"use client"

import { useState } from "react"

import { Button } from "@/components/ui/button"
import { CardStack } from "@/components/lab-vendor/aceternity/card-stack"
import { MultiStepLoader } from "@/components/lab-vendor/aceternity/multi-step-loader"

// Aceternity UI (free tier, Aceternity License): Card Stack and Multi Step
// Loader, used as installed. Both run on timers: the stack rotates every 5 s,
// the loader steps every `duration` ms.
const CARDS = [
  { id: 0, name: "Edge rollout", designation: "Deploy · 2 min ago", content: <p>All nine regions are serving build <b>4e0574a</b>.</p> },
  { id: 1, name: "Splat island", designation: "Review · 14 min ago", content: <p>The glass crystal looks black on a dark backdrop. Put something behind it.</p> },
  { id: 2, name: "November spend", designation: "Usage · 1 h ago", content: <p>£4,812 across 30 days, up 6% on October.</p> },
  { id: 3, name: "lygia", designation: "Library · today", content: <p>Tried, lab only: the Prosperity licence bars commercial use.</p> },
]

const STEPS = [
  { text: "Resolving registry items" },
  { text: "Installing motion" },
  { text: "Building the island" },
  { text: "Sorting 1.2M splats" },
  { text: "Warming nine edge caches" },
  { text: "Live" },
]

export function AceternityDemo() {
  const [loading, setLoading] = useState(false)

  return (
    <div className="flex w-full max-w-180 flex-col items-center gap-16">
      <section className="flex flex-col items-center gap-4 pt-10">
        <h2 className="font-mono text-xs text-muted-foreground">Card Stack · rotates every 5 s</h2>
        <CardStack items={CARDS} />
      </section>

      <section className="flex flex-col items-center gap-4">
        <h2 className="font-mono text-xs text-muted-foreground">Multi Step Loader · full-screen overlay</h2>
        <Button onClick={() => setLoading(true)}>Run deploy</Button>
        <MultiStepLoader loadingStates={STEPS} loading={loading} duration={1200} loop={false} />
        {loading && (
          <Button variant="outline" className="fixed top-6 right-6 z-[110]" onClick={() => setLoading(false)}>
            Close
          </Button>
        )}
      </section>
    </div>
  )
}
