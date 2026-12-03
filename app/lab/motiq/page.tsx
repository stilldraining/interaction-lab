import "@/components/lab-vendor/motiq/motiq.css"

import { CursorComet } from "@/components/lab-vendor/motiq/cursor-comet"
import { FlowWarpImage } from "@/components/lab-vendor/motiq/flow-warp-image"
import { LoomDraft } from "@/components/lab-vendor/motiq/loom-draft"
import { LuminousTopography } from "@/components/lab-vendor/motiq/luminous-topography"
import { SplitFlap } from "@/components/lab-vendor/motiq/split-flap"
import { TorchReveal } from "@/components/lab-vendor/motiq/torch-reveal"

export const metadata = { title: "Motiq · Lab · Interaction Lab" }

// Libraries thread trial: six Motiq (motiq.dev, MIT) registry items, vendored into
// components/lab-vendor/motiq/ with their tokens scoped to .motiq-scope. Defaults
// only, so what you see is the library's own look. Findings in docs/libraries/motiq.md.
function Card({ name, hint, children }: { name: string; hint: string; children: React.ReactNode }) {
  return (
    <figure className="flex flex-col gap-2">
      <div className="relative h-72 overflow-clip rounded-2xl border border-border">{children}</div>
      <figcaption className="flex justify-between font-mono text-xs text-muted-foreground">
        <span>{name}</span>
        <span>{hint}</span>
      </figcaption>
    </figure>
  )
}

export default function Page() {
  return (
    <main className="motiq-scope flex min-h-dvh flex-col items-center gap-8 bg-background px-6 py-16">
      <header className="flex max-w-160 flex-col items-center gap-1 text-center">
        <h1 className="text-sm font-medium">Motiq</h1>
        <p className="text-xs text-muted-foreground">six registry items at their defaults · motiq.dev (MIT)</p>
      </header>
      <div className="grid w-full max-w-240 grid-cols-1 gap-6 md:grid-cols-2">
        <Card name="loom-draft" hint="background">
          <LoomDraft className="size-full" />
        </Card>
        <Card name="luminous-topography" hint="move the pointer">
          <LuminousTopography className="size-full" />
        </Card>
        <Card name="cursor-comet" hint="move the pointer">
          <CursorComet className="size-full" />
        </Card>
        <Card name="flow-warp-image" hint="drag across it">
          <FlowWarpImage className="size-full" alt="" />
        </Card>
        <Card name="torch-reveal" hint="move the pointer">
          <TorchReveal
            className="size-full"
            front={<div className="grid size-full place-items-center text-2xl font-medium">Nothing to see</div>}
            reveal={<div className="grid size-full place-items-center bg-[#1d1630] text-2xl font-medium text-[#ff6b5e]">Hidden layer</div>}
          />
        </Card>
        <Card name="split-flap" hint="cycles">
          <div className="grid size-full place-items-center">
            <SplitFlap messages={["DEPARTURES", "LONDON 0915", "BOARDING", "GATE 12"]} cols={12} />
          </div>
        </Card>
      </div>
    </main>
  )
}
