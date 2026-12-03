import "@/components/lab-vendor/ns-ui/ns-ui.css"

import { CausticVeil } from "@/components/lab-vendor/ns-ui/background-ascii-caustics"
import { AsciiDitherMedia } from "@/components/lab-vendor/ns-ui/background-ascii-dither"
import { Slipstream } from "@/components/lab-vendor/ns-ui/background-ascii-flow"
import { ChartBarHalftone } from "@/components/lab-vendor/ns-ui/chart-bar-halftone"
import { ParticleHero } from "@/components/lab-vendor/ns-ui/hero-particles-webgl"
import { LoaderAsciiDiffuseFill } from "@/components/lab-vendor/ns-ui/loader-ascii-diffuse-fill"
import { MeterMatrixScan } from "@/components/lab-vendor/ns-ui/meter-matrix-scan"

export const metadata = { title: "ns-ui · Lab · Interaction Lab" }

// Libraries thread trial: seven ns-ui (design.helpmarq.com, MIT) registry items,
// vendored into components/lab-vendor/ns-ui/ with its three colour tokens scoped
// to .ns-scope. Defaults only. Findings in docs/libraries/ns-ui.md.
function Card({ name, hint, children, tall }: { name: string; hint: string; children: React.ReactNode; tall?: boolean }) {
  return (
    <figure className="flex flex-col gap-2">
      <div className={`relative overflow-clip rounded-2xl border border-border ${tall ? "h-120" : "h-72"}`}>{children}</div>
      <figcaption className="flex justify-between font-mono text-xs text-muted-foreground">
        <span>{name}</span>
        <span>{hint}</span>
      </figcaption>
    </figure>
  )
}

export default function Page() {
  return (
    <main className="ns-scope dark flex min-h-dvh flex-col items-center gap-8 bg-background px-6 py-16 text-foreground">
      <header className="flex max-w-160 flex-col items-center gap-1 text-center">
        <h1 className="text-sm font-medium">ns-ui</h1>
        <p className="text-xs text-muted-foreground">seven registry items at their defaults · design.helpmarq.com (MIT)</p>
      </header>
      <div className="grid w-full max-w-240 grid-cols-1 gap-6 md:grid-cols-2">
        <Card name="background-ascii-caustics" hint="field">
          <CausticVeil className="size-full" />
        </Card>
        <Card name="background-ascii-flow" hint="field">
          <Slipstream className="size-full" />
        </Card>
        <Card name="background-ascii-dither · ascii" hint="move the pointer">
          <AsciiDitherMedia className="size-full" />
        </Card>
        <Card name="background-ascii-dither · dot" hint="move the pointer">
          <AsciiDitherMedia mode="dot" className="size-full" />
        </Card>
        <Card name="chart-bar-halftone" hint="chart">
          <div className="size-full p-4">
            <ChartBarHalftone
              title="Requests by day"
              data={[
                { label: "Mon", value: 42 },
                { label: "Tue", value: 68 },
                { label: "Wed", value: 55 },
                { label: "Thu", value: 90 },
                { label: "Fri", value: 76 },
                { label: "Sat", value: 30 },
                { label: "Sun", value: 18 },
              ]}
            />
          </div>
        </Card>
        <Card name="loader-ascii-diffuse-fill · meter-matrix-scan" hint="loader and meter">
          <div className="flex size-full flex-col items-center justify-center gap-8 p-6">
            <LoaderAsciiDiffuseFill />
            <MeterMatrixScan value={68} label="Load" className="w-full" />
          </div>
        </Card>
      </div>
      <div className="w-full max-w-240">
        <Card name="hero-particles-webgl" hint="three.js hero" tall>
          <ParticleHero />
        </Card>
      </div>
    </main>
  )
}
