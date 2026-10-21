"use client"

import { AnimatePresence, motion } from "motion/react"
import { useState, type Ref } from "react"

import {
  segLabelHidden,
  segLabelIn,
  segLabelOut,
  segLabelShown,
  segSelectedTone,
  segShapeFor,
  segSpring,
} from "@/components/segmented-nav/segmented-nav-motion"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

// One link. `distance` is how many places it is from the hovered one (null when
// nothing is hovered): 0 grows into the white labelled pill, 1 and 2 grow taller
// and lighter, the rest stay small ticks.
export function SegmentedNavItem({
  label,
  distance,
  selected,
  itemRef,
  onFocus,
  onBlur,
  onClick,
  onLabelWidth,
}: {
  label: string
  distance: number | null
  selected: boolean
  itemRef: Ref<HTMLButtonElement>
  onFocus: () => void
  onBlur: () => void
  onClick: () => void
  onLabelWidth: (width: number) => void
}) {
  // The hovered pill sizes to its label; measured once.
  const [labelWidth, setLabelWidth] = useState<number>()
  const measure = (el: HTMLSpanElement | null) => {
    if (!el) return
    setLabelWidth(el.offsetWidth)
    onLabelWidth(el.offsetWidth)
  }

  const shape = segShapeFor(distance, labelWidth)
  const tone = distance === null && selected ? segSelectedTone : shape.tone

  return (
    <Button
      asChild
      className={cn(
        "relative grid shrink-0 place-items-center overflow-hidden p-0 text-seg-ink transition-colors duration-200 hover:opacity-100",
        tone
      )}
    >
      <motion.button
        ref={itemRef}
        type="button"
        aria-label={label}
        aria-current={selected ? "page" : undefined}
        onFocus={onFocus}
        onBlur={onBlur}
        onClick={onClick}
        initial={false}
        animate={{
          width: shape.width,
          height: shape.height,
          borderRadius: shape.radius,
        }}
        transition={segSpring}
      >
        {/* Sizer: the label's width, so the pill knows how wide to grow. */}
        <span
          ref={measure}
          aria-hidden
          className="invisible absolute text-[13px] font-medium whitespace-nowrap uppercase"
        >
          {label}
        </span>
        <AnimatePresence initial={false}>
          {distance === 0 && (
            <motion.span
              aria-hidden
              className="text-[13px] font-medium whitespace-nowrap uppercase"
              initial={segLabelHidden}
              animate={segLabelShown}
              exit={{ ...segLabelHidden, transition: segLabelOut }}
              transition={segLabelIn}
            >
              {label}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>
    </Button>
  )
}
