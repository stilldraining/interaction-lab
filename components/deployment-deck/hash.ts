// A small integer hash to [0, 1): the same value for the same inputs, so LED cells
// keep fixed thresholds and re-roll only when a time step changes. Copied from
// components/green-dot-terrain/noise.ts (pieces copy each other's code).
export function hash(...n: number[]) {
  let h = 2166136261
  for (const v of n) {
    h = Math.imul(h ^ (v | 0), 16777619)
    h ^= h >>> 13
  }
  h = Math.imul(h ^ (h >>> 16), 2246822507)
  return ((h ^ (h >>> 13)) >>> 0) / 4294967296
}
