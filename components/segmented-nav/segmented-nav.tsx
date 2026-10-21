"use client"

import { motion, MotionConfig } from "motion/react"
import { parseAsInteger, useQueryState } from "nuqs"
import { useRef, useState } from "react"
import { toast } from "sonner"

import { SegmentedNavItem } from "@/components/segmented-nav/segmented-nav-item"
import {
  segOffset,
  segSpring,
  segStick,
  segTrackHeight,
} from "@/components/segmented-nav/segmented-nav-motion"

const links = Array.from({ length: 10 }, (_, i) => `Link ${i + 1}`)

// A dark track of small ticks, one per link. The tick under the pointer (or with
// keyboard focus) grows into a white labelled pill and its neighbours swell,
// so ten destinations fit in a small space.
export function SegmentedNav() {
  const [selected, setSelected] = useQueryState("link", parseAsInteger)
  const [hovered, setHovered] = useState<number | null>(null)
  const items = useRef<(HTMLButtonElement | null)[]>([])
  const [labelWidths, setLabelWidths] = useState<number[]>([])

  // The item under the pointer: the one whose box is nearest its x. Boxes, not
  // centres, so the growing pill can't flip it. The current pill also keeps the
  // hover until the pointer is clearly past it (the track re-centres as it grows,
  // which can slide a neighbour under a pointer resting near the pill's edge).
  const pick = (x: number) => {
    const current = hovered === null ? null : items.current[hovered]
    if (current) {
      const box = current.getBoundingClientRect()
      if (x >= box.left - segStick && x <= box.right + segStick) return hovered
    }
    let best: number | null = null
    let bestDistance = Infinity
    items.current.forEach((el, index) => {
      if (!el) return
      const box = el.getBoundingClientRect()
      const distance =
        x < box.left ? box.left - x : x > box.right ? x - box.right : 0
      if (distance < bestDistance) {
        bestDistance = distance
        best = index
      }
    })
    return best
  }

  return (
    <MotionConfig reducedMotion="user">
      <motion.nav
        aria-label="Sections"
        className="flex items-center gap-5.25 rounded-full border border-seg-edge bg-seg-track px-6"
        initial={false}
        animate={{
          height: hovered === null ? segTrackHeight.rest : segTrackHeight.hover,
          // Keeps the hovered item where it sits at rest (see segOffset).
          x: segOffset(hovered, labelWidths, links.length),
        }}
        transition={segSpring}
        onPointerMove={(event) => setHovered(pick(event.clientX))}
        onPointerLeave={() => setHovered(null)}
      >
        {links.map((label, index) => (
          <SegmentedNavItem
            key={label}
            label={label}
            distance={hovered === null ? null : Math.abs(index - hovered)}
            selected={selected === index + 1}
            itemRef={(el) => {
              items.current[index] = el
            }}
            onLabelWidth={(width) =>
              setLabelWidths((all) => {
                if (all[index] === width) return all
                const next = [...all]
                next[index] = width
                return next
              })
            }
            onFocus={() => setHovered(index)}
            onBlur={() => setHovered(null)}
            onClick={() => {
              setSelected(index + 1)
              toast(label)
            }}
          />
        ))}
      </motion.nav>
    </MotionConfig>
  )
}
