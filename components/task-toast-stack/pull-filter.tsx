"use client"

import { useMotionValueEvent, type MotionValue } from "motion/react"
import { useRef, useState } from "react"

// The map: for each pixel of the card, a vector pointing away from the Done pill.
// Sampling from further out moves the content toward the pill. Strength falls off a
// little with distance (the clip: ~15 video px near the pill, ~10 at the far left),
// which also bends the text lines.
function drawMap(w: number, h: number, cx: number, cy: number) {
  const c = document.createElement("canvas")
  c.width = w
  c.height = h
  const ctx = c.getContext("2d")!
  const img = ctx.createImageData(w, h)
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const dx = x + 0.5 - cx
      const dy = y + 0.5 - cy
      const d = Math.hypot(dx, dy) || 1
      // Near the pill the pull eases to nothing, so the pill itself doesn't smear.
      const near = Math.min(1, d / 40)
      const m = near * (0.62 + 0.38 * Math.exp(-d / 220))
      const i = (y * w + x) * 4
      img.data[i] = 128 + 127 * (dx / d) * m
      img.data[i + 1] = 128 + 127 * (dy / d) * m
      img.data[i + 3] = 255
    }
  ctx.putImageData(img, 0, 0)
  return c.toDataURL()
}

type Props = { id: string; size: { w: number; h: number }; center: { x: number; y: number }; strength: MotionValue<number> }

// An SVG filter that pulls the card's content toward the Done pill while it's
// squeezed, like a gravity well. `strength` is the largest shift, in px.
export function PullFilter({ id, size, center, strength }: Props) {
  const map = useRef<SVGFEDisplacementMapElement>(null)
  // Drawn once per card, in the browser, when the squeeze starts.
  const [href] = useState(() => drawMap(Math.round(size.w), Math.round(size.h), center.x, center.y))
  // Negative: sampling from nearer the pill would push content away from it.
  useMotionValueEvent(strength, "change", (s) => map.current?.setAttribute("scale", String(-s * 2)))

  return (
    <svg aria-hidden className="pointer-events-none absolute size-0">
      <filter id={id} filterUnits="userSpaceOnUse" primitiveUnits="userSpaceOnUse" x={0} y={0} width={size.w} height={size.h} colorInterpolationFilters="sRGB">
        <feImage href={href} x={0} y={0} width={size.w} height={size.h} preserveAspectRatio="none" result="map" />
        <feDisplacementMap ref={map} in="SourceGraphic" in2="map" scale={0} xChannelSelector="R" yChannelSelector="G" />
      </filter>
    </svg>
  )
}
