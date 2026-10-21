"use client"

import { AnimatePresence, motion } from "motion/react"
import { useState, type ReactNode } from "react"

import {
  slotMotion,
  splitHidden,
  splitIn,
  splitOut,
  splitPress,
  splitPressSpring,
  splitShown,
  splitWidth,
  type SplitEmerge,
} from "@/components/action-split/action-split-motion"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

// One slot in the row: a button whose width springs to fit whatever it holds, with
// the content swapping through a blur. `contentKey` names the content; when it's
// null the slot is empty, closes to nothing and takes its gap with it. The pill
// itself is drawn by the goo layer behind (action-split-goo.tsx), so the slot
// reports its width and press for that layer to follow.
export function ActionSplitSlot({
  contentKey,
  label,
  onClick,
  onWidth,
  onPress,
  emerge,
  children,
}: {
  contentKey: string | null
  label?: string
  onClick?: () => void
  onWidth?: (width: number) => void
  onPress?: (pressed: boolean) => void
  // Which neighbour this slot grows out from, when it opens.
  emerge?: SplitEmerge
  children?: ReactNode
}) {
  const [width, setWidth] = useState<number>()
  const empty = contentKey === null

  // Measure the incoming content (it stays in flow; the outgoing copy pops out).
  const measure = (el: HTMLSpanElement | null) => {
    if (!el) return
    const observer = new ResizeObserver(() => {
      // An outgoing copy reports 0 once removed; only live content sizes the slot.
      if (!el.isConnected || !el.offsetWidth) return
      setWidth(el.offsetWidth)
      onWidth?.(el.offsetWidth)
    })
    observer.observe(el)
    return () => observer.disconnect()
  }

  return (
    <Button
      asChild
      // No CSS transition: Motion drives the width, and the goo layer follows the same spring.
      className="relative h-9 shrink-0 justify-start overflow-hidden rounded-full border-0 bg-transparent p-0 text-split-ink transition-none hover:bg-transparent"
    >
      <motion.button
        type="button"
        aria-label={label}
        aria-hidden={empty || undefined}
        tabIndex={empty ? -1 : undefined}
        onClick={onClick}
        whileTap={empty ? undefined : splitPress}
        onTapStart={() => onPress?.(true)}
        onTap={() => onPress?.(false)}
        onTapCancel={() => onPress?.(false)}
        initial={false}
        animate={{
          width: empty ? 0 : (width ?? "auto"),
          ...slotMotion(empty, emerge),
          opacity: empty ? 0 : 1,
        }}
        transition={{ default: splitWidth, scale: splitPressSpring }}
        style={{ borderRadius: 999 }}
      >
        <AnimatePresence mode="popLayout" initial={false}>
          {!empty && (
            <motion.span
              key={contentKey}
              ref={measure}
              className={cn("flex h-9 w-max shrink-0 items-center")}
              initial={splitHidden}
              animate={splitShown}
              exit={{ ...splitHidden, transition: splitOut }}
              transition={splitIn}
            >
              {children}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>
    </Button>
  )
}
