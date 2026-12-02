import { textCells } from "@/components/lab-vendor/doto-ui/dotfont"

// Doto UI's dot font (MIT): each character is a 5x7 grid of lit cells. We draw
// lit cells as dots and unlit ones faintly, like a Nothing OS matrix.
export function DotText({ text, cell = 6, className }: { text: string; cell?: number; className?: string }) {
  const { cells, cols } = textCells(text)
  const lit = new Set(cells.map(([c, r]) => `${c},${r}`))
  const w = cols * cell
  const h = 7 * cell
  const dots = []
  for (let c = 0; c < cols; c++) {
    for (let r = 0; r < 7; r++) {
      const on = lit.has(`${c},${r}`)
      dots.push(
        <circle key={`${c}-${r}`} cx={c * cell + cell / 2} cy={r * cell + cell / 2} r={cell * 0.36} fill="currentColor" opacity={on ? 1 : 0.08} />,
      )
    }
  }
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className={className} role="img" aria-label={text}>
      {dots}
    </svg>
  )
}
