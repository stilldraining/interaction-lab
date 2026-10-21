import { Suspense } from "react"

import { SegmentedNav } from "@/components/segmented-nav/segmented-nav"

export default function Page() {
  return (
    <main className="flex min-h-svh items-center justify-center bg-seg-stage p-4">
      {/* nuqs reads search params, which needs a Suspense boundary on a static page */}
      <Suspense>
        <SegmentedNav />
      </Suspense>
    </main>
  )
}
