"use client"

import { useEffect, useMemo, useRef } from "react"
import { ShaderMount } from "@paper-design/shaders-react"
import type { PaperShaderElement } from "@paper-design/shaders"

import { terrainShader } from "./terrain-shader"

export function Terrain() {
  const ref = useRef<PaperShaderElement>(null)
  const uniforms = useMemo(() => ({ u_t: 0, u_thr: 0.45, u_sea: 0.49 }), [])

  useEffect(() => {
    const t0 = performance.now()
    let raf = 0
    const tick = () => {
      ref.current?.paperShaderMount?.setUniforms({ u_t: (performance.now() - t0) / 1000 })
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  return (
    <div className="fixed top-0 left-0 h-[1350px] w-[1080px] bg-[#022512]">
      <ShaderMount
        ref={ref}
        fragmentShader={terrainShader}
        uniforms={uniforms}
        speed={0}
        minPixelRatio={1}
        maxPixelCount={4000000}
        className="absolute inset-0"
      />
    </div>
  )
}
