// A stable hash of integers to [0, 1), for the butterfly's per-cell randomness.
// Copied exactly from components/green-dot-terrain/noise.ts, so the terrain can
// change without changing the butterfly: pieces never use each other's code.
export function hash(...n: number[]) {
  let h = 2166136261
  for (const v of n) {
    h = Math.imul(h ^ (v | 0), 16777619)
    h ^= h >>> 13
  }
  h = Math.imul(h ^ (h >>> 16), 2246822507)
  return ((h ^ (h >>> 13)) >>> 0) / 4294967296
}
