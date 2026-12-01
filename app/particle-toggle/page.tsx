import { Suspense } from "react"

import { ParticleToggle } from "@/components/particle-toggle/particle-toggle"

export default function Page() {
  return (
    // nuqs reads search params, which needs a Suspense boundary on a static page
    <Suspense>
      <ParticleToggle />
    </Suspense>
  )
}
