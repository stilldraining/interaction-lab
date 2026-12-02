import { departure } from "./_components/departure"
import { HudUptime } from "./_components/hud-uptime"

export const metadata = { title: "Departure Mono · Lab · Interaction Lab" }

// Libraries thread experiment: Departure Mono, a pixel monospace font by
// Helena Zhang (SIL OFL 1.1). It is pixel-perfect at multiples of 11px.
// Findings in docs/libraries/departure-mono.md.
const SIZES = [
  { px: "text-[11px]", label: "11px (1x)" },
  { px: "text-[22px]", label: "22px (2x)" },
  { px: "text-[33px]", label: "33px (3x)" },
  { px: "text-[16px]", label: "16px (off-grid)" },
]

const RAMP = " .:-=+*#%@"
const BOX = "┌─┬─┐ │ ├─┼─┤ └─┴─┘ ░▒▓█ ▲▼◀▶ ●○ ←↑→↓ £€¥ ✓✗"

export default function Page() {
  return (
    <main className={`${departure.variable} flex min-h-dvh flex-col items-center gap-10 bg-background px-6 py-16`}>
      <header className="flex flex-col items-center gap-1 text-center">
        <h1 className="text-sm font-medium">Pixel HUD (Departure Mono)</h1>
        <p className="text-xs text-muted-foreground">
          Font by Helena Zhang, SIL Open Font License 1.1 · crisp at multiples of 11px
        </p>
      </header>

      <section className="w-full max-w-180 rounded-2xl border border-border bg-[#0b0614] p-6 font-[family-name:var(--font-departure)] text-[#a493ff]">
        <div className="flex items-start justify-between text-[11px] uppercase">
          <span>NODE-07 · 99.9%</span>
          <span className="text-[#2de3d0]">
            <HudUptime />
          </span>
        </div>
        <div className="mt-6 text-[33px] leading-none text-white">EDGE · LONDON</div>
        <div className="mt-2 text-[11px] text-[#85858f]">LAT 51.50 · LON -0.12 · 9 REGIONS · BUILD 4e0574a</div>
        <div className="mt-6 grid grid-cols-3 gap-4 text-[22px]">
          <div>
            <div className="text-[11px] text-[#85858f]">REQ/S</div>
            <div className="text-white">12,480</div>
          </div>
          <div>
            <div className="text-[11px] text-[#85858f]">P99</div>
            <div className="text-white">38ms</div>
          </div>
          <div>
            <div className="text-[11px] text-[#85858f]">ERR</div>
            <div className="text-[#ff6369]">0.02%</div>
          </div>
        </div>
        <pre className="mt-6 text-[11px] leading-[11px] text-[#2de3d0]">{`[${"█".repeat(18)}${"░".repeat(6)}] 75%  CACHE WARM`}</pre>
      </section>

      <section className="grid w-full max-w-180 gap-3 font-[family-name:var(--font-departure)]">
        {SIZES.map((s) => (
          <div key={s.label} className="flex items-baseline gap-4">
            <span className="w-28 shrink-0 font-mono text-xs text-muted-foreground">{s.label}</span>
            <span className={`${s.px} leading-none`}>The quick fox 0123456789</span>
          </div>
        ))}
        <div className="flex items-baseline gap-4">
          <span className="w-28 shrink-0 font-mono text-xs text-muted-foreground">ASCII ramp</span>
          <span className="text-[22px] leading-none whitespace-pre" data-glyphs={RAMP}>{RAMP}</span>
        </div>
        <div className="flex items-baseline gap-4">
          <span className="w-28 shrink-0 font-mono text-xs text-muted-foreground">Symbols</span>
          <span className="text-[22px] leading-none whitespace-pre" data-glyphs={BOX}>{BOX}</span>
        </div>
      </section>
    </main>
  )
}
