"use client"

import { useEffect, useRef, useState } from "react"

import AnimatedStepper from "@/components/lab-vendor/smoothui/animated-stepper"
import CardSwipeDeck, { type CardSwipeDeckHandle, type SwipeDirection } from "@/components/lab-vendor/smoothui/card-swipe-deck"
import HolographicFoil, { type HolographicFoilPattern } from "@/components/lab-vendor/smoothui/holographic-foil"
import ShaderRevealTransition, { type ShaderRevealVariant } from "@/components/lab-vendor/smoothui/shader-reveal-transition"
import TimeMachineStack from "@/components/lab-vendor/smoothui/time-machine-stack"
import { Button } from "@/components/ui/button"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

// SmoothUI (educlopez, MIT): five parts on one page, each filled with lab
// content. Swipe deck: verdicts on catalogue candidates. Time Machine:
// past builds as a depth stack. Stepper: a deploy driven by async steps.
// Foil: a trading card for a library. Shader reveal: our lab routes.

const CANDIDATES = [
  { id: "pixi", name: "PixiJS", blurb: "2D fields too big for canvas 2D", layer: "field" },
  { id: "spline", name: "Spline", blurb: "3D scenes from an editor; runtime on npm", layer: "3D" },
  { id: "lottie", name: "Lottie", blurb: "Vector animation; dotLottie state machines", layer: "motion" },
  { id: "glass", name: "Liquid glass libs", blurb: "Apple-style refraction, Chromium only", layer: "material" },
  { id: "kokonut", name: "Kokonut UI", blurb: "126 parts: dials, wheels, split-flap", layer: "behaviour" },
]

const BUILDS = [
  { id: "b6", sha: "754803e", title: "Feedback sounds in the lookup", when: "now" },
  { id: "b5", sha: "10c254a", title: "affectUI, soundcn, Departure Mono", when: "1 h ago" },
  { id: "b4", sha: "10460cf", title: "Rive and lygia", when: "3 h ago" },
  { id: "b3", sha: "f9c4757", title: "cobe, troika and visx", when: "5 h ago" },
  { id: "b2", sha: "2ba7e74", title: "three.quarks and tsParticles", when: "7 h ago" },
  { id: "b1", sha: "814d275", title: "NumberFlow and flubber", when: "9 h ago" },
]

const STEPS = [
  { label: "Resolve", description: "Read the registry items" },
  { label: "Install", description: "Write files, pin packages" },
  { label: "Build", description: "Turbopack compiles the route" },
  { label: "Live", description: "Route answers on :3011" },
]

const ROUTES = [
  { key: "lygia", title: "Signal field", lib: "lygia", tint: "from-[#2f1f8f] to-[#0b0614]" },
  { key: "globe", title: "Edge globe", lib: "cobe", tint: "from-[#0f3d3a] to-[#0b0614]" },
  { key: "rive", title: "Data-bound dashboard", lib: "Rive", tint: "from-[#5a1f3d] to-[#0b0614]" },
  { key: "hud", title: "Pixel HUD", lib: "Departure Mono", tint: "from-[#3d3a0f] to-[#0b0614]" },
]
const VARIANTS: ShaderRevealVariant[] = ["noise", "wipe", "circle", "luma", "planetary", "stripes", "push", "zoom"]
const FOILS: HolographicFoilPattern[] = ["prism", "aurora", "oil", "gold"]

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="flex w-full flex-col items-center gap-4">
      <h2 className="font-mono text-xs text-muted-foreground">{title}</h2>
      {children}
    </section>
  )
}

export function SmoothDemo() {
  const deck = useRef<CardSwipeDeckHandle>(null)
  const [verdicts, setVerdicts] = useState<string[]>([])
  const [build, setBuild] = useState(0)
  const [step, setStep] = useState(0)
  const [running, setRunning] = useState(false)
  const [route, setRoute] = useState(0)
  const [variant, setVariant] = useState<ShaderRevealVariant>("noise")
  const [foil, setFoil] = useState<HolographicFoilPattern>("prism")

  // The stepper follows async work: each step moves on when its own promise
  // resolves, at uneven times, not on a fixed timer.
  useEffect(() => {
    if (!running) return
    let cancelled = false
    const run = async () => {
      for (let i = 1; i < STEPS.length; i++) {
        await new Promise((r) => setTimeout(r, 500 + Math.random() * 1100))
        if (cancelled) return
        setStep(i)
      }
      setRunning(false)
    }
    run()
    return () => {
      cancelled = true
    }
  }, [running])

  const onSwipe = (id: string, dir: SwipeDirection) => {
    const name = CANDIDATES.find((c) => c.id === id)?.name ?? id
    setVerdicts((v) => [...v, `${name}: ${dir === "right" ? "try" : "skip"}`])
  }

  const r = ROUTES[route]

  return (
    <div className="flex w-full max-w-180 flex-col items-center gap-20">
      <Section title="Card Swipe Deck · drag right to try, left to skip">
        <CardSwipeDeck
          ref={deck}
          items={CANDIDATES.map((c) => ({
            id: c.id,
            content: (
              <div className="flex h-full flex-col justify-between rounded-2xl bg-card p-6">
                <span className="font-mono text-xs text-muted-foreground uppercase">{c.layer}</span>
                <div>
                  <div className="text-2xl font-semibold">{c.name}</div>
                  <div className="text-sm text-muted-foreground">{c.blurb}</div>
                </div>
              </div>
            ),
          }))}
          labels={{ left: "Skip", right: "Try" }}
          onSwipe={onSwipe}
        />
        <div className="flex gap-2">
          <Button size="sm" variant="outline" onClick={() => deck.current?.swipeLeft()}>
            Skip
          </Button>
          <Button size="sm" variant="outline" onClick={() => deck.current?.swipeRight()}>
            Try
          </Button>
          <Button
            size="sm"
            variant="ghost"
            onClick={() => {
              deck.current?.reset()
              setVerdicts([])
            }}
          >
            Reset
          </Button>
        </div>
        <p className="font-mono text-xs text-muted-foreground">{verdicts.length ? verdicts.join(" · ") : "no verdicts yet"}</p>
      </Section>

      <Section title="Time Machine Stack · scroll or arrow keys over it">
        <TimeMachineStack
          index={build}
          onIndexChange={setBuild}
          items={BUILDS.map((b) => ({
            id: b.id,
            content: (
              <div className="flex h-full flex-col justify-between rounded-2xl border border-border bg-card p-5">
                <span className="font-mono text-xs text-[#a493ff]">{b.sha}</span>
                <div>
                  <div className="text-lg font-semibold">{b.title}</div>
                  <div className="text-xs text-muted-foreground">{b.when}</div>
                </div>
              </div>
            ),
          }))}
        />
        <p className="font-mono text-xs text-muted-foreground">front: {BUILDS[build]?.sha}</p>
      </Section>

      <Section title="Animated Stepper · driven by async work, not a timer">
        <div className="w-full max-w-lg">
          <AnimatedStepper steps={STEPS} currentStep={step} onStepChange={setStep} />
        </div>
        <Button
          size="sm"
          disabled={running}
          onClick={() => {
            setStep(0)
            setRunning(true)
          }}
        >
          {running ? "Deploying…" : "Deploy"}
        </Button>
      </Section>

      <Section title="Holographic Foil · move the pointer over the card">
        <HolographicFoil pattern={foil} tilt className="w-64">
          <div className="flex aspect-[5/7] flex-col justify-between p-5">
            <span className="w-fit rounded bg-black/70 px-2 py-0.5 font-mono text-[11px] text-white">LAB · RARE</span>
            <div className="rounded-lg bg-black/70 p-3 text-white">
              <div className="text-lg font-semibold">SmoothUI</div>
              <div className="text-xs text-white/70">278 parts · MIT · motion</div>
            </div>
          </div>
        </HolographicFoil>
        <ToggleGroup type="single" size="sm" variant="outline" value={foil} onValueChange={(v) => v && setFoil(v as HolographicFoilPattern)}>
          {FOILS.map((f) => (
            <ToggleGroupItem key={f} value={f}>
              {f}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </Section>

      <Section title="Shader Reveal Transition · WebGL cover, swap, uncover">
        <ShaderRevealTransition transitionKey={r.key} variant={variant} className="w-full max-w-lg overflow-hidden rounded-2xl">
          <div className={`flex aspect-[16/9] flex-col justify-end bg-gradient-to-br ${r.tint} p-6`}>
            <span className="font-mono text-xs text-white/60">{r.lib}</span>
            <span className="text-2xl font-semibold text-white">{r.title}</span>
          </div>
        </ShaderRevealTransition>
        <div className="flex flex-wrap justify-center gap-2">
          <Button size="sm" onClick={() => setRoute((i) => (i + 1) % ROUTES.length)}>
            Next route
          </Button>
          <ToggleGroup type="single" size="sm" variant="outline" value={variant} onValueChange={(v) => v && setVariant(v as ShaderRevealVariant)}>
            {VARIANTS.map((v) => (
              <ToggleGroupItem key={v} value={v}>
                {v}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        </div>
      </Section>
    </div>
  )
}
