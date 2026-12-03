"use client"

import { TaskNotificationStack } from "@/components/lab-vendor/abushaidislam/compare/task-notification-stack"

const TASKS = [
  { id: "t1", title: "Fix a failing test", subtitle: "Haiku 5.5 • checkout.spec.ts breaks on a rounding error." },
  { id: "t2", title: "Review a pull request", subtitle: "Opus 5.5 • #482 touches auth and billing." },
  { id: "t3", title: "Update dependencies", subtitle: "Sonnet 5.5 • 12 packages have patch releases." },
  { id: "t4", title: "Write a migration", subtitle: "Haiku 5.5 • Add a nullable archived_at column." },
]

export default function Page() {
  return (
    <main className="fixed inset-0 overflow-hidden bg-[#0d0d0e]">
      <div className="absolute" style={{ left: 178, top: 140, width: 362 }}>
        <TaskNotificationStack
          tasks={TASKS}
          theme="dark"
          stackDepth={3}
          primaryLabel="Done"
          secondaryLabel="Skip"
          style={{ maxWidth: 362, paddingBottom: 0 }}
        />
      </div>
    </main>
  )
}
