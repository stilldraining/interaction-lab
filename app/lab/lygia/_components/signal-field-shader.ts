// Our fragment shader for Paper's ShaderMount, built from lygia functions.
// The #include lines are resolved on the server (resolve-lygia.ts) before the
// source reaches the browser. Paper supplies u_time and u_resolution.
//
// The field: lygia's simplex fbm, domain-warped twice (Inigo Quilez's warp),
// coloured with lygia's cosine palette. A drifting lygia voronoi lattice gives
// the teal nodes, the pointer magnifies and calms the field like a lens, and
// lygia's Bayer dither can quantise the result to a few levels per channel.
export const signalFieldSource = /* glsl */ `#version 300 es
precision highp float;

uniform float u_time;
uniform mediump vec2 u_resolution;
uniform vec2 u_pointer;   // 0..1 across the card, y down
uniform float u_pull;     // 0..1, how hard the pointer lens pulls
uniform float u_dither;   // 0 = smooth, 1 = Bayer dithered
uniform float u_levels;   // levels per channel when dithered

out vec4 fragColor;

#define FBM_OCTAVES 4
#include "lygia/generative/fbm.glsl"
#include "lygia/generative/voronoi.glsl"
#include "lygia/color/palette.glsl"
#include "lygia/color/dither/bayer.glsl"

void main() {
  vec2 st = gl_FragCoord.xy / u_resolution;
  float aspect = u_resolution.x / u_resolution.y;
  vec2 p = vec2(st.x * aspect, st.y) * 1.5;
  vec2 m = vec2(u_pointer.x * aspect, 1.0 - u_pointer.y) * 1.5;
  float t = u_time * 0.06;

  // Pointer lens: magnify space around the pointer and calm the warp there,
  // so the field under the pointer reads as seen through glass.
  vec2 dm = p - m;
  float lens = exp(-dot(dm, dm) * 4.0) * u_pull;
  p = m + dm * (1.0 - 0.55 * lens);
  float warp = 1.0 - 0.65 * lens;

  // Two passes of domain warping on lygia's fbm.
  vec2 q = vec2(fbm(vec3(p, t)), fbm(vec3(p + vec2(5.2, 1.3), t)));
  vec2 r = vec2(
    fbm(vec3(p + 1.2 * warp * q + vec2(1.7, 9.2), t * 1.4)),
    fbm(vec3(p + 1.2 * warp * q + vec2(8.3, 2.8), t * 1.4))
  );
  float f = fbm(vec3(p + 1.1 * warp * r, t));

  // Night violet to lilac. Near-equal phases keep the cosine palette's hue in
  // violet; mostly the brightness swings with the field.
  float tone = smoothstep(-0.6, 0.7, f) * 0.7 + 0.25 * length(q);
  vec3 col = palette(
    tone,
    vec3(0.30, 0.20, 0.52), vec3(0.28, 0.20, 0.42),
    vec3(0.5, 0.5, 0.5), vec3(0.50, 0.52, 0.47)
  );
  col *= 0.4 + 0.8 * smoothstep(-0.5, 0.6, f);

  // Voronoi nodes ride the warp, so they flow with the field.
  vec3 v = voronoi(p * 2.6 + r * 0.6 * warp, u_time * 0.35);
  float node = smoothstep(0.075, 0.02, v.z) * (0.35 + 0.65 * smoothstep(-0.2, 0.4, f));
  float halo = smoothstep(0.35, 0.0, v.z) * 0.12;
  vec3 teal = vec3(0.18, 0.89, 0.82);
  col += teal * (node * (0.7 + 1.2 * lens) + halo * smoothstep(0.0, 0.6, f));
  col += vec3(0.54, 0.36, 1.0) * lens * 0.18;
  // A faint rim where the lens ends.
  col += vec3(0.75, 0.65, 1.0) * smoothstep(0.08, 0.0, abs(lens - 0.35 * u_pull)) * 0.12 * u_pull;

  // Vignette to the card's dark edge.
  vec2 c = st - 0.5;
  col *= 1.0 - dot(c, c) * 1.1;

  col = clamp(col, 0.0, 1.0);
  if (u_dither > 0.5) col = ditherBayer(col, gl_FragCoord.xy, int(u_levels));
  fragColor = vec4(col, 1.0);
}
`
