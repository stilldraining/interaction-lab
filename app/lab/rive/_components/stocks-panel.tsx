"use client"

import {
  Alignment,
  Fit,
  Layout,
  RuntimeLoader,
  useRive,
  useViewModel,
  useViewModelInstance,
  useViewModelInstanceColor,
  useViewModelInstanceEnum,
  useViewModelInstanceNumber,
  useViewModelInstanceString,
  useViewModelInstanceTrigger,
} from "@rive-app/react-canvas"
import { useEffect, useState } from "react"

import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"

// Rive (rive.app): a .riv file is a designed artboard with a state machine and
// a view model. Our React code never draws anything; it only writes to the
// view model (data binding) and listens to what Rive writes back.
//
// The file is Rive's own stocks.riv from the rive-react examples (MIT, © Rive),
// fetched at runtime from GitHub so it stays out of our repo.
const SRC = "https://raw.githubusercontent.com/rive-app/rive-react/main/examples/public/stocks.riv"

// Serve the runtime's wasm ourselves (app/lab/rive/wasm/[name]/route.ts)
// instead of the default unpkg CDN with a jsdelivr fallback.
RuntimeLoader.setWasmUrl("/lab/rive/wasm/rive.wasm")
RuntimeLoader.setWasmFallbackUrl("/lab/rive/wasm/rive_fallback.wasm")

// The view model's three rows. Paths are the file's; the labels are ours.
const ROWS = [
  { path: "apple", label: "EDGE" },
  { path: "microsoft", label: "CORE" },
  { path: "tesla", label: "MESH" },
] as const

const toHex = (argb: number | null) =>
  argb === null ? "transparent" : `#${(argb >>> 0).toString(16).padStart(8, "0").slice(2)}`

export function StocksPanel() {
  const [loadMs, setLoadMs] = useState<number | null>(null)
  const [presses, setPresses] = useState(0)
  const [live, setLive] = useState(true)
  const [changes, setChanges] = useState<number[]>([24, -12, 58])

  const { rive, RiveComponent } = useRive({
    src: SRC,
    artboard: "Main",
    stateMachine: "State Machine 1",
    autoplay: true,
    autoBind: false,
    layout: new Layout({ fit: Fit.Contain, alignment: Alignment.Center }),
    onLoad: () => setLoadMs(Math.round(performance.now())),
  })

  // Bind a fresh copy of the file's "Dashboard" view model, then grab handles
  // to its properties. Each hook returns null setters until the file loads.
  const vm = useViewModel(rive, { name: "Dashboard" })
  const vmi = useViewModelInstance(vm, { rive })

  const { setValue: setTitle } = useViewModelInstanceString("title", vmi)
  const { value: logoShape, values: logoShapes, setValue: setLogoShape } = useViewModelInstanceEnum("logoShape", vmi)
  const { setValue: setRootColor } = useViewModelInstanceColor("rootColor", vmi)
  const { trigger: spinLogo } = useViewModelInstanceTrigger("triggerSpinLogo", vmi)
  // Rive -> React: a trigger the artboard fires when its own button is clicked.
  useViewModelInstanceTrigger("triggerButton", vmi, { onTrigger: () => setPresses((n) => n + 1) })

  const n0 = useViewModelInstanceString(`${ROWS[0].path}/name`, vmi)
  const n1 = useViewModelInstanceString(`${ROWS[1].path}/name`, vmi)
  const n2 = useViewModelInstanceString(`${ROWS[2].path}/name`, vmi)
  const c0 = useViewModelInstanceNumber(`${ROWS[0].path}/stockChange`, vmi)
  const c1 = useViewModelInstanceNumber(`${ROWS[1].path}/stockChange`, vmi)
  const c2 = useViewModelInstanceNumber(`${ROWS[2].path}/stockChange`, vmi)
  // Rive -> React: a colour the file works out itself from the change value.
  const col0 = useViewModelInstanceColor(`${ROWS[0].path}/currentColor`, vmi)
  const col1 = useViewModelInstanceColor(`${ROWS[1].path}/currentColor`, vmi)
  const col2 = useViewModelInstanceColor(`${ROWS[2].path}/currentColor`, vmi)
  const colours = [col0.value, col1.value, col2.value]

  const setName0 = n0.setValue
  const setName1 = n1.setValue
  const setName2 = n2.setValue
  useEffect(() => {
    if (!vmi) return
    setTitle("Interaction Lab · signals")
    setRootColor(0xff8a5cff)
    setName0(ROWS[0].label)
    setName1(ROWS[1].label)
    setName2(ROWS[2].label)
  }, [vmi, setTitle, setRootColor, setName0, setName1, setName2])

  const setC0 = c0.setValue
  const setC1 = c1.setValue
  const setC2 = c2.setValue
  useEffect(() => {
    if (!vmi) return
    setC0(changes[0])
    setC1(changes[1])
    setC2(changes[2])
  }, [vmi, changes, setC0, setC1, setC2])

  // Live mode: new values every two seconds, like a feed would send.
  useEffect(() => {
    if (!live) return
    const id = setInterval(() => {
      const next = ROWS.map(() => Math.round(Math.random() * 200 - 100))
      setChanges(next)
      if (next.every((v) => v > 0) || next.every((v) => v < 0)) spinLogo()
    }, 2000)
    return () => clearInterval(id)
  }, [live, spinLogo])

  return (
    <div className="flex w-full max-w-180 flex-col gap-5">
      <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl border border-border bg-muted/30">
        <RiveComponent className="size-full" />
      </div>

      <div className="grid gap-4 sm:grid-cols-[1fr_auto]">
        <div className="flex flex-col gap-3">
          {ROWS.map((row, i) => (
            <div key={row.path} className="grid grid-cols-[3.5rem_1fr_3rem_1rem] items-center gap-3">
              <Label className="font-mono text-xs">{row.label}</Label>
              <Slider
                min={-100}
                max={100}
                step={1}
                value={[changes[i]]}
                onValueChange={([v]) => {
                  setLive(false)
                  setChanges((prev) => prev.map((p, j) => (j === i ? v : p)))
                }}
              />
              <span className="text-right font-mono text-xs tabular-nums">{changes[i]}</span>
              <svg viewBox="0 0 12 12" className="size-3" role="img" aria-label="currentColor, read back from Rive">
                <circle cx="6" cy="6" r="5.5" fill={toHex(colours[i])} stroke="currentColor" strokeOpacity={0.2} />
              </svg>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-3 sm:w-48">
          <div className="flex items-center justify-between gap-2">
            <Label htmlFor="rive-live" className="text-xs">Live feed</Label>
            <Switch id="rive-live" checked={live} onCheckedChange={setLive} />
          </div>
          <Select value={logoShape ?? ""} onValueChange={setLogoShape} disabled={!logoShapes.length}>
            <SelectTrigger size="sm" className="w-full">
              <SelectValue placeholder="Logo shape" />
            </SelectTrigger>
            <SelectContent>
              {logoShapes.map((s) => (
                <SelectItem key={s} value={s}>
                  {s}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button size="sm" variant="outline" onClick={() => spinLogo()} disabled={!vmi}>
            Spin logo
          </Button>
        </div>
      </div>

      <p className="font-mono text-xs text-muted-foreground">
        {loadMs === null ? "loading .riv…" : `loaded at ${loadMs} ms`} · artboard button presses: {presses} · logo: {logoShape ?? "–"}
      </p>
    </div>
  )
}
