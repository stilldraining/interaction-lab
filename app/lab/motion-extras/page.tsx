import { CompassReadout } from "./_components/compass-readout"
import { Readouts } from "./_components/readouts"
import { ShapeMorph } from "./_components/shape-morph"

export const metadata = { title: "Motion extras · Lab · Interaction Lab" }

// Libraries thread experiment: NumberFlow (Maxwell Barvian) for rolling digits
// and flubber (Noah Veltman) for shape morphs, both alongside Motion.
// Findings in docs/libraries/number-flow.md and docs/libraries/flubber.md.
export default function Page() {
  return (
    <main className="flex min-h-dvh flex-col items-center gap-14 bg-background px-6 py-16">
      <section className="flex flex-col items-center gap-4">
        <header className="flex flex-col items-center gap-1 text-center">
          <h1 className="text-sm font-medium">Heading dial (NumberFlow + Motion inertia)</h1>
          <p className="text-xs text-muted-foreground">Atlas study 2 (Motion&apos;s compass), without the motion blur</p>
        </header>
        <CompassReadout />
      </section>
      <section className="flex w-full flex-col items-center gap-4">
        <header className="flex flex-col items-center gap-1 text-center">
          <h1 className="text-sm font-medium">Readouts (NumberFlow)</h1>
          <p className="text-xs text-muted-foreground">Intl formats rolling together</p>
        </header>
        <Readouts />
      </section>
      <section className="flex w-full flex-col items-center gap-4">
        <header className="flex flex-col items-center gap-1 text-center">
          <h1 className="text-sm font-medium">Shape morph (flubber vs Motion)</h1>
          <p className="text-xs text-muted-foreground">play → pause → stop → star → circle</p>
        </header>
        <ShapeMorph />
      </section>
    </main>
  )
}
