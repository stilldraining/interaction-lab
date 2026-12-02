import { AceternityDemo } from "./_components/aceternity-demo"

export const metadata = { title: "Aceternity UI · Lab · Interaction Lab" }

// Libraries thread experiment: Aceternity UI's free Card Stack and Multi Step
// Loader (Aceternity License: fine in apps, not in a kit we publish).
// Findings in docs/libraries/aceternity-ui.md.
export default function Page() {
  return (
    <main className="flex min-h-dvh flex-col items-center gap-8 bg-background px-6 py-16">
      <header className="flex flex-col items-center gap-1 text-center">
        <h1 className="text-sm font-medium">Depth stack and step loader (Aceternity UI)</h1>
        <p className="text-xs text-muted-foreground">
          Free components from <a className="underline" href="https://ui.aceternity.com">Aceternity UI</a>, used as installed
        </p>
      </header>
      <AceternityDemo />
    </main>
  )
}
