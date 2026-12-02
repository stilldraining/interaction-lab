import { Suspense } from "react"

import { DoneCard } from "./_components/done-card"
import { StudySix } from "./_components/study-six"

export const metadata = { title: "Paper shaders · Lab · Interaction Lab" }

// Libraries thread experiment for @paper-design/shaders-react (Paper, paper.design).
// Findings are written up in docs/libraries/paper-shaders.md.
export default function Page() {
  return (
    <main className="flex min-h-dvh flex-col items-center gap-16 bg-wipe-stage px-6 py-16">
      <section className="flex flex-col items-center gap-8">
        <header className="flex flex-col items-center gap-1 text-center">
          <h1 className="text-sm font-medium text-wipe-ink">Iridescent wipe</h1>
          <p className="text-xs text-wipe-muted">Atlas part · material · press Mark done</p>
        </header>
        {/* nuqs reads search params, which needs a Suspense boundary on a static page */}
        <Suspense>
          <DoneCard />
        </Suspense>
      </section>

      <section className="flex w-full flex-col items-center gap-8">
        <header className="flex flex-col items-center gap-1 text-center">
          <h1 className="text-sm font-medium text-wipe-ink">Study 6 looks, stock shaders</h1>
          <p className="text-xs text-wipe-muted">Art direction by dakshpixelup · Paper shaders only, no custom code</p>
        </header>
        <StudySix />
      </section>
    </main>
  )
}
