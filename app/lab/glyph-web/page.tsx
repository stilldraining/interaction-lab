import { Suspense } from "react"

import { GlyphWeb } from "./_components/glyph-web"

export const metadata = { title: "Glyph web · Lab · Interaction Lab" }

// Libraries thread experiment: textmode.js with a custom font (Departure Mono
// OTF) on dakshpixelup's Study 6 "violet glyph web". Findings in
// docs/libraries/textmode-js.md and docs/libraries/departure-mono.md.
export default function Page() {
  return (
    <main className="flex min-h-dvh flex-col items-center gap-8 bg-background px-6 py-16">
      <header className="flex max-w-160 flex-col items-center gap-1 text-center">
        <h1 className="text-sm font-medium">Glyph web</h1>
        <p className="text-xs text-muted-foreground">
          textmode.js · custom font · ridged-noise web, glyphs re-rolled per cell · after Study 6 (dakshpixelup)
        </p>
      </header>
      {/* nuqs reads search params, which needs a Suspense boundary on a static page */}
      <Suspense>
        <GlyphWeb />
      </Suspense>
    </main>
  )
}
