---
name: three.quarks
use_it_for: Spark bursts, embers and drifting fireflies inside a 3D scene
category: [Particle effects, 3D and splats]
tags: [particles, glow, confetti, smoke, simulated, three.js]
tried: yes
made_with: []
link: "https://quarks.art"
price: Free
---

# three.quarks

## What it is

A VFX particle system for three.js by Alchemist0823 (Yinge Wang), with a visual editor at quarks.art. From 0.18 it's split into `quarks.core` (renderer-agnostic logic) and `three.quarks` (three.js rendering, which also re-exports everything from the core). There's a WebGPU build too (`three.quarks.webgpu.esm.js`). It needs three 0.182 or newer.

Source: https://github.com/Alchemist0823/three.quarks · MIT

## How to recognise it

- **On screen** (seen): game-style particle effects inside a 3D scene: sparks, embers, bursts and drifting motes, often additive and glowing.
- **Gives it away** (seen): particles that live in 3D depth around objects, with bursts that obey gravity and fade over their lifetime.
- **Our frames** (seen): the sparks rising from the splat island in `/lab/spark`.

## What it can do, and what it can't

**How it fits together** (seen, in our trial):
- One `BatchedRenderer` (an Object3D) draws every system; call `batch.update(delta)` each frame.
- Each `ParticleSystem` has an `emitter` (an Object3D) that you position, rotate and add to the scene. In R3F that means `<primitive object={batch} />` plus `<primitive object={system.emitter} />`.
- The system takes an emitter shape (`ConeEmitter`, `CircleEmitter`, `SphereEmitter`, `GridEmitter`, mesh surface and more), and generators (`ConstantValue`, `IntervalValue`, `ColorRange`, `Gradient`, `PiecewiseBezier`).
- Bursts go in `emissionBursts`, a steady flow in `emissionOverTime`, and behaviours in an array: `ApplyForce`, `GravityForce`, `Noise`, `TurbulenceField`, `ColorOverLife`, `SizeOverLife`, `OrbitOverLife`, `EmitSubParticleSystem` and others.
- Playback: `play()`, `stop()`, `restart()`.

**Traps** (seen):
- **Its own vectors.** `quarks.core` has its own `Vector3` and `Vector4`. Generators and behaviours need those, imported from `three.quarks`; passing three's vectors fails to typecheck. Emitters are still ordinary three Object3Ds.
- **Emitter orientation.** Cone emitters fire along +Z, and circle emitters lie in the XY plane. Rotate the emitter (`rotation.x = -Math.PI / 2`) to fire upward or lie flat.
- **A loose dependency.** three.quarks lists `quarks.core: "*"`; pin it directly as we did.

**Results** (seen):
- **It works alongside Spark splats,** drei's transmission crystal and our postprocessing sRGB posterise pass. With the posterise pass on, the burst comes out as pixel specks.
- **The whole island scene was quick:** with the pane visible, the median frame interval was 2.0 ms (about 500 fps, not capped to the display). That covers 30k splats, the crystal's extra render, both particle systems and the post pass, on an RTX 5090.
- **Looks:** a burst of 90 particles reads well. The fireflies (7 a second, 0.015–0.03 in size) are visible but subtle against the bright grass.
- **Where it fits:** particles inside a 3D scene (sparks, embers, dust, magic and impact bursts). Prefer it to hand-rolled `Points`. For particles over a page rather than in a 3D scene, use [tsParticles](tsparticles.md) or our canvas 2D parts.

**From its site** (read): design a complex effect in the quarks.art editor, then load its JSON.

**Not tried:** the quarks.art editor and its JSON loader (`QuarksLoader`), trails, mesh particles, and the WebGPU build.

## What we tried

### 2026-12-02: Sparks and fireflies on the splat island

- **Version:** 0.18.0, with three 0.187.0, R3F 9.8.2, Spark 2.4.0 and postprocessing 6.39.6.
- **Install:** `npm i -E three.quarks@0.18.0 quarks.core@0.18.0`.
- **Path:** `app/lab/spark/_components/island-sparks.ts`, on the [Spark](spark.md) splat island.
- **Sparks:**
  - A cone at the island's core throws 90 glowing additive billboards upward on every pulse ("Send pulse" or a click).
  - `ApplyForce` pulls them back down, and they fade (`ColorOverLife`) and shrink (`SizeOverLife`).
- **Fireflies:**
  - A flat circle emitter over the grass trickles dim green-gold points, drifting with `Noise` and fading in and out.
  - They're toggled from the [Leva](leva.md) panel.
- **Built like the rest of the island:** created once in a plain module (a canvas-made soft-dot texture, one material, one `BatchedRenderer`), with `tick(delta)`, `burst()` and `setFireflies(on)` methods called from R3F.
- **What we saw:** a 2.0 ms median frame interval for the whole scene.
- **What bit us:** its own vector classes, emitter orientation, and the loose `quarks.core` dependency (see Traps above).
