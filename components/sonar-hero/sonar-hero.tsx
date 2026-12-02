"use client"

import { useEffect, useRef, useState } from "react"

import { copy, fieldHeight, poster, rules } from "@/components/sonar-hero/sonar-config"
import { SonarField } from "@/components/sonar-hero/sonar-field"

import "./sonar-fonts.css"

const mono = "font-['Sonar_Mono',ui-monospace,monospace]"

// "Sonar": the poster. A live field on top, a still headline on dark glass below,
// one hairline frame across both. Laid out at 540 × 675 and scaled to fit.
export function SonarHero() {
  const box = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(1)

  useEffect(() => {
    const el = box.current
    if (!el) return
    const fit = () => setScale(Math.min(el.clientWidth / poster.width, el.clientHeight / poster.height))
    const ro = new ResizeObserver(fit)
    ro.observe(el)
    fit()
    return () => ro.disconnect()
  }, [])

  const crosses = rules.x.flatMap((x) => rules.y.map((y) => [x, y]))

  return (
    <main ref={box} className="flex h-svh items-center justify-center overflow-hidden bg-sonar-stage">
      <div className="relative shrink-0" style={{ width: poster.width * scale, height: poster.height * scale }}>
        <div
          className="absolute top-0 left-0 origin-top-left overflow-hidden bg-sonar-abyss font-['Sonar_Sans',ui-sans-serif,sans-serif] text-sonar-ink antialiased"
          style={{ width: poster.width, height: poster.height, transform: `scale(${scale})` }}
        >
          <SonarField scale={scale} />

          {/* Wordmark and status */}
          <div className="pointer-events-none absolute top-[17px] left-[17px] rounded-[4px] border border-sonar-glass-line bg-sonar-glass px-[8px] py-[4px] text-[13px] tracking-[-0.01em] backdrop-blur-[6px]">
            {copy.brand}
          </div>
          <div className={`pointer-events-none absolute top-[21px] right-[31px] text-right text-[6.5px] leading-[10px] tracking-[0.12em] text-sonar-muted ${mono}`}>
            {copy.status.map((s) => (
              <div key={s}>{s}</div>
            ))}
          </div>

          {/* The still panel: dark glass over the field */}
          <section
            className="absolute inset-x-0 bottom-0 border-t border-sonar-glass-line bg-sonar-panel backdrop-blur-[16px] backdrop-saturate-150"
            style={{ top: fieldHeight }}
          >
            <p className={`absolute top-[14px] left-[37px] text-[6.5px] tracking-[0.14em] text-sonar-muted ${mono}`}>{copy.eyebrow}</p>
            <h1 className="absolute top-[38px] left-[34px] text-[45px] leading-[0.98] font-[340] tracking-[-0.035em]">
              <span className="block text-sonar-ink">{copy.headline[0]}</span>
              <span className="block text-sonar-dim">{copy.headline[1]}</span>
            </h1>
            <p className="absolute top-[144px] left-[37px] w-[290px] text-[10.5px] leading-[1.5] text-sonar-body">{copy.body}</p>
            <div className={`absolute top-[240px] right-[31px] left-[37px] flex justify-between text-[6.5px] tracking-[0.14em] text-sonar-muted ${mono}`}>
              <span>{copy.footer.join("  ·  ")}</span>
              <span>{copy.brand.toUpperCase()}</span>
            </div>
          </section>

          {/* Hairline frame, with + marks where the rules cross */}
          <svg aria-hidden className="pointer-events-none absolute inset-0" width={poster.width} height={poster.height}>
            {rules.x.map((x) => (
              <line key={`x${x}`} x1={x + 0.5} x2={x + 0.5} y1={0} y2={poster.height} className="stroke-sonar-rule" strokeWidth={0.5} />
            ))}
            {rules.y.map((y) => (
              <line key={`y${y}`} x1={0} x2={poster.width} y1={y + 0.5} y2={y + 0.5} className="stroke-sonar-rule" strokeWidth={0.5} />
            ))}
            {crosses.map(([x, y]) => (
              <path key={`${x},${y}`} d={`M${x - 3.5} ${y + 0.5}h7M${x + 0.5} ${y - 3}v7`} className="stroke-sonar-cross" strokeWidth={0.7} />
            ))}
            <path d={`M${170 - 3.5} ${fieldHeight + 17.5}h7M${170.5} ${fieldHeight + 14}v7`} className="stroke-sonar-glow" strokeWidth={0.8} />
          </svg>

          {/* Fine grain over everything */}
          <svg aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.12] mix-blend-overlay" width={poster.width} height={poster.height}>
            <filter id="sonar-grain">
              <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" />
              <feColorMatrix type="saturate" values="0" />
            </filter>
            <rect width="100%" height="100%" filter="url(#sonar-grain)" />
          </svg>
        </div>
      </div>
    </main>
  )
}
