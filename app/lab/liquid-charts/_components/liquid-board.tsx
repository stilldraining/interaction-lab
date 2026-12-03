"use client"

import { parseAsStringLiteral, useQueryState } from "nuqs"
import { useEffect, useState } from "react"

import { AreaChart } from "@/components/lab-vendor/liquid-charts/liquid/charts/area"
import { BarChart } from "@/components/lab-vendor/liquid-charts/liquid/charts/bar"
import { DonutChart, Gauge } from "@/components/lab-vendor/liquid-charts/liquid/charts/ring"
import { LiquidProvider } from "@/components/lab-vendor/liquid-charts/liquid-provider"

// Liquid Charts' bar, donut, gauge and area charts inside <LiquidProvider>,
// which turns their glass on. Sample data; colours left to the library's defaults
// except where a config needs one.
const week = [
  { day: "Mon", builds: 42, deploys: 18 },
  { day: "Tue", builds: 68, deploys: 27 },
  { day: "Wed", builds: 55, deploys: 22 },
  { day: "Thu", builds: 90, deploys: 41 },
  { day: "Fri", builds: 76, deploys: 35 },
  { day: "Sat", builds: 30, deploys: 9 },
  { day: "Sun", builds: 18, deploys: 6 },
]

const config = {
  builds: { label: "Builds", colors: { dark: ["#7dd3fc"], light: ["#0284c7"] } },
  deploys: { label: "Deploys", colors: { dark: ["#c4b5fd"], light: ["#7c3aed"] } },
  edge: { label: "Edge", colors: { dark: ["#7dd3fc"], light: ["#0284c7"] } },
  api: { label: "API", colors: { dark: ["#c4b5fd"], light: ["#7c3aed"] } },
  db: { label: "Database", colors: { dark: ["#fda4af"], light: ["#e11d48"] } },
  low: { label: "Low", colors: { dark: ["#86efac"], light: ["#16a34a"] } },
  mid: { label: "Busy", colors: { dark: ["#fde68a"], light: ["#ca8a04"] } },
  high: { label: "Hot", colors: { dark: ["#fca5a5"], light: ["#dc2626"] } },
}

function Panel({ name, children }: { name: string; children: React.ReactNode }) {
  return (
    <figure className="flex flex-col gap-2">
      <div className="rounded-2xl border border-border bg-[#07080b] p-4">{children}</div>
      <figcaption className="font-mono text-xs text-muted-foreground">{name}</figcaption>
    </figure>
  )
}

export function LiquidBoard() {
  // Glass is OFF unless ?glass=1. On Windows, Chrome compiles the glass shader with Direct3D's
  // compiler, which takes over 80 s and blocks the GPU process: it hung and closed the Claude
  // desktop app three times (see docs/libraries/liquid-charts.md). ?only=bar|area|donut|gauge
  // renders one chart. The area chart only shows with ?glass=1: it compiles its liquid "pour"
  // shader even when set flat, and that takes about 4 s on Direct3D, enough to stall the app.
  const [only] = useQueryState("only", parseAsStringLiteral(["bar", "area", "donut", "gauge"] as const))
  const [glassParam] = useQueryState("glass", parseAsStringLiteral(["1"] as const))
  const glassAsked = glassParam === "1"
  const [forceParam] = useQueryState("force", parseAsStringLiteral(["1"] as const))
  const force = forceParam === "1"
  // ?glass=1 checks its own backend first: a throwaway WebGL2 context names the renderer, and
  // glass is refused on Direct3D 11 unless &force=1. The glass stays off until this has run.
  const [backend, setBackend] = useState<{ renderer: string; d3d11: boolean } | null>(null)
  useEffect(() => {
    if (!glassAsked) return
    const gl = document.createElement("canvas").getContext("webgl2")
    const ext = gl?.getExtension("WEBGL_debug_renderer_info")
    const renderer = gl && ext ? String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL)) : gl ? String(gl.getParameter(gl.RENDERER)) : "no WebGL2"
    gl?.getExtension("WEBGL_lose_context")?.loseContext()
    // eslint-disable-next-line react-hooks/set-state-in-effect -- read once from the browser, after mount
    setBackend({ renderer, d3d11: /Direct3D11|D3D11/i.test(renderer) })
  }, [glassAsked])
  const glass = glassAsked && backend !== null && (!backend.d3d11 || force)
  const show = (name: string) => !only || only === name
  const board = (
      <div className="grid w-full max-w-240 grid-cols-1 gap-6 md:grid-cols-2">
        {show("bar") && <Panel name="BarChart">
          <BarChart label="Builds and deploys by day" data={week} config={config} categoryKey="day" series={["builds", "deploys"]} theme="dark" height={260} />
        </Panel>}
        {glass && show("area") && <Panel name="AreaChart">
          <AreaChart label="Builds and deploys over the week" material={glass ? "liquid" : "flat"} data={week} config={config} xKey="day" series={["builds", "deploys"]} theme="dark" height={260} />
        </Panel>}
        {show("donut") && <Panel name="DonutChart">
          <DonutChart
            label="Traffic by tier"
            data={[
              { key: "edge", value: 48 },
              { key: "api", value: 32 },
              { key: "db", value: 20 },
            ]}
            config={config}
            theme="dark"
            height={260}
          />
        </Panel>}
        {show("gauge") && <Panel name="Gauge">
          <Gauge
            label="CPU load"
            value={72}
            domain={[0, 100]}
            bands={[
              { key: "low", to: 50 },
              { key: "mid", to: 80 },
              { key: "high", to: 100 },
            ]}
            config={config}
            theme="dark"
            height={260}
          />
        </Panel>}
      </div>
  )
  const refused = glassAsked && backend?.d3d11 && !force
  return (
    <>
      {refused && (
        <p className="max-w-120 text-center text-xs text-destructive">
          Glass refused: this browser draws WebGL with Direct3D 11 ({backend?.renderer}), where the glass shader takes
          minutes to compile and hangs the browser. Showing flat charts. Add &amp;force=1 only on a machine you can afford
          to hang.
        </p>
      )}
      {glass ? <LiquidProvider>{board}</LiquidProvider> : board}
    </>
  )
}
