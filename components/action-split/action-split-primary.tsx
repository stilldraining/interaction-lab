"use client"

import { X, type LucideIcon } from "lucide-react"
import { AnimatePresence, motion } from "motion/react"

import {
  splitHidden,
  splitIn,
  splitOut,
  splitShown,
} from "@/components/action-split/action-split-motion"
import { cn } from "@/lib/utils"

// Pay or Request, which can close down to ✕ without being replaced: the colour
// circle stays where it is and fades to the pill's colour as its arrow becomes ✕,
// and the label drops out of the layout so the shrinking slot clips it away.
export function ActionSplitPrimary({
  icon: Icon,
  tone,
  label,
  closed,
}: {
  icon: LucideIcon
  tone: string
  label: string
  closed: boolean
}) {
  return (
    <span className="relative flex items-center">
      <span className="relative mx-1 grid size-7 shrink-0 place-items-center">
        <motion.span
          aria-hidden
          className={cn("absolute inset-0 rounded-full", tone)}
          initial={false}
          animate={{ opacity: closed ? 0 : 1 }}
          transition={closed ? splitOut : { ...splitIn, delay: 0.04 }}
        />
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={closed ? "close" : "action"}
            className="relative grid"
            initial={splitHidden}
            animate={splitShown}
            exit={{ ...splitHidden, transition: splitOut }}
            transition={splitIn}
          >
            {closed ? (
              <X className="size-4" strokeWidth={2.75} />
            ) : (
              <Icon className="size-4" strokeWidth={2.75} />
            )}
          </motion.span>
        </AnimatePresence>
      </span>
      <motion.span
        className={cn(
          "pr-3.5 pl-0.5 text-[13px] font-semibold whitespace-nowrap",
          // Closed, the label leaves the layout (the slot sizes to the circle)
          // but stays in place to be clipped as the slot narrows.
          closed && "absolute left-9"
        )}
        initial={false}
        animate={{ opacity: closed ? 0 : 1 }}
        transition={closed ? { duration: 0.25, ease: "easeIn" } : splitIn}
      >
        {label}
      </motion.span>
    </span>
  )
}
