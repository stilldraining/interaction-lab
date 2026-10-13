import { Suspense } from "react"

import { JellyStage } from "@/components/jelly-control/jelly-stage"

export default function Page() {
  return (
    // nuqs reads search params, which needs a Suspense boundary on a static page
    <Suspense>
      <JellyStage />
    </Suspense>
  )
}
