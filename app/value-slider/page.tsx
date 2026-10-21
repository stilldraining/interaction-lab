import { Suspense } from "react"

import { ValueSlider } from "@/components/value-slider/value-slider"

export default function Page() {
  return (
    <main className="flex min-h-svh items-center justify-center bg-slider-stage p-4">
      {/* nuqs reads search params, which needs a Suspense boundary on a static page */}
      <Suspense>
        <ValueSlider />
      </Suspense>
    </main>
  )
}
