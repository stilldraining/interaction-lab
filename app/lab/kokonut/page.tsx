import { departure } from "../departure-mono/_components/departure"
import { DeparturesBoard } from "./_components/departures-board"

export const metadata = { title: "Kokonut UI · Lab · Interaction Lab" }

// Libraries thread experiment: Kokonut UI (kokonut-labs, MIT) parts composed
// with soundcn and Departure Mono. Findings in docs/libraries/kokonut-ui.md.
export default function Page() {
  return (
    <main className={`${departure.variable} flex min-h-dvh flex-col items-center gap-8 bg-background px-6 py-16`}>
      <header className="flex flex-col items-center gap-1 text-center">
        <h1 className="text-sm font-medium">Departures board (Kokonut UI)</h1>
        <p className="text-xs text-muted-foreground">
          Detent dial, wheel picker, split-flap text and liquid glass from{" "}
          <a className="underline" href="https://kokonutui.com">Kokonut UI</a> (MIT), with soundcn ticks and Departure Mono
        </p>
      </header>
      <DeparturesBoard />
    </main>
  )
}
