import { EdgeGlobe } from "./_components/edge-globe"

export const metadata = { title: "Globe · Lab · Interaction Lab" }

// Libraries thread experiment: cobe (Shu Ding), a 5 KB WebGL dot globe.
// Findings in docs/libraries/cobe.md.
export default function Page() {
  return (
    <main className="flex min-h-dvh flex-col items-center gap-8 bg-background px-6 py-16">
      <header className="flex flex-col items-center gap-1 text-center">
        <h1 className="text-sm font-medium">Edge globe (cobe)</h1>
        <p className="text-xs text-muted-foreground">
          Drag to spin · requests fly from the hub as arcs · flatten unrolls it into a map
        </p>
      </header>
      <EdgeGlobe />
    </main>
  )
}
