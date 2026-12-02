import { SoundSettings } from "./_components/sound-settings"

export const metadata = { title: "soundcn · Lab · Interaction Lab" }

// Libraries thread experiment: soundcn (Kapish Dima, MIT) with CC0 sounds by
// Kenney. The first try at the "sound" layer. Findings in docs/libraries/soundcn.md.
export default function Page() {
  return (
    <main className="flex min-h-dvh flex-col items-center gap-8 bg-background px-6 py-16">
      <header className="flex flex-col items-center gap-1 text-center">
        <h1 className="text-sm font-medium">Settings that click (soundcn)</h1>
        <p className="text-xs text-muted-foreground">
          Switch on and off sounds, and a soft click on save. Sounds: CC0, by{" "}
          <a className="underline" href="https://kenney.nl">Kenney</a>; installed through{" "}
          <a className="underline" href="https://www.soundcn.xyz">soundcn</a>.
        </p>
      </header>
      <SoundSettings />
    </main>
  )
}
