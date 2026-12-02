"use client"

import { useEffect, useState } from "react"

import { Glass, supportsHtmlInCanvas } from "@/components/canvasui/Glass"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

// canvas-ui Glass over real, interactive content. With HTML-in-canvas
// (Chrome 157+) the lens refracts the live page; without it, it draws only the
// lens over plain HTML. The badge says which this browser is getting.
export function GlassDemo() {
  const [full, setFull] = useState<boolean | null>(null)
  const [clicks, setClicks] = useState(0)

  useEffect(() => {
    // Feature detection has to run in the browser; this is reading an external capability.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setFull(supportsHtmlInCanvas())
  }, [])

  return (
    <div className="flex w-full max-w-2xl flex-col items-center gap-3">
      <Badge variant={full ? "default" : "secondary"}>
        {full === null
          ? "checking browser"
          : full
            ? "HTML-in-canvas available: full effect"
            : "No HTML-in-canvas (needs Chrome 157+): fallback"}
      </Badge>
      <Glass className="h-96 w-full overflow-clip rounded-2xl border border-border" size={180} aberration={0.6}>
        <div className="flex size-full flex-col justify-between bg-[radial-gradient(circle_at_20%_20%,#3b2a8a,transparent_60%),radial-gradient(circle_at_80%_70%,#0f6b5c,transparent_55%)] bg-zinc-950 p-8 text-zinc-100">
          <div className="flex flex-col gap-2">
            <span className="font-mono text-xs text-zinc-400">LIVE CONTENT UNDER THE LENS</span>
            <h2 className="text-3xl font-semibold leading-tight">
              Text you can select,
              <br />a link you can follow
            </h2>
            <p className="max-w-md text-sm text-zinc-300">
              Move the cursor over this card. The glass should bend these words, the gradient and the button below,
              while they stay real HTML. Read more at{" "}
              <a className="underline" href="https://canvasui.dev/docs/components/glass" target="_blank" rel="noreferrer">
                canvasui.dev
              </a>
              .
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Button size="sm" onClick={() => setClicks((n) => n + 1)}>
              Click me through the glass
            </Button>
            <span className="font-mono text-xs text-zinc-400">clicks: {clicks}</span>
          </div>
        </div>
      </Glass>
    </div>
  )
}
