"use client"

import {
  animate,
  AnimatePresence,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react"
import { parseAsInteger, useQueryState } from "nuqs"
import { useEffect, useRef, useState } from "react"

import {
  rubber,
  sliderFollow,
  sliderHidden,
  sliderShown,
  sliderSize,
  sliderStretchBack,
  sliderSwap,
} from "@/components/value-slider/value-slider-motion"
import { Input } from "@/components/ui/input"
import { Slider } from "@/components/ui/slider"
import { cn } from "@/lib/utils"

const { width: W, inset, labelPad, valuePad, valueGap } = sliderSize
const clamp = (v: number) => Math.min(100, Math.max(0, Math.round(v)))

// A slider whose value label hops behind the handle instead of colliding with it.
// shadcn's Slider (Radix) is the interactive layer, invisible, on top: dragging,
// keyboard and the slider role. Underneath, the fill, handle, label and value are
// drawn from a spring on the value, so keyboard steps and typed values glide.
export function ValueSlider({ label = "Opacity" }: { label?: string }) {
  const [value, setValue] = useQueryState(
    "opacity",
    parseAsInteger.withDefault(60)
  )
  const reduced = useReducedMotion()
  const shown = useSpring(value, sliderFollow)
  useEffect(() => {
    if (reduced) shown.jump(value)
    else shown.set(value)
  }, [value, reduced, shown])

  // Where things sit, from the shown value. The handle's centre runs from `inset`
  // to W - `inset`; the fill ends `inset` past it.
  const handleX = useTransform(
    shown,
    (v) => inset + (v / 100) * (W - 2 * inset)
  )
  // Overdrag stretch at each end.
  const stretchL = useMotionValue(0)
  const stretchR = useMotionValue(0)
  const trackLeft = useTransform(() => -stretchL.get())
  const trackWidth = useTransform(() => W + stretchL.get() + stretchR.get())
  const handleAt = useTransform(
    () =>
      handleX.get() +
      stretchR.get() * (shown.get() / 100) -
      stretchL.get() * (1 - shown.get() / 100)
  )
  const fillWidth = useTransform(() => handleAt.get() + inset + stretchL.get())
  // At 0% the label steps aside for the handle; past that the handle slides over it.
  const labelX = useTransform(handleAt, (x) =>
    Math.max(0, 8 - Math.abs(x - inset))
  )

  // Value width (for the hop), label span (to dim the handle over it).
  const [valueWidth, setValueWidth] = useState(32)
  const [labelWidth, setLabelWidth] = useState(48)
  const [side, setSide] = useState<"right" | "left">("right")
  const [overLabel, setOverLabel] = useState(false)
  const [moving, setMoving] = useState(false)
  const [pressed, setPressed] = useState(false)
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState("")

  useMotionValueEvent(handleAt, "change", (x) => {
    const valueLeft = W - valuePad - valueWidth
    setSide(x + 2 + valueGap / 2 > valueLeft - 4 ? "left" : "right")
    setOverLabel(x > labelPad - 4 && x < labelPad + labelWidth + 4)
  })
  useMotionValueEvent(shown, "animationStart", () => setMoving(true))
  useMotionValueEvent(shown, "animationComplete", () => setMoving(false))
  const valueLeftOfHandle = useTransform(
    handleAt,
    (x) => x - 2 - valueGap - valueWidth
  )

  // Overdrag: while pressed, pulling past an end stretches the slider.
  const box = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!pressed) return
    const up = () => {
      setPressed(false)
      animate(stretchL, 0, sliderStretchBack)
      animate(stretchR, 0, sliderStretchBack)
    }
    window.addEventListener("pointerup", up)
    window.addEventListener("pointercancel", up)
    return () => {
      window.removeEventListener("pointerup", up)
      window.removeEventListener("pointercancel", up)
    }
  }, [pressed, stretchL, stretchR])

  const commit = () => {
    const parsed = parseInt(draft, 10)
    if (!Number.isNaN(parsed)) setValue(clamp(parsed))
    setEditing(false)
  }

  const pale = pressed || moving || overLabel

  return (
    <div
      ref={box}
      className="group relative h-9 w-72 font-sans"
      onPointerDown={() => setPressed(true)}
      onPointerMove={(event) => {
        if (!pressed || reduced || !box.current) return
        const rect = box.current.getBoundingClientRect()
        stretchR.set(
          event.clientX > rect.right ? rubber(event.clientX - rect.right) : 0
        )
        stretchL.set(
          event.clientX < rect.left ? rubber(rect.left - event.clientX) : 0
        )
      }}
    >
      {/* Track and fill. The ring shows when the slider has keyboard focus. */}
      <motion.div
        aria-hidden
        className="absolute inset-y-0 overflow-hidden rounded-lg bg-slider-track ring-slider-focus group-has-[[role=slider]:focus-visible]:ring-2"
        style={{ left: trackLeft, width: trackWidth }}
      >
        <motion.div
          className="absolute inset-y-0 left-0 rounded-lg bg-slider-fill"
          style={{ width: fillWidth }}
        />
      </motion.div>

      {/* Label: steps aside at 0%, otherwise the handle slides over it. */}
      <motion.span
        aria-hidden
        className="pointer-events-none absolute top-0 left-2.75 flex h-9 items-center text-[13px] font-medium text-slider-ink"
        style={{ x: labelX }}
        ref={(el) => {
          if (el) setLabelWidth(el.offsetWidth)
        }}
      >
        {label}
      </motion.span>

      {/* Handle: pale while pressed, gliding, or over the label. */}
      <motion.span
        aria-hidden
        className={cn(
          "pointer-events-none absolute top-2.25 h-4.5 w-1 -translate-x-1/2 rounded-xs transition-colors duration-150",
          pale ? "bg-slider-pale" : "bg-slider-handle"
        )}
        style={{ left: handleAt }}
      />

      {/* The invisible interactive layer. */}
      <Slider
        aria-label={label}
        value={[value]}
        max={100}
        step={1}
        onValueChange={([next]) => setValue(next)}
        className="absolute inset-0 z-10 h-full cursor-ew-resize opacity-0"
      />

      {/* Value: at the right end, or hopped to just left of the handle. Click to type. */}
      <AnimatePresence initial={false} mode="popLayout">
        {editing ? (
          <motion.div
            key="edit"
            className="absolute top-1.5 right-1.5 z-20"
            initial={sliderHidden}
            animate={sliderShown}
            exit={{ ...sliderHidden, transition: sliderSwap }}
            transition={sliderSwap}
          >
            <Input
              autoFocus
              inputMode="numeric"
              aria-label={`${label}, percent`}
              value={draft}
              onFocus={(event) => event.currentTarget.select()}
              onChange={(event) =>
                setDraft(event.target.value.replace(/[^\d]/g, ""))
              }
              onKeyDown={(event) => {
                // Enter hands focus back to the slider, so the arrows carry on from here.
                if (event.key === "Enter") {
                  commit()
                  box.current
                    ?.querySelector<HTMLElement>("[role=slider]")
                    ?.focus()
                }
                if (event.key === "Escape") setEditing(false)
              }}
              onBlur={commit}
              className="h-6 w-14 rounded-md border-0 bg-transparent px-1.5 text-right font-mono text-[13px] text-slider-value shadow-none selection:bg-slider-select selection:text-slider-ink focus-visible:ring-0 md:text-[13px] dark:bg-transparent"
            />
          </motion.div>
        ) : (
          <motion.button
            key={side}
            type="button"
            aria-label={`Edit ${label} value, ${value} percent`}
            onPointerDown={(event) => event.stopPropagation()}
            onClick={() => {
              setDraft(String(value))
              setEditing(true)
            }}
            ref={(el) => {
              if (el) setValueWidth(el.offsetWidth)
            }}
            className={cn(
              "absolute top-0 z-20 flex h-9 cursor-text items-center font-mono text-[13px] text-slider-value outline-none focus-visible:underline",
              side === "right" && "right-2.75"
            )}
            style={side === "left" ? { left: valueLeftOfHandle } : undefined}
            initial={sliderHidden}
            animate={sliderShown}
            exit={{ ...sliderHidden, transition: sliderSwap }}
            transition={sliderSwap}
          >
            {value}%
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  )
}
