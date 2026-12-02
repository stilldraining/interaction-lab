"use client"

import { Canvas, useFrame, useThree } from "@react-three/fiber"
import { SparkRenderer } from "@sparkjsdev/spark"
import { useEffect, useMemo, useRef } from "react"

import { buildIsland } from "./island-build"
import { createPixelPost } from "./pixel-post"
import type { PostMode } from "./post-modes"

export type IslandStats = { splats: number; buildMs: number; frameMs: number }

// Spark inside React Three Fiber. Spark's objects are plain three.js objects,
// so they go in with <primitive>; R3F owns the renderer, camera and loop.
function Island({ onStats, pulseKey }: { onStats: (s: IslandStats) => void; pulseKey: number }) {
  const gl = useThree((s) => s.gl)

  // Spark needs one SparkRenderer in the scene, made from R3F's WebGLRenderer.
  const spark = useMemo(() => new SparkRenderer({ renderer: gl }), [gl])
  const island = useMemo(() => buildIsland(0.022), [])

  useEffect(
    () => () => {
      island.dispose()
      spark.dispose()
    },
    [island, spark],
  )

  const pulseAt = useRef(-99)
  const clock = useRef(0)
  useEffect(() => {
    if (pulseKey > 0) pulseAt.current = clock.current
  }, [pulseKey])

  const frames = useRef<number[]>([])
  useFrame((state, delta) => {
    clock.current = state.clock.elapsedTime
    island.tick(clock.current, clock.current - pulseAt.current)

    // Slow orbit.
    const a = clock.current * 0.15
    state.camera.position.set(Math.sin(a) * 2.6, 1.25, Math.cos(a) * 2.6)
    state.camera.lookAt(0, -0.15, 0)

    const f = frames.current
    f.push(delta * 1000)
    if (f.length === 120) {
      const sorted = [...f].sort((x, y) => x - y)
      onStats({ splats: island.count, buildMs: island.buildMs, frameMs: sorted[60] })
      f.length = 0
    }
  })

  return (
    <>
      <primitive object={spark} />
      <primitive object={island.mesh} />
    </>
  )
}

// Takes over R3F's render (useFrame priority 1) and draws through the
// postprocessing composer with a colour-depth pass.
function PixelPost({ mode }: { mode: Exclude<PostMode, "off"> }) {
  const gl = useThree((s) => s.gl)
  const scene = useThree((s) => s.scene)
  const camera = useThree((s) => s.camera)
  const size = useThree((s) => s.size)
  const dpr = useThree((s) => s.viewport.dpr)
  const post = useMemo(() => createPixelPost(gl, scene, camera, mode), [gl, scene, camera, mode])

  useEffect(() => post.setSize(size.width, size.height), [post, size.width, size.height, dpr])
  useEffect(() => () => post.dispose(), [post])
  useFrame((_, delta) => post.render(delta), 1)
  return null
}

export default function IslandScene({
  pixelRatio,
  post,
  pulseKey,
  onPulse,
  onStats,
}: {
  pixelRatio: number
  post: PostMode
  pulseKey: number
  onPulse: () => void
  onStats: (s: IslandStats) => void
}) {
  return (
    <Canvas
      dpr={pixelRatio}
      // Opaque: Spark leaves alpha below 1 in render targets (see pixel-post.ts).
      gl={{ antialias: false, alpha: false }}
      camera={{ fov: 40, near: 0.05, far: 50, position: [0, 1.25, 2.6] }}
      onPointerDown={onPulse}
      className="size-full cursor-pointer [image-rendering:pixelated]"
      aria-label="Floating island made of splats"
      role="img"
    >
      <color attach="background" args={["#0c0d12"]} />
      <Island onStats={onStats} pulseKey={pulseKey} />
      {post !== "off" && <PixelPost mode={post} />}
    </Canvas>
  )
}
