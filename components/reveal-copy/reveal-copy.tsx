"use client"

import { motion, MotionConfig, useReducedMotion } from "motion/react"
import { useEffect, useRef, useState } from "react"

import {
  RevealButton,
  type RevealState,
} from "@/components/reveal-copy/reveal-copy-button"
import { RevealChar } from "@/components/reveal-copy/reveal-copy-char"
import {
  copiedMs,
  revealMs,
  rollStagger,
  sweepTransition,
} from "@/components/reveal-copy/reveal-copy-motion"

const number = "4485199620577516"
// The middle eight digits are hidden.
const hidden = (index: number) => index >= 4 && index < 12

// A masked card number with one button: reveal, then copy, then it masks again by
// itself. The hidden digits roll in and out like a slot machine.
export function RevealCopy() {
  const [state, setState] = useState<RevealState>("masked")
  // Counts reveals, to restart the countdown ring and replay the sweep.
  const [round, setRound] = useState(0)
  const [announce, setAnnounce] = useState("")
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  const reduced = useReducedMotion()
  useEffect(() => () => clearTimeout(timer.current), [])

  const mask = () => {
    clearTimeout(timer.current)
    setState("masked")
  }

  const onClick = async () => {
    if (state === "masked") {
      setState("revealed")
      setRound((r) => r + 1)
      setAnnounce("")
      timer.current = setTimeout(mask, revealMs)
      return
    }
    if (state === "revealed") {
      clearTimeout(timer.current)
      try {
        await navigator.clipboard.writeText(number)
      } catch {
        // The copy can be refused (no permission); the flow still completes.
      }
      setState("copied")
      setAnnounce("Card number copied")
      timer.current = setTimeout(mask, copiedMs)
    }
  }

  const showing = state !== "masked"
  const groups = [0, 1, 2, 3].map((g) => number.slice(g * 4, g * 4 + 4))

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex h-10 w-57 items-center justify-between rounded-lg border border-reveal-line bg-reveal-field pr-1.5 pl-3">
        <span className="relative overflow-hidden">
          <span className="sr-only">
            {showing
              ? `Card number ${groups.join(" ")}`
              : `Card number ending ${number.slice(12)}`}
          </span>
          <span
            aria-hidden
            className="flex gap-[0.5ch] font-sans text-[13px] font-medium text-reveal-ink tabular-nums"
          >
            {groups.map((group, g) => (
              <span key={g} className="flex">
                {[...group].map((digit, i) => {
                  const index = g * 4 + i
                  const char = !showing && hidden(index) ? "×" : digit
                  // Hidden digits roll one after another, left to right.
                  const order = hidden(index) ? index - 4 : 0
                  return (
                    <RevealChar
                      key={index}
                      char={char}
                      delay={reduced ? 0 : order * rollStagger}
                    />
                  )
                })}
              </span>
            ))}
          </span>
          {/* The dim band that sweeps across once after revealing. */}
          {state === "revealed" && !reduced && (
            <motion.span
              key={round}
              aria-hidden
              className="pointer-events-none absolute inset-y-0 w-12 bg-linear-to-r from-transparent via-reveal-field/70 to-transparent"
              initial={{ left: "-3rem" }}
              animate={{ left: "100%" }}
              transition={sweepTransition}
            />
          )}
        </span>
        <RevealButton state={state} round={round} onClick={onClick} />
      </div>
      <span role="status" className="sr-only">
        {announce}
      </span>
    </MotionConfig>
  )
}
