import "@/components/lab-vendor/litt/litt.css"

import { Suspense } from "react"

import { LittRack } from "./_components/litt-rack"

export const metadata = { title: "litt.md · Lab · Interaction Lab" }

// Libraries thread trial: litt.md (littmd.vercel.app) instrument controls,
// vendored into components/lab-vendor/litt/ with its stylesheet imported only
// here. Swapped in for PluginUI, whose parts need the 62 MB maruaudio package.
// Findings in docs/libraries/litt.md.
export default function Page() {
  return (
    <main className="flex min-h-dvh flex-col items-center gap-8 bg-background px-6 py-16">
      <header className="flex max-w-160 flex-col items-center gap-1 text-center">
        <h1 className="text-sm font-medium">litt.md</h1>
        <p className="text-xs text-muted-foreground">
          knob, seven-segment, fader, VU meter, step sequencer, spring editor · switch the material skin above
        </p>
      </header>
      {/* nuqs reads search params, which needs a Suspense boundary on a static page */}
      <Suspense>
        <LittRack />
      </Suspense>
    </main>
  )
}
