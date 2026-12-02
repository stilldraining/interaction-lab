// A floating island described as a signed distance function, sampled into flat
// disc splats with lighting baked into their colour (Spark doesn't light
// splats). Pure maths and three.js types; no rendering.
//
// SDF formulas after Inigo Quilez (iquilezles.org/articles/distfunctions).

import { Color, Quaternion, Vector3 } from "three"

export type Splat = {
  center: Vector3
  scales: Vector3
  quaternion: Quaternion
  opacity: number
  color: Color
}

const TOP = 0.12 // the flat grassy top sits at this height

function smin(a: number, b: number, k: number) {
  const h = Math.max(k - Math.abs(a - b), 0) / k
  return Math.min(a, b) - h * h * k * 0.25
}

// Ellipsoid, approximate distance (IQ's bound).
function sdEllipsoid(x: number, y: number, z: number, rx: number, ry: number, rz: number) {
  const k0 = Math.hypot(x / rx, y / ry, z / rz)
  const k1 = Math.hypot(x / (rx * rx), y / (ry * ry), z / (rz * rz))
  return (k0 * (k0 - 1)) / k1
}

function sdSphere(x: number, y: number, z: number, r: number) {
  return Math.hypot(x, y, z) - r
}

// The island: a squashed body that tapers to a point underneath, a flat top,
// and two boulders sitting on it.
function ground(x: number, y: number, z: number) {
  const body = sdEllipsoid(x, y + 0.05, z, 1.0, 0.42, 0.9)
  const root = sdEllipsoid(x * 1.1, y + 0.55, z * 1.1, 0.45, 0.6, 0.45)
  return Math.max(smin(body, root, 0.35), y - TOP) // slice the top flat
}

function rocks(x: number, y: number, z: number) {
  const a = sdSphere(x - 0.42, y - TOP - 0.06, z + 0.18, 0.15)
  const b = sdSphere(x + 0.25, y - TOP - 0.03, z - 0.38, 0.1)
  return Math.min(a, b)
}

export function island(x: number, y: number, z: number) {
  return smin(ground(x, y, z), rocks(x, y, z), 0.06)
}

function normal(x: number, y: number, z: number, out: Vector3) {
  const e = 0.002
  return out
    .set(
      island(x + e, y, z) - island(x - e, y, z),
      island(x, y + e, z) - island(x, y - e, z),
      island(x, y, z + e) - island(x, y, z - e),
    )
    .normalize()
}

// Palette, dark to light, per material. Lighting picks a band.
const GRASS = ["#1f4d2b", "#2f7a3a", "#56a84a", "#9bd36a"].map((c) => new Color(c))
const SOIL = ["#2a1b16", "#4a2f22", "#6e4a30", "#94683f"].map((c) => new Color(c))
const ROCK = ["#2b2d33", "#4a4e57", "#727782", "#a3a8b1"].map((c) => new Color(c))
const LIGHT = new Vector3(0.5, 0.9, 0.35).normalize()

function band(n: Vector3, ao: number) {
  const lit = (0.35 + 0.75 * Math.max(0, n.dot(LIGHT))) * ao
  return Math.min(3, Math.max(0, Math.floor(lit * 3.2)))
}

// Cheap ambient occlusion: how open the space is a little way along the normal.
function occlusion(p: Vector3, n: Vector3) {
  let occ = 0
  for (let i = 1; i <= 3; i++) {
    const h = 0.04 * i
    occ += (h - island(p.x + n.x * h, p.y + n.y * h, p.z + n.z * h)) / i
  }
  return Math.min(1, Math.max(0.55, 1 - occ * 2.5))
}

// Deterministic noise so the island is the same on every load.
function rand(i: number) {
  const s = Math.sin(i * 127.1 + 311.7) * 43758.5453
  return s - Math.floor(s)
}

const Z = new Vector3(0, 0, 1)

export function sampleIsland(spacing = 0.03) {
  const splats: Splat[] = []
  const seen = new Set<string>()
  const n = new Vector3()
  const p = new Vector3()
  const r = spacing * 0.8
  let seed = 0

  for (let x = -1.15; x <= 1.15; x += spacing) {
    for (let y = -1.2; y <= 0.4; y += spacing) {
      for (let z = -1.05; z <= 1.05; z += spacing) {
        if (Math.abs(island(x, y, z)) > spacing) continue
        // Pull the cell centre onto the surface.
        p.set(x, y, z)
        for (let k = 0; k < 4; k++) {
          const d = island(p.x, p.y, p.z)
          normal(p.x, p.y, p.z, n)
          p.addScaledVector(n, -d)
        }
        // Thin out duplicates with a spatial hash.
        const key = `${Math.round(p.x / (spacing * 0.7))},${Math.round(p.y / (spacing * 0.7))},${Math.round(p.z / (spacing * 0.7))}`
        if (seen.has(key)) continue
        seen.add(key)
        normal(p.x, p.y, p.z, n)

        const rock = rocks(p.x, p.y, p.z) < ground(p.x, p.y, p.z)
        const onTop = !rock && n.y > 0.75 && p.y > TOP - 0.02
        const palette = onTop ? GRASS : rock ? ROCK : SOIL
        const ao = occlusion(p, n)
        // Soil gets darker towards the root.
        const depthShade = onTop || rock ? 0 : p.y < -0.35 ? 1 : 0
        const color = palette[Math.max(0, band(n, ao) - depthShade)].clone()

        splats.push({
          center: p.clone(),
          scales: new Vector3(r, r, r * 0.15),
          quaternion: new Quaternion().setFromUnitVectors(Z, n),
          opacity: 1,
          color,
        })

        // Grass tufts: short stacks of thin upright splats on the top.
        if (onTop && rand(seed++) < 0.22) {
          const height = 3 + Math.floor(rand(seed++) * 4)
          for (let k = 1; k <= height; k++) {
            const lean = (rand(seed++) - 0.5) * 0.01 * k
            splats.push({
              center: new Vector3(p.x + lean, p.y + k * r * 0.9, p.z + lean),
              scales: new Vector3(r * 0.3, r * 0.6, r * 0.3),
              quaternion: new Quaternion(),
              opacity: 1,
              color: GRASS[Math.min(3, 1 + Math.floor((k / height) * 3))].clone(),
            })
          }
        }
      }
    }
  }
  return splats
}
