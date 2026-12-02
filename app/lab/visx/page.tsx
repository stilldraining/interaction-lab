import { UsageChart } from "./_components/usage-chart"

export const metadata = { title: "visx · Lab · Interaction Lab" }

// Libraries thread experiment: visx (Airbnb), low-level React SVG chart parts.
// Findings in docs/libraries/visx.md.
export default function Page() {
  return (
    <main className="flex min-h-dvh flex-col items-center gap-8 bg-background px-6 py-16">
      <header className="flex flex-col items-center gap-1 text-center">
        <h1 className="text-sm font-medium">Usage chart (visx + NumberFlow)</h1>
        <p className="text-xs text-muted-foreground">Gradient area, axes and a crosshair; the readout rolls</p>
      </header>
      <UsageChart />
    </main>
  )
}
