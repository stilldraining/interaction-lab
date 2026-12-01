// The two pixel pictures, as cells on a grid centred on 0,0 (cell units).
// `tone` picks a colour token (see the --ptoggle-cell-* variables in globals.css)
// and `alpha` its strength.

export type Tone = "moon" | "shade" | "star" | "sun" | "ray"
export type Cell = { x: number; y: number; tone: Tone; alpha: number }

// A crescent: the lit part of a disc, the shadowed rest as a dim checkerboard,
// and two small stars to the top right.
function moon(): Cell[] {
  const cells: Cell[] = []
  const r = 6.2
  for (let y = -6; y <= 6; y++) {
    for (let x = -6; x <= 6; x++) {
      if (Math.hypot(x, y) > r) continue
      const shadowed = Math.hypot(x - 3.2, y + 2.4) < 5.6
      if (!shadowed) cells.push({ x: x - 1, y: y + 1, tone: "moon", alpha: 1 })
      else if ((x + y) % 2 === 0) cells.push({ x: x - 1, y: y + 1, tone: "shade", alpha: 0.32 })
    }
  }
  const star = (cx: number, cy: number, big: boolean) => {
    cells.push({ x: cx, y: cy, tone: "star", alpha: 1 })
    if (big)
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]])
        cells.push({ x: cx + dx, y: cy + dy, tone: "star", alpha: 0.45 })
  }
  star(6, -6, true)
  star(3, -7, false)
  star(7, -2, false)
  return cells
}

// A solid disc with eight short rays: three cells straight out, two on the diagonals.
function sun(): Cell[] {
  const cells: Cell[] = []
  for (let y = -3; y <= 3; y++)
    for (let x = -3; x <= 3; x++)
      if (Math.hypot(x, y) <= 3.4) cells.push({ x, y, tone: "sun", alpha: 1 })
  for (let k = 0; k < 8; k++) {
    const a = (k * Math.PI) / 4
    const diagonal = k % 2 === 1
    const steps = diagonal ? [4, 5] : [5, 6, 7]
    for (const s of steps) {
      const d = diagonal ? s / Math.SQRT2 : s
      cells.push({
        x: Math.round(Math.cos(a) * d),
        y: Math.round(Math.sin(a) * d),
        tone: "ray",
        alpha: s === steps[0] ? 0.75 : 1,
      })
    }
  }
  return cells
}

export const icons = { night: moon(), day: sun() }
