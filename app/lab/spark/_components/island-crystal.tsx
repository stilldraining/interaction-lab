"use client"

import { Environment, Float, Lightformer, MeshTransmissionMaterial } from "@react-three/drei"

export type CrystalSettings = {
  ior: number
  thickness: number
  chromaticAberration: number
  roughness: number
  distortion: number
}

// A glass crystal floating just above the grass, from drei: <Float> bobs and
// turns it, and MeshTransmissionMaterial renders the scene behind it into a
// buffer and refracts that, so the splats should show through the glass.
// Glass needs something to reflect: a procedural <Environment> built from a
// few <Lightformer> panels (no HDR download), used for reflections only.
export function IslandCrystal({ settings }: { settings: CrystalSettings }) {
  return (
    <>
      <Environment resolution={64} background={false}>
        <Lightformer form="rect" intensity={3} position={[0, 3, 2]} scale={[4, 1, 1]} />
        <Lightformer form="rect" intensity={1.5} color="#7dffb2" position={[-3, 1, -1]} scale={[1, 3, 1]} />
        <Lightformer form="ring" intensity={2} color="#ff9ad0" position={[3, 2, -2]} scale={1.5} />
      </Environment>
      <Float speed={1.6} rotationIntensity={0.8} floatIntensity={0.6} floatingRange={[-0.03, 0.05]}>
        <mesh position={[0.15, 0.36, 0.35]} scale={0.2}>
          <octahedronGeometry args={[1, 0]} />
          <MeshTransmissionMaterial
            samples={6}
            resolution={256}
            transmission={1}
            backside
            backsideThickness={0.4}
            color="#eafff6"
            {...settings}
          />
        </mesh>
      </Float>
    </>
  )
}
