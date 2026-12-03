import { Suspense } from "react"

import { LiquidBoard } from "./_components/liquid-board"

export const metadata = { title: "Liquid Charts · Lab · Interaction Lab" }

// Libraries thread trial: Liquid Charts (liquid.ojieame.design, by Ojieame;
// source-available, free with its credit kept visible). Four chart families and
// their 103 files, vendored into components/lab-vendor/liquid-charts/.
// Findings in docs/libraries/liquid-charts.md.
export default function Page() {
  return (
    <main className="dark flex min-h-dvh flex-col items-center gap-8 bg-background px-6 py-16 text-foreground">
      <header className="flex max-w-160 flex-col items-center gap-1 text-center">
        <h1 className="text-sm font-medium">Liquid Charts</h1>
        <p className="text-xs text-muted-foreground">bar, donut and gauge, flat · ?glass=1 adds glass and the liquid area chart</p>
        <p className="max-w-120 text-xs text-destructive">
          Don&apos;t add ?glass=1 in the Claude app&apos;s browser or in Chrome on Windows: the glass shader takes over 80 s to
          compile on Direct3D and hangs the whole app (the area chart&apos;s shader alone stalls it for about 4 s). It works on
          Vulkan and Metal.
        </p>
      </header>
      {/* nuqs reads search params, which needs a Suspense boundary on a static page */}
      <Suspense>
        <LiquidBoard />
      </Suspense>
    </main>
  )
}
