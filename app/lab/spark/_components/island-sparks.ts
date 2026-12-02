import { AdditiveBlending, CanvasTexture, MeshBasicMaterial } from "three"
import {
  ApplyForce,
  BatchedRenderer,
  CircleEmitter,
  ColorOverLife,
  ColorRange,
  ConeEmitter,
  ConstantValue,
  Gradient,
  IntervalValue,
  Noise,
  ParticleSystem,
  RenderMode,
  SizeOverLife,
  PiecewiseBezier,
  Bezier,
  // quarks.core (0.18) has its own vector classes, separate from three's, for
  // generators and behaviours; emitters themselves are ordinary three Object3Ds.
  Vector3,
  Vector4,
} from "three.quarks"

// three.quarks (by Alchemist0823) VFX for the splat island, built once outside
// React like the island itself:
// - sparks: a burst of glowing points thrown up from the core on every pulse,
//   pulled back down, fading and shrinking;
// - fireflies: a slow trickle of dim green-gold points drifting over the grass.
// One BatchedRenderer draws both; call tick(delta) every frame.

function dotTexture() {
  const size = 64
  const canvas = document.createElement("canvas")
  canvas.width = canvas.height = size
  const ctx = canvas.getContext("2d")!
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2)
  g.addColorStop(0, "rgba(255,255,255,1)")
  g.addColorStop(0.3, "rgba(255,255,255,0.6)")
  g.addColorStop(1, "rgba(255,255,255,0)")
  ctx.fillStyle = g
  ctx.fillRect(0, 0, size, size)
  return new CanvasTexture(canvas)
}

const fadeOut = (r: number, g: number, b: number) =>
  new Gradient(
    [
      [new Vector3(r, g, b), 0],
      [new Vector3(r, g, b), 1],
    ],
    [
      [1, 0],
      [0.9, 0.6],
      [0, 1],
    ],
  )

export function createIslandSparks() {
  const texture = dotTexture()
  const material = new MeshBasicMaterial({
    map: texture,
    blending: AdditiveBlending,
    transparent: true,
    depthWrite: false,
  })
  const batch = new BatchedRenderer()

  const sparks = new ParticleSystem({
    looping: false,
    autoDestroy: false,
    duration: 0.3,
    shape: new ConeEmitter({ radius: 0.06, angle: 0.45, thickness: 1 }),
    startLife: new IntervalValue(0.7, 1.4),
    startSpeed: new IntervalValue(0.9, 1.9),
    startSize: new IntervalValue(0.025, 0.06),
    startColor: new ColorRange(new Vector4(0.6, 1, 0.7, 1), new Vector4(1, 1, 1, 1)),
    emissionOverTime: new ConstantValue(0),
    emissionBursts: [{ time: 0, count: new ConstantValue(90), cycle: 1, interval: 0.01, probability: 1 }],
    behaviors: [
      new ApplyForce(new Vector3(0, -1, 0), new ConstantValue(2.2)),
      new ColorOverLife(fadeOut(0.55, 1, 0.65)),
      new SizeOverLife(new PiecewiseBezier([[new Bezier(1, 0.9, 0.5, 0), 0]])),
    ],
    material,
    renderMode: RenderMode.BillBoard,
    worldSpace: true,
  })
  // Cones emit along +Z; point this one up out of the island's core.
  sparks.emitter.rotation.x = -Math.PI / 2
  sparks.emitter.position.set(0, 0.14, 0)
  sparks.stop()
  batch.addSystem(sparks)

  const fireflies = new ParticleSystem({
    looping: true,
    prewarm: true,
    duration: 4,
    shape: new CircleEmitter({ radius: 0.85, thickness: 1 }),
    startLife: new IntervalValue(3, 5),
    startSpeed: new IntervalValue(0.01, 0.05),
    startSize: new IntervalValue(0.015, 0.03),
    startColor: new ColorRange(new Vector4(0.8, 1, 0.4, 0.8), new Vector4(1, 0.85, 0.4, 0.8)),
    emissionOverTime: new ConstantValue(7),
    behaviors: [
      new Noise(new ConstantValue(0.6), new ConstantValue(0.08)),
      new ColorOverLife(
        new Gradient(
          [
            [new Vector3(1, 1, 0.6), 0],
            [new Vector3(1, 1, 0.6), 1],
          ],
          [
            [0, 0],
            [1, 0.3],
            [1, 0.7],
            [0, 1],
          ],
        ),
      ),
    ],
    material,
    renderMode: RenderMode.BillBoard,
    worldSpace: true,
  })
  // Circle emitters lie in the XY plane; lay this one flat over the grass.
  fireflies.emitter.rotation.x = -Math.PI / 2
  fireflies.emitter.position.set(0, 0.28, 0)
  batch.addSystem(fireflies)

  return {
    batch,
    emitters: [sparks.emitter, fireflies.emitter],
    tick: (delta: number) => batch.update(delta),
    burst: () => sparks.restart(),
    setFireflies: (on: boolean) => (on ? fireflies.play() : fireflies.stop()),
    dispose: () => {
      material.dispose()
      texture.dispose()
    },
  }
}
