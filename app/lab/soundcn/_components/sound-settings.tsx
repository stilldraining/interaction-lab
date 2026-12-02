"use client"

import { useState } from "react"

import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { useSound } from "@/components/lab-vendor/soundcn/use-sound"
import { clickSoftSound } from "@/components/lab-vendor/soundcn/click-soft"
import { switchOffSound } from "@/components/lab-vendor/soundcn/switch-off"
import { switchOnSound } from "@/components/lab-vendor/soundcn/switch-on"

// soundcn: CC0 sounds by Kenney, installed as source (base64 mp3 in a .ts
// module) with a Web Audio useSound hook. Sound is opt-in here: the master
// switch starts off, and the master switch itself stays silent.
const SETTINGS = [
  { id: "feed", label: "Live feed", hint: "New values every two seconds" },
  { id: "post", label: "Pixel post pass", hint: "sRGB posterise on the island" },
  { id: "labels", label: "HUD labels", hint: "Projected DOM tags" },
] as const

export function SoundSettings() {
  const [soundOn, setSoundOn] = useState(false)
  const [volume, setVolume] = useState(0.5)
  const [values, setValues] = useState<Record<string, boolean>>({ feed: true, post: false, labels: true })
  const [plays, setPlays] = useState<string[]>([])

  const log = (name: string) => setPlays((p) => [name, ...p].slice(0, 6))
  const opts = { volume, soundEnabled: soundOn, interrupt: true }
  const [playOn] = useSound(switchOnSound, { ...opts, onPlay: () => log("switch-on") })
  const [playOff] = useSound(switchOffSound, { ...opts, onPlay: () => log("switch-off") })
  const [playClick] = useSound(clickSoftSound, { ...opts, onPlay: () => log("click-soft") })

  return (
    <div className="flex w-full max-w-md flex-col gap-6 rounded-2xl border border-border p-6">
      <div className="flex items-center justify-between gap-4 border-b border-border pb-5">
        <div className="flex flex-col">
          <Label htmlFor="ui-sounds">UI sounds</Label>
          <span className="text-xs text-muted-foreground">Off until you turn them on</span>
        </div>
        <Switch id="ui-sounds" checked={soundOn} onCheckedChange={setSoundOn} />
      </div>

      <div className="flex items-center gap-3">
        <Label className="text-xs">Volume</Label>
        <Slider min={0} max={1} step={0.05} value={[volume]} onValueChange={([v]) => setVolume(v)} disabled={!soundOn} />
        <span className="w-8 text-right font-mono text-xs tabular-nums">{Math.round(volume * 100)}</span>
      </div>

      {SETTINGS.map((s) => (
        <div key={s.id} className="flex items-center justify-between gap-4">
          <div className="flex flex-col">
            <Label htmlFor={s.id}>{s.label}</Label>
            <span className="text-xs text-muted-foreground">{s.hint}</span>
          </div>
          <Switch
            id={s.id}
            checked={values[s.id]}
            onCheckedChange={(v) => {
              setValues((prev) => ({ ...prev, [s.id]: v }))
              if (v) playOn()
              else playOff()
            }}
          />
        </div>
      ))}

      <Button onClick={() => playClick()}>Save settings</Button>

      <p className="font-mono text-xs text-muted-foreground">
        {soundOn ? `played: ${plays.length ? plays.join(" · ") : "nothing yet"}` : "muted"}
      </p>
    </div>
  )
}
