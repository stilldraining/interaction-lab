"use client"

import { useState } from "react"

import { Tabs as AnimatedTabs, TabsContent as AnimatedContent, TabsContents, TabsList as AnimatedList, TabsTrigger as AnimatedTrigger } from "@/components/lab-vendor/animate-ui/components/radix/tabs"
import { SlidingNumber } from "@/components/lab-vendor/animate-ui/primitives/texts/sliding-number"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

// Animate UI: animated drop-ins for shadcn's Radix primitives. Left, its Tabs
// (a sliding highlight, contents that slide and resize) with its Sliding
// Number. Right, our stock shadcn Tabs with the same content, for comparison.
const RANGES = [
  { value: "day", label: "Day", spend: 164.2, note: "Yesterday, 12 regions" },
  { value: "week", label: "Week", spend: 1093.75, note: "Last 7 days, with the Friday spike" },
  { value: "month", label: "Month", spend: 4812.4, note: "November. Up 6% on October, mostly edge egress and two long render jobs." },
] as const

type Range = (typeof RANGES)[number]["value"]

function Figure({ spend, note }: { spend: number; note: string }) {
  return (
    <div className="flex flex-col gap-1 rounded-xl border border-border p-4">
      <span className="flex items-baseline gap-0.5 text-3xl font-semibold tabular-nums">
        £<SlidingNumber number={spend} fromNumber={0} decimalPlaces={2} thousandSeparator="," />
      </span>
      <span className="text-xs text-muted-foreground">{note}</span>
    </div>
  )
}

export function SpendTabs() {
  const [range, setRange] = useState<Range>("week")
  const active = RANGES.find((r) => r.value === range)!

  return (
    <div className="grid w-full max-w-180 gap-8 sm:grid-cols-2">
      <section className="flex flex-col gap-3">
        <h2 className="font-mono text-xs text-muted-foreground">Animate UI Tabs + Sliding Number</h2>
        <AnimatedTabs value={range} onValueChange={(v) => setRange(v as Range)}>
          <AnimatedList className="w-full">
            {RANGES.map((r) => (
              <AnimatedTrigger key={r.value} value={r.value}>
                {r.label}
              </AnimatedTrigger>
            ))}
          </AnimatedList>
          <TabsContents>
            {RANGES.map((r) => (
              <AnimatedContent key={r.value} value={r.value}>
                <Figure spend={r.spend} note={r.note} />
              </AnimatedContent>
            ))}
          </TabsContents>
        </AnimatedTabs>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="font-mono text-xs text-muted-foreground">shadcn Tabs (stock), same state</h2>
        <Tabs value={range} onValueChange={(v) => setRange(v as Range)}>
          <TabsList className="w-full">
            {RANGES.map((r) => (
              <TabsTrigger key={r.value} value={r.value}>
                {r.label}
              </TabsTrigger>
            ))}
          </TabsList>
          <TabsContent value={range}>
            <div className="flex flex-col gap-1 rounded-xl border border-border p-4">
              <span className="text-3xl font-semibold tabular-nums">
                £{active.spend.toLocaleString("en-GB", { minimumFractionDigits: 2 })}
              </span>
              <span className="text-xs text-muted-foreground">{active.note}</span>
            </div>
          </TabsContent>
        </Tabs>
      </section>
    </div>
  )
}
