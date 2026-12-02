"use client"

import { useMemo, useState } from "react"

import DetentDial from "@/components/lab-vendor/kokonutui/detent-dial"
import NowPlaying from "@/components/lab-vendor/kokonutui/liquid-glass-card"
import SplitFlapText from "@/components/lab-vendor/kokonutui/split-flap-text"
import WheelPicker from "@/components/lab-vendor/kokonutui/wheel-picker"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { useSound } from "@/components/lab-vendor/soundcn/use-sound"
import { clickSoftSound } from "@/components/lab-vendor/soundcn/click-soft"
import { switchOnSound } from "@/components/lab-vendor/soundcn/switch-on"

// Kokonut UI (MIT): four parts composed into one small "departures" board.
// The detent dial picks a city, the wheel picker a time, and the split-flap
// board shows both in Departure Mono. soundcn ticks on every detent, and
// confirms when the wheel comes to rest (opt-in). Beside it, the liquid
// glass Now Playing card.
const CITIES = ["LONDON", "PARIS", "TOKYO", "LAGOS", "LIMA", "OSLO", "DUBAI", "SEOUL", "QUITO"]

const pad = (n: number) => String(n).padStart(2, "0")
const COLUMNS = [
  { id: "h", label: "Hours", loop: true, className: "w-16", options: Array.from({ length: 24 }, (_, i) => ({ value: pad(i), label: pad(i) })) },
  { id: "m", label: "Minutes", loop: true, className: "w-16", options: Array.from({ length: 12 }, (_, i) => ({ value: pad(i * 5), label: pad(i * 5) })) },
]

const TRACKS = [
  { title: "Signal Garden", artist: "Lab Ensemble", duration: 214 },
  { title: "Edge of London", artist: "Nine Regions", duration: 187 },
  { title: "Splat Island", artist: "Gaussian Choir", duration: 241 },
]

export function DeparturesBoard() {
  const [sound, setSound] = useState(false)
  const [city, setCity] = useState(0)
  const [time, setTime] = useState<Record<string, string>>({ h: "14", m: "35" })
  const [tick] = useSound(clickSoftSound, { volume: 0.6, soundEnabled: sound })
  const [confirm] = useSound(switchOnSound, { volume: 0.35, soundEnabled: sound, interrupt: true })

  const line = useMemo(() => `${CITIES[city].padEnd(6, " ")} ${time.h}:${time.m}`, [city, time])

  return (
    <div className="flex w-full max-w-180 flex-col items-center gap-10">
      <div className="flex items-center gap-3 self-end">
        <Label htmlFor="kokonut-sound" className="text-xs">Sound</Label>
        <Switch id="kokonut-sound" checked={sound} onCheckedChange={setSound} />
      </div>

      <div className="w-full overflow-x-auto rounded-2xl border border-border bg-[#0b0614] p-6 font-[family-name:var(--font-departure)]">
        <div className="mb-3 text-[11px] text-[#85858f]">DEPARTURES · PLATFORM 7</div>
        <SplitFlapText text={line} length={12} className="text-[22px]" />
      </div>

      <div className="grid w-full items-center gap-10 sm:grid-cols-2">
        <div className="flex flex-col items-center gap-3">
          <DetentDial
            label="City"
            min={0}
            max={CITIES.length - 1}
            step={1}
            value={city}
            onValueChange={(v) => {
              setCity(v)
              tick({ playbackRate: 0.9 + v * 0.04 })
            }}
            formatValue={(v) => CITIES[v] ?? ""}
            size={200}
          />
          <span className="font-mono text-xs text-muted-foreground">drag the knob; double-click to reset</span>
        </div>
        <div className="flex flex-col items-center gap-3">
          <WheelPicker
            label="Departure time"
            columns={COLUMNS}
            value={time}
            onValueChange={(v) => {
              setTime(v)
              confirm()
            }}
          />
          <span className="font-mono text-xs text-muted-foreground">flick a wheel; it settles on a slot</span>
        </div>
      </div>

      <section className="flex flex-col items-center gap-3">
        <h2 className="font-mono text-xs text-muted-foreground">Now Playing · glass card (refraction is Chromium only)</h2>
        <NowPlaying tracks={TRACKS} autoPlay={false} accent="#8a5cff" glassEffect />
      </section>
    </div>
  )
}
