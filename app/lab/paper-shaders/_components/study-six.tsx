import { Dithering, NeuroNoise, Voronoi } from "@paper-design/shaders-react"

// Atlas study 6 (dakshpixelup's deep-tech art direction): how close Paper's
// stock shaders get to each of the three looks, with no custom code.
// Deliberately a Server Component, to test whether Paper renders from one.
const looks = [
  {
    name: "Green: threshold dot field",
    shader: "Dithering · simplex · 4×4",
    node: (
      <Dithering
        className="size-full"
        colorBack="#03110a"
        colorFront="#59f08a"
        shape="simplex"
        type="4x4"
        size={3}
        scale={0.7}
        speed={0.35}
      />
    ),
  },
  {
    name: "Violet: scatter along cell edges",
    shader: "Voronoi · edges lit",
    node: (
      <Voronoi
        className="size-full"
        // Dark cells, coloured edges: the cell walls stand in for the flow lines.
        colors={["#0b0614", "#140a26"]}
        colorGap="#ff5fc8"
        colorGlow="#2de3d0"
        stepsPerColor={1}
        distortion={0.45}
        gap={0.012}
        glow={0.35}
        scale={0.4}
        speed={0.25}
      />
    ),
  },
  {
    name: "Orange: lattice walkers",
    shader: "NeuroNoise (nearest stock match)",
    node: (
      <NeuroNoise
        className="size-full"
        colorBack="#0d0602"
        colorMid="#ff6a00"
        colorFront="#ffe8d1"
        brightness={0.08}
        contrast={0.35}
        scale={1.2}
        speed={0.6}
      />
    ),
  },
]

export function StudySix() {
  return (
    <div className="grid w-full max-w-4xl grid-cols-1 gap-4 sm:grid-cols-3">
      {looks.map((look) => (
        <figure key={look.name} className="flex flex-col gap-2">
          <div className="aspect-square overflow-hidden rounded-xl border border-wipe-line">{look.node}</div>
          <figcaption className="flex flex-col text-xs">
            <span className="text-wipe-ink">{look.name}</span>
            <span className="font-mono text-wipe-muted">{look.shader}</span>
          </figcaption>
        </figure>
      ))}
    </div>
  )
}
