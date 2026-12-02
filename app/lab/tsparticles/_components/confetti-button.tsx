"use client"

import { confetti } from "@tsparticles/confetti"
import { PartyPopper } from "lucide-react"
import { useRef, useState } from "react"

import { Button } from "@/components/ui/button"

// One call, a burst from wherever the button is. confetti() makes its own
// full-screen canvas on first use and reuses it; disableForReducedMotion
// skips the burst for people who ask for less motion.
export function ConfettiButton() {
  const ref = useRef<HTMLButtonElement>(null)
  const [count, setCount] = useState(0)

  const fire = () => {
    const box = ref.current?.getBoundingClientRect()
    const origin = box
      ? {
          x: (box.left + box.width / 2) / window.innerWidth,
          y: (box.top + box.height / 2) / window.innerHeight,
        }
      : { x: 0.5, y: 0.6 }
    confetti({
      particleCount: 90,
      spread: 70,
      startVelocity: 38,
      origin,
      colors: ["#8a5cff", "#2de3d0", "#ff5fc8", "#ffd670"],
      shapes: ["square", "circle"],
      disableForReducedMotion: true,
    })
    setCount((n) => n + 1)
  }

  return (
    <div className="flex items-center gap-3">
      <Button ref={ref} onClick={fire}>
        <PartyPopper /> Ship it
      </Button>
      <span
        className="font-mono text-xs text-muted-foreground"
        aria-live="polite"
      >
        bursts: {count}
      </span>
    </div>
  )
}
