"use client"

import { useState } from "react"

import { WheelCarousel, type WheelCarouselItem } from "./wheel-carousel"

// Skecher's WheelCarousel filled with cards for the libraries in our catalogue,
// to judge its drag, inertia, depth blur and motion blur.
const cards = [
  { name: "Motion", layer: "motion", tone: "from-violet-500 to-fuchsia-500" },
  { name: "Paper shaders", layer: "material", tone: "from-emerald-400 to-cyan-500" },
  { name: "Spark", layer: "3D", tone: "from-amber-400 to-orange-600" },
  { name: "Skecher UI", layer: "motion", tone: "from-sky-400 to-indigo-600" },
  { name: "UI SDK", layer: "behaviour", tone: "from-zinc-500 to-zinc-800" },
  { name: "Radix", layer: "behaviour", tone: "from-rose-400 to-pink-600" },
  { name: "three.js", layer: "3D", tone: "from-lime-400 to-green-600" },
  { name: "nuqs", layer: "behaviour", tone: "from-blue-400 to-cyan-600" },
]

const items: WheelCarouselItem[] = cards.map((c) => ({
  id: c.name,
  label: c.name,
  content: (
    <div className={`flex size-full flex-col justify-between rounded-2xl bg-linear-to-br p-5 text-white ${c.tone}`}>
      <span className="font-mono text-xs opacity-80">{c.layer}</span>
      <span className="text-2xl font-semibold">{c.name}</span>
    </div>
  ),
}))

export function WheelDemo() {
  const [active, setActive] = useState(0)
  return (
    <div className="flex w-full flex-col items-center gap-2">
      <WheelCarousel
        aria-label="Libraries"
        items={items}
        cardWidth={220}
        cardHeight={300}
        radius={460}
        onActiveIndexChange={setActive}
      />
      <p className="text-xs text-muted-foreground" aria-live="polite">
        Front: {cards[active]?.name} · drag, flick or use the arrow keys
      </p>
    </div>
  )
}
