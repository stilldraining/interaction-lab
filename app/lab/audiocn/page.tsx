import { AudiocnRack } from "./_components/audiocn-rack"

export const metadata = { title: "audiocn · Lab · Interaction Lab" }

// Libraries thread trial: audiocn (audiocn.dev, MIT, by OrcDev). Five registry
// items and their 25 supporting files, vendored into components/lab-vendor/audiocn/,
// driven by its synthetic demo signal. Findings in docs/libraries/audiocn.md.
export default function Page() {
  return (
    <main className="dark flex min-h-dvh flex-col items-center gap-8 bg-background px-6 py-16 text-foreground">
      <header className="flex max-w-160 flex-col items-center gap-1 text-center">
        <h1 className="text-sm font-medium">audiocn</h1>
        <p className="text-xs text-muted-foreground">
          electric waveform, electric bars, LCD, knob and level meter on its demo signal · drag the knob for gain
        </p>
      </header>
      <AudiocnRack />
    </main>
  )
}
