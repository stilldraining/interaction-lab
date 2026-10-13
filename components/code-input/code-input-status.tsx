"use client"

import { Check } from "lucide-react"
import { AnimatePresence, motion } from "motion/react"

import {
  codeSwapHidden,
  codeSwapShown,
  codeSwapTransition,
} from "@/components/code-input/code-input-motion"
import { cn } from "@/lib/utils"

// A faint ring with a darker quarter arc, turning.
function Spinner() {
  return (
    <svg
      viewBox="0 0 16 16"
      className="size-4 animate-spin [animation-duration:800ms]"
      aria-hidden
    >
      <circle
        cx="8"
        cy="8"
        r="6"
        fill="none"
        stroke="currentColor"
        strokeOpacity="0.25"
        strokeWidth="2"
      />
      <path
        d="M8 2a6 6 0 0 1 6 6"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  )
}

const swap = {
  initial: codeSwapHidden,
  animate: codeSwapShown,
  exit: codeSwapHidden,
  transition: codeSwapTransition,
}

// "Verifying" and "Verified" share a pill: the colours crossfade, the icon swaps, and
// only the end of the word changes ("Verif" + "ying" / "ied").
export function CodeInputStatus({ verified }: { verified: boolean }) {
  return (
    <div
      role="status"
      className={cn(
        "flex h-10 items-center gap-2 rounded-full bg-code-fill px-[18px] text-[15px] font-semibold text-code-ink transition-colors duration-300",
        verified && "bg-code-success text-white"
      )}
    >
      <span className="relative grid size-4 place-items-center">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={verified ? "check" : "spinner"}
            className="grid place-items-center"
            {...swap}
          >
            {verified ? (
              <Check className="size-4" strokeWidth={2.5} />
            ) : (
              <Spinner />
            )}
          </motion.span>
        </AnimatePresence>
      </span>
      <span className="flex">
        Verif
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span key={verified ? "ied" : "ying"} {...swap}>
            {verified ? "ied" : "ying"}
          </motion.span>
        </AnimatePresence>
      </span>
    </div>
  )
}
