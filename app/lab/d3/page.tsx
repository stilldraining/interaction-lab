import { ContourField } from "./_components/contour-field"
import { VoronoiScatter } from "./_components/voronoi-scatter"

export const metadata = { title: "d3 · Lab · Interaction Lab" }

// Libraries thread experiment: d3 modules (Mike Bostock and contributors) as
// maths only, d3-contour and d3-delaunay; React and the DOM/canvas draw.
// Findings in docs/libraries/d3.md.
export default function Page() {
  return (
    <main className="flex min-h-dvh flex-col items-center gap-14 bg-background px-6 py-16">
      <section className="flex w-full flex-col items-center gap-4">
        <header className="flex flex-col items-center gap-1 text-center">
          <h1 className="text-sm font-medium">Live contours (d3-contour)</h1>
          <p className="text-xs text-muted-foreground">Atlas part: contours, as vector lines · move the pointer over it</p>
        </header>
        <ContourField />
      </section>
      <section className="flex w-full flex-col items-center gap-4">
        <header className="flex flex-col items-center gap-1 text-center">
          <h1 className="text-sm font-medium">Voronoi scatter (d3-delaunay)</h1>
          <p className="text-xs text-muted-foreground">Atlas study 6, violet (art direction by dakshpixelup)</p>
        </header>
        <VoronoiScatter />
      </section>
    </main>
  )
}
