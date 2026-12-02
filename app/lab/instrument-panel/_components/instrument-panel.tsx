"use client"

import { useSetAtom } from "jotai"
import dynamic from "next/dynamic"
import { useEffect, useRef, useState } from "react"

import { BevelFeedback } from "@/components/lab-vendor/bevel/feedback"
import { Key } from "@/components/lab-vendor/bevel/key"
import { NumberWheel } from "@/components/lab-vendor/bevel/number-wheel"
import { Contour } from "@/components/lab-vendor/crucible/contour"
import { Sonar } from "@/components/lab-vendor/crucible/sonar"
import { Stipple } from "@/components/lab-vendor/crucible/stipple"
import { configAtom } from "@/components/lab-vendor/cult-ui/shader-lens-blur"
import AnimatedStepper from "@/components/lab-vendor/smoothui/animated-stepper"
import { playSound, type SoundzaAsset } from "@/components/lab-vendor/soundza/soundza"
import { confirmUiChime } from "@/components/lab-vendor/soundza/sounds/confirm-ui-chime"
import { tick1 } from "@/components/lab-vendor/soundza/sounds/tick-1"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"

import { DotText } from "./dot-text"
import { TactileOdometer } from "./odometer"

// Cult UI's lens blur reads the theme while rendering, which differs between
// server and client, so it renders in the browser only.
const ShaderLensBlur = dynamic(() => import("@/components/lab-vendor/cult-ui/shader-lens-blur").then((m) => m.ShaderLensBlur), { ssr: false })

// Batch 1 of the shadcn registry candidates, composed into one instrument
// panel. Crucible (contour, sonar, stipple), Doto UI (dot font), Tactile UI
// (odometer), Cult UI (shader lens blur), Bevel (keys, number wheel, synthesised
// feedback), Soundza (tick and chime with hit-point timing) and SmoothUI's
// stepper. Sound is off until the switch is on.

const STEPS = [
  { label: "Resolve", description: "Registry items" },
  { label: "Install", description: "Files and packages" },
  { label: "Build", description: "Turbopack" },
  { label: "Live", description: "Nine regions" },
]

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms))

export function InstrumentPanel() {
  const [sound, setSound] = useState(false)
  const [step, setStep] = useState(0)
  const [running, setRunning] = useState(false)
  const [spend, setSpend] = useState(4812.4)
  const [bump, setBump] = useState(0)
  const cancel = useRef(false)
  const setLens = useSetAtom(configAtom)

  // Cult UI's lens blur reads its look from a jotai atom.
  useEffect(() => {
    setLens((c) => ({ ...c, height: "100%", color1: "#8a5cff", color2: "#2de3d0", color3: "#a493ff", color4: "#5a1f3d" }))
  }, [setLens])

  // Play so the sound's hit lands `delay` ms from now: start it early by its
  // syncMs (Soundza's hit-point metadata), then make the visual change on time.
  const hitAt = async (asset: SoundzaAsset, change: () => void, volume = 0.6) => {
    const sync = asset.syncMs ?? 0
    if (sound) playSound(asset, { volume })
    await sleep(sync)
    change()
  }

  const deploy = async () => {
    cancel.current = false
    setRunning(true)
    setStep(0)
    for (let i = 1; i < STEPS.length; i++) {
      await sleep(600 + Math.random() * 900)
      if (cancel.current) break
      await hitAt(tick1, () => setStep(i))
    }
    if (!cancel.current) {
      // A beat after the last step lands, so the chime reads as "done".
      await sleep(420)
      await hitAt(confirmUiChime, () => {
        setSpend((s) => Math.round((s + 18 + Math.random() * 60) * 100) / 100)
        setBump(1200 + Math.floor(Math.random() * 4000))
      }, 0.5)
    }
    setRunning(false)
  }

  return (
    <BevelFeedback sound={sound} volume={0.5}>
      <div className="flex w-full max-w-180 flex-col gap-6">
        <div className="flex items-center justify-between gap-4">
          <DotText text="EDGE · LONDON" className="h-6 w-auto text-[#a493ff]" />
          <div className="flex items-center gap-2">
            <Label htmlFor="panel-sound" className="text-xs">Sound</Label>
            <Switch id="panel-sound" checked={sound} onCheckedChange={setSound} />
          </div>
        </div>

        <section className="relative isolate h-56 overflow-hidden rounded-2xl border border-border bg-[#0b0614]">
          <Contour className="absolute inset-0" colors={["#3d2f99", "#a493ff"]} lineGap={22} speed={0.8} />
          <div className="absolute inset-x-6 bottom-6 flex flex-col gap-2">
            <span className="font-mono text-[11px] text-white/60">REQUESTS SERVED · ALL REGIONS</span>
            <TactileOdometer start={1_204_330} rate={3} bump={bump} />
          </div>
        </section>

        <div className="grid grid-cols-3 gap-4">
          <div className="relative isolate aspect-square overflow-hidden rounded-2xl border border-border">
            <Sonar className="size-full" colors={["#2de3d0", "#04140c"]} hud rings={4} contacts={9} />
          </div>
          <div className="relative isolate aspect-square overflow-hidden rounded-2xl border border-border">
            <Stipple colors={["#0b0614", "#a493ff"]} pixelSize={4} levels={4} />
            <span className="absolute bottom-3 left-3 font-mono text-[11px] text-white/70">STIPPLE · MOVE OVER</span>
          </div>
          <div className="aspect-square overflow-hidden rounded-2xl border border-border">
            <ShaderLensBlur />
          </div>
        </div>

        <section className="flex flex-col gap-5 rounded-2xl border border-border p-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-col gap-1">
              <span className="font-mono text-[11px] text-muted-foreground">NOVEMBER SPEND</span>
              <NumberWheel value={spend} currency="GBP" locale="en-GB" tone="black" className="text-3xl" />
            </div>
            <div className="flex gap-2">
              <Key variant="secondary" onClick={() => setBump(500 + Math.floor(Math.random() * 3000))}>
                Burst
              </Key>
              <Key variant="danger" disabled={!running} onClick={() => (cancel.current = true)}>
                Abort
              </Key>
              <Key variant="primary" pending={running} disabled={running} onClick={deploy}>
                Deploy
              </Key>
            </div>
          </div>
          <AnimatedStepper steps={STEPS} currentStep={step} />
        </section>
      </div>
    </BevelFeedback>
  )
}
