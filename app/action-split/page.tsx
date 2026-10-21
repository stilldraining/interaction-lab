import { Suspense } from "react"

import { ActionSplit } from "@/components/action-split/action-split"

export default function Page() {
  return (
    <main className="flex min-h-svh items-center justify-center bg-split-stage p-4">
      {/* nuqs reads search params, which needs a Suspense boundary on a static page */}
      <Suspense>
        <ActionSplit />
      </Suspense>
    </main>
  )
}
