// The soap-film ring that sweeps the card on Done. Our own GLSL on Paper's
// ShaderMount (WebGL2). Everything is in CSS px of the card, so the band lines up
// with the CSS masks that hide the task and reveal the Done state.
//
// The band's profile was measured from the reference (video px × 0.6), along
// three directions from the Done pill, frame by frame:
//   outside the wavefront  a magenta tail, ~40 px;
//   on it                  a lavender peak, adding only ~0.4 to the card;
//   inside it              a cool glow (teal-grey to the left, violet upward)
//                          dying away over ~60 px into a dark, faintly blue interior.
// The colours shift with the angle: pink and rose at the top, lavender and teal
// at the lower left. Values below are what the band adds to the card, which is
// how the screen blend combines them.
//
// Specks: tiny white dots on a jittered 9 px lattice, ~40 over the card, shown only
// inside the ring, twinkling. They spray out of the orb because the ring starts
// tiny.
export const filmRingShader = /* glsl */ `#version 300 es
precision highp float;

uniform float u_time;
uniform mediump vec2 u_resolution;

uniform vec2 u_size;     // card size, CSS px
uniform vec2 u_center;   // ring centre, CSS px from top left
uniform float u_radius;  // wavefront radius, CSS px
uniform float u_fade;    // 0..1 strength of the band
uniform float u_speck;   // 0..1 strength of the specks
uniform float u_spread;  // >= 1: the specks drift outward from the centre

out vec4 fragColor;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

void main() {
  vec2 p = gl_FragCoord.xy / u_resolution * u_size;
  p.y = u_size.y - p.y;
  vec2 d = p - u_center;
  float dist = length(d);
  float up = smoothstep(-0.25, 0.95, -d.y / max(dist, 1.0));
  float ang = atan(d.y, d.x);

  // A faint wobble so the edge reads as a film, not a stroke.
  float wob = 1.5 * sin(ang * 3.0 + u_time * 1.7) + 1.0 * sin(ang * 7.0 - u_time * 2.3);
  float x = dist - u_radius - wob;

  // Brightness across the band: a soft band ~120 px across (200 video px), Gaussian
  // outside the wavefront (sigma ~30 px), exponential inside (~38 px), peaking just
  // outside it, with a dim peak (lum ~120 in the clip).
  float xc = x - 3.0;
  float level = xc > 0.0 ? exp(-xc * xc / 882.0) : max(exp(xc / 26.0), exp(-xc * xc / 300.0));
  // A crisp bright inner line, white-lavender, just inside the peak.
  float line = exp(-pow((x + 6.0) / 10.0, 2.0));
  // Its colour slides from the inner glow, through the peak, to the outer tail.
  // Measured at the lower left (low) and straight up (top), at full strength.
  vec3 inLow = vec3(0.26, 0.52, 0.62), pkLow = vec3(0.34, 0.33, 0.40), outLow = vec3(0.38, 0.20, 0.40);
  vec3 inTop = vec3(0.38, 0.40, 0.56), pkTop = vec3(0.42, 0.29, 0.36), outTop = vec3(0.48, 0.14, 0.34);
  vec3 cin = mix(inLow, inTop, up), cpk = mix(pkLow, pkTop, up), cout = mix(outLow, outTop, up);
  vec3 tint = x < 0.0 ? mix(cin, cpk, smoothstep(-24.0, 0.0, x)) : mix(cpk, cout, smoothstep(0.0, 18.0, x));
  // Born small and dark: the band only emerges as the ring grows (the clip shows a
  // dark speckled haze for its first few frames).
  vec3 band = (tint * level + vec3(0.07, 0.065, 0.1) * line) * smoothstep(20.0, 110.0, u_radius);
  // The interior is dark blue-teal.
  band += vec3(0.002, 0.007, 0.012) * smoothstep(0.0, -20.0, x);
  band *= u_fade;

  // Specks sit in a field that expands from the centre, so after the ring they
  // drift outward, slowing as u_spread eases out.
  vec2 q = u_center + (p - u_center) / u_spread;
  vec2 cell = floor(q / 9.0);
  // The specks re-scatter every couple of frames, like the clip's.
  float tick = floor(u_time * 27.0);
  float h = hash(cell + tick * 0.37);
  vec2 at = (cell + 0.2 + 0.6 * vec2(hash(cell + 7.1 + tick), hash(cell + 3.3 + tick))) * 9.0;
  float size = mix(0.25, 0.55, hash(cell + 1.7));
  float spot = smoothstep(size + 0.6, size - 0.2, length(q - at) * u_spread);
  float twinkle = 0.55 + 0.45 * sin(u_time * 11.0 + h * 40.0);
  float bright = mix(0.35, 0.9, hash(cell + 9.4));
  float inside = smoothstep(4.0, -6.0, x);
  // Keep specks off the card's edges.
  float edgeGap = smoothstep(2.0, 8.0, min(min(p.x, u_size.x - p.x), min(p.y, u_size.y - p.y)));
  float spark = edgeGap * step(0.955, h) * spot * twinkle * bright * inside * u_speck;

  // Opaque on purpose: the layer is screen-blended, and screening black changes
  // nothing. Alpha tied to the colour would un-premultiply into full saturation.
  fragColor = vec4(min(band + vec3(spark), vec3(1.0)), 1.0);
}
`
