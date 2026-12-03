"use client"

import { parseAsStringLiteral, useQueryState } from "nuqs"
import { useEffect, useState } from "react"

import { Fader } from "@/components/lab-vendor/litt/components/litt/fader"
import { Knob } from "@/components/lab-vendor/litt/components/litt/knob"
import { SevenSegment } from "@/components/lab-vendor/litt/components/litt/seven-segment"
import { SpringEditor } from "@/components/lab-vendor/litt/components/litt/spring-editor"
import { StepSequencer } from "@/components/lab-vendor/litt/components/litt/step-sequencer"
import { VuMeter } from "@/components/lab-vendor/litt/components/litt/vu-meter"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

const materials = ["flat", "device", "rack", "heat", "plain"] as const

// litt.md's instrument controls, wired loosely together: the knob sets a
// tempo shown on the seven-segment display, and the VU meter follows a
// made-up signal scaled by the fader. Its skins come from data-material.
export function LittRack() {
  const [material, setMaterial] = useQueryState("material", parseAsStringLiteral(materials).withDefault("device"))
  const [tempo, setTempo] = useState(120)
  const [level, setLevel] = useState(75)
  const [levels, setLevels] = useState([0.4, 0.5])

  useEffect(() => {
    let t = 0
    const id = setInterval(() => {
      t += 0.12
      const g = level / 100
      setLevels([
        Math.min(1, g * (0.55 + 0.3 * Math.sin(t) + 0.15 * Math.sin(t * 3.7))),
        Math.min(1, g * (0.5 + 0.3 * Math.sin(t + 0.8) + 0.15 * Math.sin(t * 2.9))),
      ])
    }, 80)
    return () => clearInterval(id)
  }, [level])

  return (
    <div data-material={material} className="flex w-full max-w-240 flex-col items-center gap-8">
      <ToggleGroup type="single" size="sm" value={material} onValueChange={(v) => v && setMaterial(v as (typeof materials)[number])}>
        {materials.map((m) => (
          <ToggleGroupItem key={m} value={m} className="font-mono text-xs">
            {m}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
      <div className="flex flex-wrap items-end justify-center gap-10">
        <Knob label="Tempo" min={60} max={180} detents={121} value={tempo} onValueChange={setTempo} format={(v) => `${Math.round(v)}`} />
        <SevenSegment value={Math.round(tempo)} digits={3} label="BPM" />
        <Fader label="Level" value={level} onValueChange={setLevel} />
        <VuMeter levels={levels} />
      </div>
      <StepSequencer title="Pattern" bpm={Math.round(tempo)} className="w-full" />
      <SpringEditor label="Spring" className="w-full max-w-120" preview />
    </div>
  )
}
