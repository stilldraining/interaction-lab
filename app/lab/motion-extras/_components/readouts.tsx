"use client"

import NumberFlow, { NumberFlowGroup, continuous } from "@number-flow/react"
import { Shuffle } from "lucide-react"
import { useState } from "react"

import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"

// NumberFlow formatting through Intl: currency, percent, compact and a plain
// count, all animating together (NumberFlowGroup keeps their timing in step).
// "Spin through" adds the continuous plugin, which rolls through every digit
// in between instead of jumping straight to the new one.

const rand = (min: number, max: number) => min + Math.random() * (max - min)

export function Readouts() {
  const [spend, setSpend] = useState(4820)
  const [uptime, setUptime] = useState(0.999)
  const [requests, setRequests] = useState(1_284_000)
  const [errors, setErrors] = useState(12)
  const [spin, setSpin] = useState(false)

  const shuffle = () => {
    setSpend(Math.round(rand(800, 12000) * 100) / 100)
    setUptime(rand(0.9, 1))
    setRequests(Math.round(rand(10_000, 9_000_000)))
    setErrors(Math.round(rand(0, 400)))
  }
  const plugins = spin ? [continuous] : undefined

  return (
    <div className="flex w-full max-w-2xl flex-col gap-5">
      <NumberFlowGroup>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          <Tile label="Spend this month">
            <NumberFlow
              value={spend}
              locales="en-GB"
              format={{ style: "currency", currency: "GBP" }}
              plugins={plugins}
            />
          </Tile>
          <Tile label="Uptime">
            <NumberFlow
              value={uptime}
              format={{ style: "percent", minimumFractionDigits: 2, maximumFractionDigits: 2 }}
              plugins={plugins}
            />
          </Tile>
          <Tile label="Requests">
            <NumberFlow
              value={requests}
              format={{ notation: "compact", maximumFractionDigits: 1 }}
              plugins={plugins}
            />
          </Tile>
          <Tile label="Errors">
            <NumberFlow value={errors} plugins={plugins} />
          </Tile>
        </div>
      </NumberFlowGroup>
      <div className="flex items-center gap-4">
        <Button variant="outline" size="sm" onClick={shuffle}>
          <Shuffle /> Shuffle values
        </Button>
        <label className="flex items-center gap-2 text-xs text-muted-foreground">
          <Switch checked={spin} onCheckedChange={setSpin} />
          Spin through (continuous plugin)
        </label>
      </div>
    </div>
  )
}

function Tile({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1 rounded-xl border border-border bg-muted/20 p-4">
      <span className="text-xs text-muted-foreground">{label}</span>
      <span className="text-2xl font-semibold tabular-nums">{children}</span>
    </div>
  )
}
