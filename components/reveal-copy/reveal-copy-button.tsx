"use client"

import { Check, Copy, Eye } from "lucide-react"
import { AnimatePresence, motion } from "motion/react"

import {
  iconHidden,
  iconShown,
  iconSwap,
  revealMs,
} from "@/components/reveal-copy/reveal-copy-motion"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export type RevealState = "masked" | "revealed" | "copied"

const look: Record<RevealState, { tone: string; label: string }> = {
  masked: {
    tone: "bg-reveal-eye text-reveal-eye-ink hover:bg-reveal-eye",
    label: "Show card number",
  },
  revealed: {
    tone: "bg-reveal-copy text-reveal-copy-ink hover:bg-reveal-copy",
    label: "Copy card number",
  },
  copied: {
    tone: "bg-reveal-done text-white hover:bg-reveal-done",
    label: "Copied",
  },
}

// The one button: eye to reveal, copy (with a countdown ring) once revealed, and a
// check once copied. `round` restarts the ring each time the number is revealed.
export function RevealButton({
  state,
  round,
  onClick,
}: {
  state: RevealState
  round: number
  onClick: () => void
}) {
  return (
    <Button
      size="icon"
      aria-label={look[state].label}
      onClick={onClick}
      className={cn(
        "relative size-7 shrink-0 rounded-lg transition-colors duration-200",
        look[state].tone
      )}
    >
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={state}
          className="grid"
          initial={iconHidden}
          animate={iconShown}
          exit={{ ...iconHidden, transition: iconSwap }}
          transition={iconSwap}
        >
          {state === "masked" ? (
            <Eye className="size-3.75" strokeWidth={2.5} />
          ) : state === "revealed" ? (
            <Copy className="size-3.75 fill-current" strokeWidth={2.25} />
          ) : (
            <Check className="size-3.75" strokeWidth={3} />
          )}
        </motion.span>
      </AnimatePresence>

      {/* Countdown: the outline drains while the number is showing. */}
      {state === "revealed" && (
        <svg
          aria-hidden
          className="pointer-events-none absolute inset-0 size-7"
          viewBox="0 0 28 28"
        >
          <motion.rect
            key={round}
            x="1"
            y="1"
            width="26"
            height="26"
            rx="7"
            fill="none"
            className="stroke-reveal-copy-ink"
            strokeWidth="2"
            initial={{ pathLength: 1 }}
            animate={{ pathLength: 0 }}
            transition={{ duration: revealMs / 1000, ease: "linear" }}
          />
        </svg>
      )}
    </Button>
  )
}
