import { Suspense } from "react"

import { PillNav } from "@/components/pill-nav"

export default function Page() {
  return (
    <main className="flex min-h-svh items-center justify-center p-4">
      <div className="flex aspect-square w-full max-w-md items-center justify-center rounded-3xl bg-nav-stage">
        {/* nuqs reads search params, which needs a Suspense boundary on a static page */}
        <Suspense>
          <PillNav />
        </Suspense>
      </div>
    </main>
  )
}
