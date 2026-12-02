import { RiveShell } from "./_components/rive-shell"

export const metadata = { title: "Rive · Lab · Interaction Lab" }

// Libraries thread experiment: Rive's React runtime, driving a sample file
// through data binding. Findings in docs/libraries/rive.md.
export default function Page() {
  return (
    <main className="flex min-h-dvh flex-col items-center gap-8 bg-background px-6 py-16">
      <header className="flex flex-col items-center gap-1 text-center">
        <h1 className="text-sm font-medium">Data-bound dashboard (Rive)</h1>
        <p className="text-xs text-muted-foreground">
          React sets the view model; Rive animates. Sample file: Rive&apos;s own{" "}
          <a className="underline" href="https://github.com/rive-app/rive-react/tree/main/examples/public">
            stocks.riv
          </a>{" "}
          (rive-react examples, MIT, © Rive), loaded at runtime from GitHub.
        </p>
      </header>
      <RiveShell />
    </main>
  )
}
