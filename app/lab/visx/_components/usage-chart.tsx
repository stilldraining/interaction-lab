"use client"

import NumberFlow from "@number-flow/react"
import { AxisBottom, AxisLeft } from "@visx/axis"
import { curveMonotoneX } from "@visx/curve"
import { localPoint } from "@visx/event"
import { LinearGradient } from "@visx/gradient"
import { Group } from "@visx/group"
import { scaleLinear, scaleTime } from "@visx/scale"
import { AreaClosed, Line, LinePath } from "@visx/shape"
import { useMemo, useState } from "react"

// visx (Airbnb): React SVG chart parts on d3 maths. A month of daily spend as
// a gradient area with a line, axes, and a hover crosshair whose readout rolls
// with NumberFlow. No chart library styling: every mark is our own SVG.

type Day = { date: Date; spend: number }

const W = 720
const H = 320
const M = { top: 24, right: 24, bottom: 36, left: 56 }
const IW = W - M.left - M.right
const IH = H - M.top - M.bottom

function makeData(): Day[] {
  let seed = 4
  const rand = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646
  const start = new Date(2026, 10, 1)
  let v = 120
  return Array.from({ length: 30 }, (_, i) => {
    v = Math.max(40, v + (rand() - 0.42) * 45 + (i % 7 === 5 ? 60 : 0))
    return { date: new Date(start.getTime() + i * 86_400_000), spend: Math.round(v * 100) / 100 }
  })
}

export function UsageChart() {
  const data = useMemo(() => makeData(), [])
  const [hover, setHover] = useState<number | null>(null)

  const x = useMemo(
    () => scaleTime({ domain: [data[0].date, data[data.length - 1].date], range: [0, IW] }),
    [data],
  )
  const y = useMemo(
    () => scaleLinear({ domain: [0, Math.max(...data.map((d) => d.spend)) * 1.15], range: [IH, 0], nice: true }),
    [data],
  )

  const total = data.reduce((sum, d) => sum + d.spend, 0)
  const active = hover === null ? null : data[hover]

  const onMove = (e: React.PointerEvent<SVGRectElement>) => {
    // localPoint returns the pointer in the SVG's own (viewBox) units, so it
    // stays right however wide CSS makes the chart.
    const p = localPoint(e)
    if (!p) return
    const i = Math.round(((p.x - M.left) / IW) * (data.length - 1))
    setHover(Math.min(data.length - 1, Math.max(0, i)))
  }

  return (
    <div className="flex w-full max-w-180 flex-col gap-3">
      <div className="flex items-end justify-between px-1">
        <div className="flex flex-col">
          <span className="text-xs text-muted-foreground">
            {active ? active.date.toLocaleDateString("en-GB", { day: "numeric", month: "short" }) : "November total"}
          </span>
          <NumberFlow
            value={active ? active.spend : total}
            locales="en-GB"
            format={{ style: "currency", currency: "GBP" }}
            className="text-3xl font-semibold tabular-nums"
          />
        </div>
        <span className="font-mono text-xs text-muted-foreground">daily spend · hover the chart</span>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full rounded-2xl border border-border bg-[#0b0614]" role="img" aria-label="Daily spend over November">
        <LinearGradient id="spend-fill" from="#8a5cff" to="#8a5cff" fromOpacity={0.45} toOpacity={0} />
        <Group left={M.left} top={M.top}>
          {y.ticks(4).map((t) => (
            <Line key={t} from={{ x: 0, y: y(t) }} to={{ x: IW, y: y(t) }} stroke="#ffffff" strokeOpacity={0.06} />
          ))}
          <AreaClosed
            data={data}
            x={(d) => x(d.date)}
            y={(d) => y(d.spend)}
            yScale={y}
            curve={curveMonotoneX}
            fill="url(#spend-fill)"
          />
          <LinePath data={data} x={(d) => x(d.date)} y={(d) => y(d.spend)} curve={curveMonotoneX} stroke="#a493ff" strokeWidth={2} />
          {active && (
            <g pointerEvents="none">
              <Line from={{ x: x(active.date), y: 0 }} to={{ x: x(active.date), y: IH }} stroke="#2de3d0" strokeDasharray="3 4" />
              <circle cx={x(active.date)} cy={y(active.spend)} r={5} fill="#0b0614" stroke="#2de3d0" strokeWidth={2} />
            </g>
          )}
          <AxisLeft
            scale={y}
            numTicks={4}
            tickFormat={(v) => `£${v}`}
            stroke="transparent"
            tickStroke="transparent"
            tickLabelProps={{ fill: "#85858f", fontSize: 11, fontFamily: "var(--font-mono)", textAnchor: "end", dx: -6 }}
          />
          <AxisBottom
            top={IH}
            scale={x}
            numTicks={6}
            tickFormat={(v) => (v as Date).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}
            stroke="#ffffff"
            strokeWidth={0.5}
            tickStroke="transparent"
            tickLabelProps={{ fill: "#85858f", fontSize: 11, fontFamily: "var(--font-mono)", textAnchor: "middle" }}
          />
          <rect width={IW} height={IH} fill="transparent" onPointerMove={onMove} onPointerLeave={() => setHover(null)} />
        </Group>
      </svg>
    </div>
  )
}
