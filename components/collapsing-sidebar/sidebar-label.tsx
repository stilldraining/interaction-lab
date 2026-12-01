"use client"

import { motion } from "motion/react"
import type { ReactNode } from "react"

import {
  labelHidden,
  labelIn,
  labelOut,
  labelShown,
} from "@/components/collapsing-sidebar/collapsing-sidebar-motion"

// Text that fades and blurs out together when the sidebar collapses, then back
// in one after another (by `order`, top to bottom) as it opens. It stays in the
// page while hidden, so screen readers still hear each row's name.
export function SidebarLabel({
  collapsed,
  order,
  className,
  children,
}: {
  collapsed: boolean
  order: number
  className?: string
  children: ReactNode
}) {
  return (
    <motion.span
      className={className}
      initial={false}
      animate={collapsed ? labelHidden : labelShown}
      transition={collapsed ? labelOut : labelIn(order)}
    >
      {children}
    </motion.span>
  )
}
