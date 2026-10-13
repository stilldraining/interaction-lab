"use client"

import { ChevronLeft } from "lucide-react"
import { AnimatePresence, motion } from "motion/react"

import {
  groupBackWidth,
  groupFooterDelay,
  groupFooterSpring,
  groupSwapHidden,
  groupSwapShown,
  groupSwapTransition,
} from "@/components/create-group/create-group-motion"
import { Button } from "@/components/ui/button"

const swap = {
  initial: groupSwapHidden,
  animate: groupSwapShown,
  exit: groupSwapHidden,
  transition: groupSwapTransition,
}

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
        strokeOpacity="0.3"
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

// Next (with a count) on the people step; Back + Create group on the name step;
// a full-width Creating while the group is made. The main button is one element
// throughout, so its label and width morph rather than swap.
export function GroupFooter({
  step,
  count,
  onNext,
  onBack,
  onCreate,
}: {
  step: "people" | "name" | "creating"
  count: number
  onNext: () => void
  onBack: () => void
  onCreate: () => void
}) {
  const label =
    step === "people" ? "next" : step === "name" ? "create" : "creating"
  // Creating stays dark (it isn't disabled, just busy and inert).
  // Create group is ready even before a name is typed, as in the reference.
  const disabled = step === "people" ? count === 0 : false

  return (
    // Glides to its new place when the card body changes height.
    <motion.div
      layout="position"
      className="flex"
      initial={{ opacity: 0, filter: "blur(4px)" }}
      animate={{ opacity: 1, filter: "blur(0px)" }}
      transition={{
        layout: groupFooterSpring,
        default: { ...groupSwapTransition, delay: groupFooterDelay },
      }}
    >
      <AnimatePresence initial={false}>
        {step === "name" && (
          <motion.div
            key="back"
            className="shrink-0 overflow-hidden"
            initial={{ width: 0, opacity: 0, filter: "blur(4px)" }}
            animate={{
              width: groupBackWidth + 6,
              opacity: 1,
              filter: "blur(0px)",
            }}
            exit={{ width: 0, opacity: 0, filter: "blur(4px)" }}
            transition={groupFooterSpring}
          >
            <Button
              type="button"
              onClick={onBack}
              className="h-10 gap-1 rounded-full bg-group-fill pr-4 pl-3 text-[14px] font-semibold text-group-ink hover:bg-group-fill/70"
              style={{ width: groupBackWidth }}
            >
              <ChevronLeft className="size-4" strokeWidth={2.5} />
              Back
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
      <Button
        type="button"
        disabled={disabled}
        aria-busy={step === "creating"}
        onClick={
          step === "people" ? onNext : step === "name" ? onCreate : undefined
        }
        className="relative h-10 flex-1 overflow-hidden rounded-full bg-group-ink text-[14px] font-semibold text-white transition-colors duration-300 hover:bg-group-ink/90 disabled:bg-group-disabled disabled:opacity-100"
      >
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={label}
            className="flex items-center gap-1.5"
            {...swap}
          >
            {label === "next" && (
              <>
                Next
                <span className="relative grid size-[18px] place-items-center overflow-hidden rounded-full bg-white/15 text-[11px] tabular-nums">
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span key={count} {...swap}>
                      {count}
                    </motion.span>
                  </AnimatePresence>
                </span>
              </>
            )}
            {label === "create" && "Create group"}
            {label === "creating" && (
              <>
                <Spinner />
                Creating
              </>
            )}
          </motion.span>
        </AnimatePresence>
      </Button>
    </motion.div>
  )
}
