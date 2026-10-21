// 3D simplex noise (after Stefan Gustavson's public-domain reference), returning
// roughly -1..1. Seeded so each field is repeatable.

const grad3 = [
  [1, 1, 0],
  [-1, 1, 0],
  [1, -1, 0],
  [-1, -1, 0],
  [1, 0, 1],
  [-1, 0, 1],
  [1, 0, -1],
  [-1, 0, -1],
  [0, 1, 1],
  [0, -1, 1],
  [0, 1, -1],
  [0, -1, -1],
]

export function createNoise3D(seed = 1) {
  // A shuffled permutation table from a small LCG.
  const p = new Uint8Array(256).map((_, i) => i)
  let s = seed >>> 0 || 1
  for (let i = 255; i > 0; i--) {
    s = (s * 1664525 + 1013904223) >>> 0
    const j = s % (i + 1)
    ;[p[i], p[j]] = [p[j], p[i]]
  }
  const perm = new Uint8Array(512)
  for (let i = 0; i < 512; i++) perm[i] = p[i & 255]

  const F3 = 1 / 3
  const G3 = 1 / 6
  const dot = (g: number[], x: number, y: number, z: number) =>
    g[0] * x + g[1] * y + g[2] * z

  return (xin: number, yin: number, zin: number) => {
    const sk = (xin + yin + zin) * F3
    const i = Math.floor(xin + sk)
    const j = Math.floor(yin + sk)
    const k = Math.floor(zin + sk)
    const t = (i + j + k) * G3
    const x0 = xin - (i - t)
    const y0 = yin - (j - t)
    const z0 = zin - (k - t)
    let i1, j1, k1, i2, j2, k2
    if (x0 >= y0) {
      if (y0 >= z0) [i1, j1, k1, i2, j2, k2] = [1, 0, 0, 1, 1, 0]
      else if (x0 >= z0) [i1, j1, k1, i2, j2, k2] = [1, 0, 0, 1, 0, 1]
      else [i1, j1, k1, i2, j2, k2] = [0, 0, 1, 1, 0, 1]
    } else {
      if (y0 < z0) [i1, j1, k1, i2, j2, k2] = [0, 0, 1, 0, 1, 1]
      else if (x0 < z0) [i1, j1, k1, i2, j2, k2] = [0, 1, 0, 0, 1, 1]
      else [i1, j1, k1, i2, j2, k2] = [0, 1, 0, 1, 1, 0]
    }
    const x1 = x0 - i1 + G3,
      y1 = y0 - j1 + G3,
      z1 = z0 - k1 + G3
    const x2 = x0 - i2 + 2 * G3,
      y2 = y0 - j2 + 2 * G3,
      z2 = z0 - k2 + 2 * G3
    const x3 = x0 - 1 + 3 * G3,
      y3 = y0 - 1 + 3 * G3,
      z3 = z0 - 1 + 3 * G3
    const ii = i & 255,
      jj = j & 255,
      kk = k & 255
    const corner = (x: number, y: number, z: number, g: number) => {
      const tt = 0.6 - x * x - y * y - z * z
      return tt < 0 ? 0 : tt ** 4 * dot(grad3[g % 12], x, y, z)
    }
    const n0 = corner(x0, y0, z0, perm[ii + perm[jj + perm[kk]]])
    const n1 = corner(x1, y1, z1, perm[ii + i1 + perm[jj + j1 + perm[kk + k1]]])
    const n2 = corner(x2, y2, z2, perm[ii + i2 + perm[jj + j2 + perm[kk + k2]]])
    const n3 = corner(x3, y3, z3, perm[ii + 1 + perm[jj + 1 + perm[kk + 1]]])
    return 32 * (n0 + n1 + n2 + n3)
  }
}
