import { SpendTabs } from "./_components/spend-tabs"

export const metadata = { title: "Animate UI · Lab · Interaction Lab" }

// Libraries thread experiment: Animate UI (Skyleen, MIT + Commons Clause),
// animated drop-ins for shadcn's Radix primitives. Findings in
// docs/libraries/animate-ui.md.
export default function Page() {
  return (
    <main className="flex min-h-dvh flex-col items-center gap-8 bg-background px-6 py-16">
      <header className="flex flex-col items-center gap-1 text-center">
        <h1 className="text-sm font-medium">Animated tabs (Animate UI) beside stock shadcn</h1>
        <p className="text-xs text-muted-foreground">Both share one state; switch on either side</p>
      </header>
      <SpendTabs />
    </main>
  )
}
