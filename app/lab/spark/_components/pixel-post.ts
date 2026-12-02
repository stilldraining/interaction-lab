import { ColorDepthEffect, Effect, EffectComposer, EffectPass, RenderPass } from "postprocessing"
import { HalfFloatType, Uniform, type Camera, type Scene, type WebGLRenderer } from "three"

import type { PostMode } from "./post-modes"

// pmndrs postprocessing, used directly (no @react-three/postprocessing):
// render the scene, then quantise colour so splat blending can't smooth the
// baked toon bands back into gradients.
//
// Stock ColorDepthEffect quantises in linear light, before the final sRGB
// encode, so dark colours collapse to black and hues shift. SrgbPosterize
// quantises in sRGB instead, optionally with a 4×4 Bayer dither.
//
// The canvas must be opaque (gl alpha: false, see island-scene.tsx): Spark's
// splat blending leaves alpha below 1 in the composer's buffer, and a
// transparent canvas then lets the page show through, darkening everything.

const posterize = /* glsl */ `
uniform float levels;
uniform float dither;

float bayer4(vec2 p) {
  int x = int(mod(p.x, 4.0));
  int y = int(mod(p.y, 4.0));
  int i = x + y * 4;
  float m[16] = float[16](0.0, 8.0, 2.0, 10.0, 12.0, 4.0, 14.0, 6.0, 3.0, 11.0, 1.0, 9.0, 15.0, 7.0, 13.0, 5.0);
  return (m[i] + 0.5) / 16.0 - 0.5;
}

// Exact sRGB curves; a plain 2.2 power lifts near-black by a whole level.
vec3 toSrgb(vec3 c) {
  return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(vec3(0.0031308), c));
}
vec3 toLinear(vec3 c) {
  return mix(c / 12.92, pow((c + 0.055) / 1.055, vec3(2.4)), step(vec3(0.04045), c));
}

void mainImage(const in vec4 inputColor, const in vec2 uv, out vec4 outputColor) {
  vec3 s = toSrgb(max(inputColor.rgb, vec3(0.0)));
  s += dither * bayer4(gl_FragCoord.xy) / levels;
  s = floor(s * levels + 0.5) / levels;
  outputColor = vec4(toLinear(clamp(s, 0.0, 1.0)), inputColor.a);
}
`

class SrgbPosterizeEffect extends Effect {
  constructor(levels: number, dither: boolean) {
    super("SrgbPosterizeEffect", posterize, {
      uniforms: new Map<string, Uniform>([
        ["levels", new Uniform(levels)],
        ["dither", new Uniform(dither ? 1 : 0)],
      ]),
    })
  }
}

function effectFor(mode: Exclude<PostMode, "off">) {
  if (mode === "depth") return new ColorDepthEffect({ bits: 12 }) // 3 bits a channel: 8 levels, in linear
  if (mode === "srgb") return new SrgbPosterizeEffect(7, false) // 8 levels a channel, in sRGB
  return new SrgbPosterizeEffect(4, true) // 5 levels a channel, dithered
}

export function createPixelPost(gl: WebGLRenderer, scene: Scene, camera: Camera, mode: Exclude<PostMode, "off">) {
  const composer = new EffectComposer(gl, { frameBufferType: HalfFloatType })
  composer.addPass(new RenderPass(scene, camera))
  composer.addPass(new EffectPass(camera, effectFor(mode)))

  return {
    render(delta: number) {
      composer.render(delta)
    },
    setSize(width: number, height: number) {
      composer.setSize(width, height, false) // R3F owns the canvas style
    },
    dispose() {
      composer.dispose()
    },
  }
}
