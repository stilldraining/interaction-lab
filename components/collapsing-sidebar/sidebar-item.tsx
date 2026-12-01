"use client"

import type { LucideIcon } from "lucide-react"
import { AnimatePresence, motion } from "motion/react"
import { cn } from "cn"

import {
  dotIn,
  dotOut,
  highlightSpring,
} from "@/components/collapsing-sidebar/collapsing-sidebar-motion"
import { SidebarLabel } from "@/components/collapsing-sidebar/sidebar-label"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

// One row: icon, label and an optional count. The selected row carries the
// highlight, which slides between rows as a shared layout element. Collapsed,
// the row is a 45px square and a count shrinks to a dot on the icon.
export function SidebarItem({
  icon: Icon,
  label,
  count,
  order,
  collapsed,
  selected,
  onSelect,
}: {
  icon: LucideIcon
  label: string
  count?: number
  order: number
  collapsed: boolean
  selected?: boolean
  onSelect: () => void
}) {
  return (
    <Button
      variant="ghost"
      aria-current={selected ? "page" : undefined}
      className={cn(
        "relative h-11.25 w-full justify-start gap-[19.5px] overflow-hidden rounded-xl pl-3 text-[17px] font-medium transition-colors hover:bg-transparent hover:text-sidebar-demo-ink active:not-aria-[haspopup]:translate-y-0 dark:hover:bg-transparent",
        selected ? "text-sidebar-demo-ink" : "text-sidebar-demo-muted"
      )}
      onClick={onSelect}
    >
      {selected && (
        <motion.span
          layoutId="sidebar-highlight"
          className="absolute inset-0 rounded-xl bg-sidebar-demo-highlight"
          transition={highlightSpring}
        />
      )}
      <span className="relative">
        <Icon className="size-5" strokeWidth={2} />
        <AnimatePresence>
          {count !== undefined && collapsed && (
            <motion.span
              aria-hidden
              className="absolute -top-0.5 -right-0.5 size-1.75 rounded-full bg-sidebar-demo-badge"
              initial={{ scale: 0 }}
              animate={{ scale: 1, transition: dotIn }}
              exit={{ scale: 0, transition: dotOut }}
            />
          )}
        </AnimatePresence>
      </span>
      <SidebarLabel
        collapsed={collapsed}
        order={order}
        className="relative flex items-center gap-2"
      >
        {label}
        {count !== undefined && (
          <Badge className="size-5.5 rounded-full bg-sidebar-demo-badge p-0 text-[13px] text-sidebar-demo-ink tabular-nums">
            {count}
            <span className="sr-only"> unread</span>
          </Badge>
        )}
      </SidebarLabel>
    </Button>
  )
}
