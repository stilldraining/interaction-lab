// The vendors' styles, scoped to this page (not in globals.css).
import "@/components/lab-vendor/bevel/bevel.css"
import "@/components/lab-vendor/doto-ui/doto-ui.css"
import "@/components/lab-vendor/smoothui/smoothui.css"

import { InstrumentPanel } from "./_components/instrument-panel"

export const metadata = { title: "Instrument panel · Lab · Interaction Lab" }

// Libraries thread experiment: batch 1 of the shadcn registry candidates in
// one piece. Findings in docs/libraries/{crucible-ui,doto-ui,tactile-ui,
// cult-ui,bevel,soundza}.md.
export default function Page() {
  return (
    <main className="flex min-h-dvh flex-col items-center gap-8 bg-background px-6 py-16">
      <header className="flex flex-col items-center gap-1 text-center">
        <h1 className="text-sm font-medium">Instrument panel (registry batch 1)</h1>
        <p className="text-xs text-muted-foreground">
          Crucible, Doto UI, Tactile UI, Cult UI, Bevel and Soundza, from shadcn&apos;s registry index
        </p>
      </header>
      <InstrumentPanel />
    </main>
  )
}
