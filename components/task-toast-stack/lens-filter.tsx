"use client"

import { useMotionValueEvent, type MotionValue } from "motion/react"
import { useEffect, useRef, useState } from "react"

// How far the text just outside the ring is pushed, at most, in px, and where the
// push sits relative to the wavefront (in units of the radius). In the clip the
// content just outside the band is pushed outward and sheared along it: the title's
// end curves up, the badge turns ~−8°. So the push is partly tangential.
const push = 5
// Mostly along the ring: letters shear and smear rather than bulge.
const shear = 2.2 // tangential share of the push
const profile = { start: 0.98, peak: 1.1, end: 1.45 }

// The displacement map, drawn once: a ring at radius 64 in a 256 px square, each
// pixel's red and green holding the radial direction (0.5 = no push).
function drawMap() {
  const n = 256
  const c = document.createElement("canvas")
  c.width = c.height = n
  const ctx = c.getContext("2d")!
  const img = ctx.createImageData(n, n)
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++) {
      const dx = x + 0.5 - n / 2
      const dy = y + 0.5 - n / 2
      const r = Math.hypot(dx, dy) || 1
      const rho = r / 64
      const rise = Math.min(1, Math.max(0, (rho - profile.start) / (profile.peak - profile.start)))
      const fall = Math.min(1, Math.max(0, (profile.end - rho) / (profile.end - profile.peak)))
      const f = rho < profile.peak ? rise * rise * (3 - 2 * rise) : fall * fall
      const i = (y * n + x) * 4
      // Sampling from nearer the centre moves the content outward.
      // Outward plus a share along the ring (rotated a quarter turn).
      const ux = dx / r - shear * (dy / r)
      const uy = dy / r + shear * (dx / r)
      const n2 = Math.hypot(ux, uy)
      img.data[i] = 128 - 127 * (ux / n2) * f
      img.data[i + 1] = 128 - 127 * (uy / n2) * f
      img.data[i + 2] = 0
      img.data[i + 3] = 255
    }
  ctx.putImageData(img, 0, 0)
  return c.toDataURL()
}

let mapUrl: string | null = null

type Props = {
  id: string
  size: { w: number; h: number }
  center: { x: number; y: number }
  radius: MotionValue<number>
}

// An SVG filter that bends the task's text outward just ahead of the ring, like
// seeing it through the rim of a bubble. The map is scaled to follow the radius
// each frame, so nothing is redrawn while it moves.
export function LensFilter({ id, size, center, radius }: Props) {
  const image = useRef<SVGFEImageElement>(null)
  // Only ever mounted in the browser, once the ring starts, so it can draw here.
  const [href] = useState(() => (mapUrl ??= drawMap()))

  const place = (r: number) => {
    const el = image.current
    if (!el) return
    const s = Math.max(0.5, r) * 2 // the map spans ±2 radii
    el.setAttribute("x", String(center.x - s))
    el.setAttribute("y", String(center.y - s))
    el.setAttribute("width", String(s * 2))
    el.setAttribute("height", String(s * 2))
  }
  useMotionValueEvent(radius, "change", place)
  useEffect(() => place(radius.get()))

  return (
    <svg aria-hidden className="pointer-events-none absolute size-0">
      <filter
        id={id}
        filterUnits="userSpaceOnUse"
        primitiveUnits="userSpaceOnUse"
        x={-20}
        y={-20}
        width={size.w + 40}
        height={size.h + 40}
        colorInterpolationFilters="sRGB"
      >
        <feFlood floodColor="rgb(128,128,0)" result="neutral" />
        {href && <feImage ref={image} href={href} preserveAspectRatio="none" result="ring" />}
        <feMerge result="map">
          <feMergeNode in="neutral" />
          {href && <feMergeNode in="ring" />}
        </feMerge>
        <feDisplacementMap in="SourceGraphic" in2="map" scale={push * 2} xChannelSelector="R" yChannelSelector="G" />
      </filter>
    </svg>
  )
}
