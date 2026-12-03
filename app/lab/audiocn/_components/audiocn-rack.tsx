"use client"

import { useEffect, useMemo, useState } from "react"

import { ElectricBarVisualizer } from "@/components/lab-vendor/audiocn/components/electric-bar-visualizer"
import { ElectricWaveform } from "@/components/lab-vendor/audiocn/components/electric-waveform"
import { Knob } from "@/components/lab-vendor/audiocn/components/knob"
import {
  LcdDisplay,
  LcdDisplayLabel,
  LcdDisplayRow,
  LcdDisplaySeparator,
  LcdDisplayStatus,
  LcdDisplayValue,
} from "@/components/lab-vendor/audiocn/components/lcd-display"
import { LevelMeter } from "@/components/lab-vendor/audiocn/components/level-meter"
import { type DemoSignalKind, useDemoSignal } from "@/components/lab-vendor/audiocn/hooks/use-demo-signal"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

const kinds: DemoSignalKind[] = ["speech", "music", "tone", "noise"]

// audiocn's parts driven by its synthetic demo signal (no microphone, no sound):
// the knob sets the signal's gain, and every display reads the same frames.
export function AudiocnRack() {
  const [kind, setKind] = useState<DemoSignalKind>("music")
  const [gain, setGain] = useState(0)
  const signal = useDemoSignal({ kind, channels: 2, gainDb: gain })
  const { configure } = signal
  useEffect(() => configure({ kind, gainDb: gain }), [configure, kind, gain])
  const label = useMemo(() => kind.toUpperCase(), [kind])

  return (
    <div className="flex w-full max-w-200 flex-col gap-6">
      <div className="h-40 overflow-clip rounded-2xl border border-border bg-[#05070a]">
        <ElectricWaveform source={signal.visual} className="size-full" />
      </div>
      <div className="h-40 overflow-clip rounded-2xl border border-border bg-[#05070a]">
        <ElectricBarVisualizer source={signal.visual} className="size-full" mirrored />
      </div>
      <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-[1fr_auto_auto]">
        <LcdDisplay>
          <LcdDisplayRow>
            <LcdDisplayLabel>SOURCE</LcdDisplayLabel>
            <LcdDisplayValue>{label}</LcdDisplayValue>
          </LcdDisplayRow>
          <LcdDisplaySeparator />
          <LcdDisplayRow>
            <LcdDisplayLabel>GAIN</LcdDisplayLabel>
            <LcdDisplayValue>{`${gain >= 0 ? "+" : ""}${gain.toFixed(1)} dB`}</LcdDisplayValue>
          </LcdDisplayRow>
          <LcdDisplayStatus>DEMO SIGNAL</LcdDisplayStatus>
        </LcdDisplay>
        <Knob value={gain} onValueChange={(v) => setGain(v)} min={-24} max={6} step={0.5} aria-label="Gain" />
        <LevelMeter source={signal.meter} channelCount={2} orientation="vertical" variant="segmented" className="h-40" />
      </div>
      <ToggleGroup
        type="single"
        size="sm"
        value={kind}
        onValueChange={(v) => v && setKind(v as DemoSignalKind)}
        className="self-center"
      >
        {kinds.map((k) => (
          <ToggleGroupItem key={k} value={k} className="font-mono text-xs">
            {k}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </div>
  )
}
