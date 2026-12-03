import { GlyphField } from "@/components/lab-vendor/yiui/compare/glyph-field"
import type { CSSProperties } from "react"

const V = "#3c128d"
const P = "#ff15a1"
const T = "#00b08e"
// 10 violet : 2 pink : 2 teal  ~ 71 / 14 / 14
const TONES = [V, V, V, V, V, V, V, V, V, V, P, P, T, T]

const ground: CSSProperties = {
  backgroundColor: "#06010d",
  backgroundImage:
    "repeating-linear-gradient(45deg, #201050 0 1px, transparent 1px 6px)",
  ["--muted" as string]: "transparent",
}

export default function Page() {
  return (
    <div className="fixed inset-0 overflow-hidden" style={{ width: 1080, height: 1350 }}>
      <GlyphField
        className="h-[1350px] w-[1080px] rounded-none"
        style={ground}
        glyphs="■■■□▣◩▧◧⌜⌝⌞⌟╱╱▪·"
        tone={TONES}
        density={0.21}
        fontSize={17.5}
        speed={1}
        fade="none"
      />
    </div>
  )
}
