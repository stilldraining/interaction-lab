import { CollapsingSidebar } from "@/components/collapsing-sidebar/collapsing-sidebar"

export default function Page() {
  return (
    <main className="flex min-h-svh items-center justify-center bg-sidebar-demo-stage p-4">
      {/* A box as wide as the open card, so the left edge stays put as it folds */}
      <div className="w-68.75">
        <CollapsingSidebar />
      </div>
    </main>
  )
}
