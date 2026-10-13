import { Suspense } from "react"

import { VibeSelect } from "@/components/vibe-select/vibe-select"

export default function Page() {
  return (
    <main className="flex min-h-svh items-start justify-center bg-vibe-stage px-4 pt-[30svh]">
      {/* nuqs reads search params, which needs a Suspense boundary on a static page */}
      <Suspense>
        <VibeSelect />
      </Suspense>
    </main>
  )
}
