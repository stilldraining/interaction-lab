"use client"

import { useState } from "react"

import { Button } from "@/components/ui/button"
import { NotificationStack, type Notice } from "@/components/lab-vendor/affectui/notification-stack"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

// affectUI's Notification Stack (MIT, one self-contained file with its own CSS).
// It reads --aui-* variables, so "ours" maps them to our shadcn tokens on the
// wrapper; "stock" leaves its own light defaults.
const THEMED =
  "[--aui-surface:var(--card)] [--aui-border:var(--border)] [--aui-ink:var(--card-foreground)] " +
  "[--aui-muted:var(--muted-foreground)] [--aui-blue:#8a5cff] [--aui-font:var(--font-sans)] [--aui-radius-lg:var(--radius-lg)]"

const SEED: Notice[] = [
  { id: "n1", badge: "Deploy", title: "Edge rollout finished", text: "All nine regions are serving build 4e0574a.", pattern: "orbit", action: { label: "Open log" } },
  { id: "n2", badge: "Review", title: "Two comments on the splat island", text: "Glass crystal looks dark on a black backdrop.", pattern: "grid" },
  { id: "n3", badge: "Usage", title: "November spend is in", text: "£4,812 across 30 days, up 6% on October.", pattern: "rays", action: { label: "See chart" } },
  { id: "n4", badge: "Library", title: "lygia tried", text: "Lab only: Prosperity licence. Entry updated.", pattern: "orbit" },
]

let counter = 5

export function NoticeDemo() {
  const [notices, setNotices] = useState(SEED)
  const [theme, setTheme] = useState<"ours" | "stock">("ours")
  const [dismissed, setDismissed] = useState<string[]>([])

  return (
    <div className="flex w-full max-w-md flex-col items-center gap-6">
      <div className={`flex min-h-56 w-full justify-center ${theme === "ours" ? THEMED : ""}`}>
        <NotificationStack
          key={theme}
          notices={notices}
          onDismiss={(n) => setDismissed((d) => [n.title, ...d].slice(0, 4))}
        />
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3">
        <Button
          size="sm"
          variant="outline"
          onClick={() => {
            const id = `n${counter++}`
            setNotices((list) => [
              { id, badge: "New", title: `Signal ${id.slice(1)} arrived`, text: "Added to the front of the stack.", pattern: "grid" },
              ...list,
            ])
          }}
        >
          Add notice
        </Button>
        <Button size="sm" variant="ghost" onClick={() => { setNotices([...SEED]); setDismissed([]) }}>
          Reset
        </Button>
        <ToggleGroup type="single" size="sm" variant="outline" value={theme} onValueChange={(v) => v && setTheme(v as "ours" | "stock")}>
          <ToggleGroupItem value="ours">Our tokens</ToggleGroupItem>
          <ToggleGroupItem value="stock">Stock</ToggleGroupItem>
        </ToggleGroup>
      </div>

      <p className="font-mono text-xs text-muted-foreground">
        dismissed: {dismissed.length ? dismissed.join(" · ") : "none yet"}
      </p>
    </div>
  )
}
