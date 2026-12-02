// The two pixel pictures, as cells on a grid centred on the knob (cell units, so
// 1 = `cellPitch` px). Read off the reference frames cell by cell.
// `tone` picks a colour token (see the --ptoggle-cell-* variables in globals.css)
// and `alpha` its strength.

export type Tone = "moon" | "shade" | "star" | "sun" | "ray"
export type Cell = { x: number; y: number; tone: Tone; alpha: number }

// The lit crescent, row by row from the top of a 13-cell disc: [first, last] lit x.
const crescent: [number, number][] = [
  [-2, -1], [-4, -2], [-5, -2], [-5, -3], [-6, -3], [-6, -3], [-6, -2],
  [-6, -1], [-6, 0], [-5, 5], [-5, 5], [-4, 4], [-2, 2],
]

// A crescent moon: the lit part of the disc, the rest as a dim checkerboard that
// fades towards the top right, and three stars set just off the grid.
function moon(): Cell[] {
  const cells: Cell[] = []
  crescent.forEach(([from, to], row) => {
    const y = row - 6
    const half = Math.floor(Math.sqrt(6.5 ** 2 - y * y))
    for (let x = -half; x <= half; x++) {
      if (x >= from && x <= to) cells.push({ x, y, tone: "moon", alpha: 1 })
      else if ((x + y) % 2 === 0)
        cells.push({ x, y, tone: "shade", alpha: Math.max(0.16, 0.4 - 0.02 * (x - y)) })
    }
  })
  const star = (x: number, y: number, arms: boolean) => {
    cells.push({ x, y, tone: "star", alpha: 1 })
    if (arms)
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]])
        cells.push({ x: x + dx, y: y + dy, tone: "star", alpha: 0.5 })
  }
  star(7.4, -6.7, true)
  star(3.4, -7.7, false)
  star(8.4, -2.7, false)
  return cells
}

// A sun: a 7 × 7 disc with its corners cut, three-cell rays straight out (a two-cell
// gap from the disc) and two-cell rays on the diagonals.
function sun(): Cell[] {
  const cells: Cell[] = []
  for (let y = -3; y <= 3; y++)
    for (let x = -3; x <= 3; x++)
      if (Math.abs(x) + Math.abs(y) < 6) cells.push({ x, y, tone: "sun", alpha: 1 })
  for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]])
    for (const s of [6, 7, 8])
      cells.push({ x: dx * s, y: dy * s, tone: "ray", alpha: s === 8 ? 0.8 : 1 })
  for (const [dx, dy] of [[1, 1], [-1, 1], [1, -1], [-1, -1]])
    for (const s of [4, 5])
      cells.push({ x: dx * s, y: dy * s, tone: "ray", alpha: s === 5 ? 0.8 : 1 })
  return cells
}

export const icons = { night: moon(), day: sun() }
