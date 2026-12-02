// SmoothUI's tokens and utilities, scoped to this page (not in globals.css).
import "@/components/lab-vendor/smoothui/smoothui.css"

import { SmoothDemo } from "./_components/smooth-demo"

export const metadata = { title: "SmoothUI · Lab · Interaction Lab" }

// Libraries thread experiment: SmoothUI (educlopez, MIT). Swipe deck, Time
// Machine depth stack, stepper, holographic foil and a WebGL shader reveal.
// Findings in docs/libraries/smoothui.md.
export default function Page() {
  return (
    <main className="flex min-h-dvh flex-col items-center gap-10 bg-background px-6 py-16">
      <header className="flex flex-col items-center gap-1 text-center">
        <h1 className="text-sm font-medium">Five parts (SmoothUI)</h1>
        <p className="text-xs text-muted-foreground">
          From <a className="underline" href="https://smoothui.dev">SmoothUI</a> (MIT), filled with lab content
        </p>
      </header>
      <SmoothDemo />
    </main>
  )
}
