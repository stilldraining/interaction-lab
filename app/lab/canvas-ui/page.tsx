import { ChromeObject } from "@/components/canvasui/ChromeObject"

import { GlassDemo } from "./_components/glass-demo"

export const metadata = { title: "canvas-ui · Lab · Interaction Lab" }

// Libraries thread experiment: two canvas-ui effects (David Haz, MIT + Commons
// Clause). Glass is a Live HTML effect; Chrome Object is Universal. Findings in
// docs/libraries/canvas-ui.md.
export default function Page() {
  return (
    <main className="flex min-h-dvh flex-col items-center gap-14 bg-background px-6 py-16">
      <section className="flex w-full flex-col items-center gap-4">
        <header className="flex flex-col items-center gap-1 text-center">
          <h1 className="text-sm font-medium">Glass (Live HTML)</h1>
          <p className="text-xs text-muted-foreground">canvas-ui by David Haz · a lens over real, clickable content</p>
        </header>
        <GlassDemo />
      </section>

      <section className="flex w-full flex-col items-center gap-4">
        <header className="flex flex-col items-center gap-1 text-center">
          <h1 className="text-sm font-medium">Chrome Object (Universal)</h1>
          <p className="text-xs text-muted-foreground">canvas-ui by David Haz · our SVG mark as liquid chrome · drag to orbit</p>
        </header>
        <div className="relative h-96 w-full max-w-2xl overflow-clip rounded-2xl border border-border">
          <ChromeObject src="/lab/canvas-ui/mark.svg" className="size-full" />
        </div>
      </section>
    </main>
  )
}
