"use client";

import { DitherField } from "@/components/lab-vendor/dotgrain/compare-glyph/ui/dither-field";
import { DitherProvider } from "@/components/lab-vendor/dotgrain/compare-glyph/lib/provider";

// dotgrain's ASCII mode picks one ramp character per cell from a field value, and a palette band
// from the same value. So the "web" is a band-pass on its noise field: only some ramp slots hold a glyph.
// 30 slots: thirds 0-9 violet, 10-19 pink, 20-29 teal. Glyph order cycles within each lit run.
const G = ["■", "▣", "┗", "╱", "▨", "▪", "□", "┏", "╲", "·"];
const slot = (lit: number[], from: number) => {
  const out = Array(10).fill(" ");
  lit.forEach((i, k) => (out[i] = G[(k + from) % G.length]));
  return out;
};
const RAMP = [
  ...slot([2, 3, 4, 5, 6, 7], 0),
  ...slot([4, 5], 3),
  ...slot([4, 5], 7),
].join("");

export default function Page() {
  return (
    <div
      className="fixed top-0 left-0 h-[1350px] w-[1080px] overflow-hidden bg-[#06010d]"
      style={{
        backgroundImage:
          "repeating-linear-gradient(45deg, transparent 0 4.2px, #201050 4.2px 5.6px)",
      }}
    >
      {/* the library's cells are 0.6 as wide as tall; stretch them back to square 21 px cells */}
      <div className="absolute top-0 left-0 h-[1365px] w-[655.2px] origin-top-left scale-x-[1.6667] mix-blend-lighten">
        <DitherProvider font='"Courier New", monospace'>
          <DitherField
            className="h-full w-full"
            mode="ascii"
            cell={21}
            palette={["#06010d", "#3c128d", "#ff15a1", "#00b08e"]}
            glyphs={RAMP}
            field="noise"
            params={{ scale: 5 }}
            speed={0.6}
            contrast={4}
            threshold={0.5}
            interactive={false}
          />
        </DitherProvider>
      </div>
    </div>
  );
}
