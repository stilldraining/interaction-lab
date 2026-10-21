"use client"

import { motion } from "motion/react"

import {
  slotMotion,
  splitGoo,
  splitGooFade,
  splitPress,
  splitPressSpring,
  splitWidth,
  type SplitEmerge,
} from "@/components/action-split/action-split-motion"

export type GooSlot = { width?: number; empty: boolean; emerge?: SplitEmerge }

// The pill shapes, drawn behind the buttons through a "goo" filter: blur, then
// sharpen the alpha back up, so shapes that come within a few px of each other
// melt together through a neck and pinch apart again. The buttons on top carry
// the content, so text and icons stay crisp. Each blob runs the same width spring
// as its button, so the two layers stay locked together.
export function ActionSplitGoo({
  slots,
  pressed,
}: {
  slots: GooSlot[]
  pressed: number | null
}) {
  return (
    <div
      aria-hidden
      className="pointer-events-none col-start-1 row-start-1 justify-self-center [filter:drop-shadow(0_0_0.5px_rgb(0_0_0/0.16))_drop-shadow(0_2px_3px_rgb(0_0_0/0.05))_drop-shadow(0_6px_8px_rgb(0_0_0/0.07))]"
    >
      <svg className="absolute size-0">
        <defs>
          {/* Pills 6px apart stay apart; closer than about 3px, they join. */}
          <filter id="split-goo" x="-20%" y="-60%" width="140%" height="220%">
            <feGaussianBlur
              in="SourceGraphic"
              stdDeviation={splitGoo.blur}
              result="blur"
            />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values={`1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 ${splitGoo.slope} ${splitGoo.offset}`}
              result="goo"
            />
            <feComposite in="SourceGraphic" in2="goo" operator="atop" />
          </filter>
        </defs>
      </svg>
      <div className="flex items-center gap-1.5 [filter:url(#split-goo)]">
        {slots.map((slot, index) => (
          <motion.div
            key={index}
            className="h-9 shrink-0 rounded-full bg-split-pill"
            initial={false}
            animate={{
              width: slot.empty ? 0 : (slot.width ?? 0),
              ...slotMotion(slot.empty, slot.emerge),
              scale: pressed === index ? splitPress.scale : 1,
              opacity: slot.empty ? 0 : 1,
            }}
            transition={{
              default: splitWidth,
              scale: splitPressSpring,
              opacity: slot.empty ? splitGooFade.out : splitGooFade.in,
            }}
          />
        ))}
      </div>
    </div>
  )
}
