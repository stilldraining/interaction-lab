import { Suspense } from "react"

import { IslandStage } from "./_components/island-stage"

export const metadata = { title: "Spark · Lab · Interaction Lab" }

// Libraries thread experiment: Spark (World Labs) inside React Three Fiber in
// Next 16. A procedural splat island sampled from an SDF, a GPU pulse, pixel
// upscale. Findings in docs/libraries/spark.md.
export default function Page() {
  return (
    <main className="flex min-h-dvh flex-col items-center gap-8 bg-background px-6 py-16">
      <header className="flex max-w-120 flex-col items-center gap-1 text-center">
        <h1 className="text-sm font-medium">Splat island</h1>
        <p className="text-xs text-muted-foreground">
          Spark on React Three Fiber · procedural splats from an SDF · click to send a pulse
        </p>
      </header>
      {/* nuqs reads search params, which needs a Suspense boundary on a static page */}
      <Suspense>
        <IslandStage />
      </Suspense>
    </main>
  )
}
