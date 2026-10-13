"use client"

import { Lock } from "lucide-react"
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useReducedMotion,
} from "motion/react"
import { useEffect, useRef, useState } from "react"

import {
  codeContentGone,
  codeContentHidden,
  codeContentIn,
  codeContentOut,
  codeContentShown,
  codeDropEveryMs,
  codeDropMs,
  codeErrorHoldMs,
  codeGapMs,
  codeGapWidth,
  codePress,
  codeShellShrink,
  codeShellSpring,
  codeVerifyMs,
} from "@/components/code-input/code-input-motion"
import { CodeInputSlots } from "@/components/code-input/code-input-slots"
import { CodeInputStatus } from "@/components/code-input/code-input-status"
import { Button } from "@/components/ui/button"

type Phase = "idle" | "entering" | "verifying" | "error" | "verified"
type View = "button" | "slots" | "status"

// Demo only: this code verifies, anything else errors (as in the reference video).
const CORRECT_CODE = "123456"
const SHELL_PADDING = 5

const viewFor = (phase: Phase): View =>
  phase === "idle"
    ? "button"
    : phase === "entering" || phase === "error"
      ? "slots"
      : "status"

export function CodeInput() {
  const [phase, setPhase] = useState<Phase>("idle")
  // Timers outlive the render that started them, so they read the phase from here.
  const phaseRef = useRef<Phase>("idle")
  const [shown, setShown] = useState<View | "gap">("button")
  const shownRef = useRef<View | "gap">("button")
  const [code, setCode] = useState("")
  const [width, setWidth] = useState<number>()
  const inputRef = useRef<HTMLInputElement>(null)
  const timers = useRef<ReturnType<typeof setTimeout>[]>([])
  const reduced = useReducedMotion()

  const later = (ms: number, run: () => void) => {
    timers.current.push(setTimeout(run, ms))
  }
  // Pauses that only exist for the animation collapse under Reduce Motion. The
  // verification wait and the error hold are part of the flow, so they always run.
  const pause = (ms: number) => (reduced ? 0 : ms)
  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  // Back to typing after an error: focus once the input is enabled again.
  useEffect(() => {
    if (phase === "entering") inputRef.current?.focus()
  }, [phase])

  const show = (view: View | "gap") => {
    shownRef.current = view
    setShown(view)
  }

  // The shell follows the width of the content it's showing now. Outgoing content
  // keeps its size while it blurs away, so it's left out of the measurement.
  const measure = (view: View | "gap") => (el: HTMLElement | null) => {
    if (!el) return
    const observer = new ResizeObserver(() => {
      if (shownRef.current === view)
        setWidth(el.offsetWidth + SHELL_PADDING * 2)
    })
    observer.observe(el)
    return () => observer.disconnect()
  }

  // Changing view squeezes the shell to an empty capsule first, then opens it
  // to the new content, as in the reference.
  const go = (next: Phase) => {
    if (viewFor(next) !== viewFor(phaseRef.current)) {
      show("gap")
      later(pause(codeGapMs), () => show(viewFor(next)))
    }
    phaseRef.current = next
    setPhase(next)
  }

  const submit = (value: string) => {
    go("verifying")
    later(codeVerifyMs, () => {
      if (value === CORRECT_CODE) return go("verified")
      go("error")
      // Hold the red code, then drop the digits right to left and start again.
      const held = pause(codeGapMs) + codeErrorHoldMs
      for (let i = 1; i <= value.length; i++) {
        later(held + i * pause(codeDropEveryMs), () =>
          setCode(value.slice(0, value.length - i))
        )
      }
      later(
        held + value.length * pause(codeDropEveryMs) + pause(codeDropMs),
        () => go("entering")
      )
    })
  }

  const reset = () => {
    setCode("")
    go("idle")
  }

  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        className="relative flex h-[50px] items-center justify-center overflow-hidden bg-code-shell px-[5px] shadow-code-shell"
        // Radius through style so Motion keeps the ends round as the shell resizes.
        style={{ borderRadius: 9999 }}
        initial={false}
        animate={{ width: width ?? "auto" }}
        transition={
          reduced
            ? { duration: 0 }
            : shown === "gap"
              ? codeShellShrink
              : codeShellSpring
        }
      >
        {/* Outgoing and incoming content share one grid cell, both centred, so the
            outgoing content blurs away in place while the shell resizes around it. */}
        <div className="grid shrink-0">
          <AnimatePresence initial={false}>
            {shown === "gap" ? (
              <span
                key="gap"
                ref={measure("gap")}
                className="col-start-1 row-start-1 block h-10 justify-self-center"
                style={{ width: codeGapWidth }}
              />
            ) : (
              <motion.div
                key={shown}
                ref={measure(shown)}
                className="col-start-1 row-start-1 justify-self-center"
                initial={codeContentHidden}
                animate={codeContentShown}
                exit={{ ...codeContentGone, transition: codeContentOut }}
                transition={codeContentIn}
              >
                {shown === "button" && (
                  <Button
                    asChild
                    className="h-10 gap-2 rounded-full bg-code-fill px-[18px] text-[15px] font-semibold text-code-ink transition-none hover:bg-code-fill active:not-aria-[haspopup]:translate-y-0"
                  >
                    <motion.button
                      type="button"
                      whileTap={codePress}
                      onClick={() => go("entering")}
                    >
                      <Lock className="size-4" strokeWidth={2.25} />
                      Enter code
                    </motion.button>
                  </Button>
                )}
                {shown === "slots" && (
                  <CodeInputSlots
                    value={code}
                    onChange={setCode}
                    onComplete={submit}
                    error={phase === "error"}
                    inputRef={inputRef}
                  />
                )}
                {shown === "status" && (
                  // One element for both states, so Verifying morphs into Verified
                  // instead of being replaced. It's only clickable once verified.
                  <Button
                    asChild
                    variant="ghost"
                    className="h-auto rounded-full p-0 hover:bg-transparent disabled:opacity-100"
                  >
                    <button
                      type="button"
                      onClick={reset}
                      disabled={phase !== "verified"}
                      aria-label={
                        phase === "verified"
                          ? "Verified. Start again"
                          : undefined
                      }
                    >
                      <CodeInputStatus verified={phase === "verified"} />
                    </button>
                  </Button>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </MotionConfig>
  )
}
