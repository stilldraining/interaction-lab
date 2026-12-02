import { Suspense } from "react"

import { GlyphField } from "./_components/glyph-field"

export const metadata = { title: "textmode.js · Lab · Interaction Lab" }

// Libraries thread experiment: textmode.js (humanbydefinition) on Atlas study 5
// (dakshpixelup's "more ascii"): noise glyph field, contours, pulse rings, HUD
// tags. Our own look. Findings in docs/libraries/textmode-js.md.
export default function Page() {
  return (
    <main className="flex min-h-dvh flex-col items-center gap-8 bg-background px-6 py-16">
      <header className="flex max-w-160 flex-col items-center gap-1 text-center">
        <h1 className="text-sm font-medium">Glyph field</h1>
        <p className="text-xs text-muted-foreground">
          textmode.js · noise bands, contour dots, pulse rings · click the field or Send pulse · after Atlas study 5
          (dakshpixelup)
        </p>
      </header>
      {/* nuqs reads search params, which needs a Suspense boundary on a static page */}
      <Suspense>
        <GlyphField />
      </Suspense>
    </main>
  )
}
