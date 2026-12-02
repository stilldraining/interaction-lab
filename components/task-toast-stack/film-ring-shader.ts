// The soap-film ring that sweeps the card on Done. Our own GLSL on Paper's
// ShaderMount (WebGL2). Everything is in CSS px of the card, so the band lines up
// with the CSS masks that hide the task and reveal the Done state.
//
// The band's profile was measured from the reference (video px × 0.6), along
// three directions from the Done pill, frame by frame:
//   outside the wavefront  a magenta tail, ~40 px, falling off fast;
//   on it                  a lavender peak, with a thin pale line;
//   inside it              a cool glow (teal-grey to the left, violet upward)
//                          dying away over ~90 px into a dark, faintly blue interior.
// The colours shift with the angle: pink and rose at the top, lavender and teal
// at the lower left. Values below are what the band adds to the card, which is
// how the screen blend combines them.
//
// Specks: tiny white dots on a jittered 9 px lattice, ~40 over the card, shown only
// inside the ring, twinkling. They spray out of the orb because the ring starts
// tiny. Output is premultiplied alpha, like Paper's own shaders.
export const filmRingShader = /* glsl */ `#version 300 es
precision highp float;

uniform float u_time;
uniform mediump vec2 u_resolution;

uniform vec2 u_size;     // card size, CSS px
uniform vec2 u_center;   // ring centre, CSS px from top left
uniform float u_radius;  // wavefront radius, CSS px
uniform float u_fade;    // 0..1 strength of the band
uniform float u_speck;   // 0..1 strength of the specks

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

  vec3 glowLow = vec3(0.10, 0.16, 0.20);
  vec3 glowTop = vec3(0.13, 0.07, 0.17);
  vec3 peakLow = vec3(0.30, 0.28, 0.36);
  vec3 peakTop = vec3(0.40, 0.25, 0.31);
  vec3 tailLow = vec3(0.30, 0.11, 0.33);
  vec3 tailTop = vec3(0.37, 0.10, 0.25);

  float inner = x < 0.0 ? exp(x / 22.0) : exp(-x * x / 30.0);
  float peak = exp(-x * x / 90.0);
  float tail = exp(-pow((x - 9.0) / 15.0, 2.0));
  float line = exp(-pow((x + 2.0) / 2.2, 2.0));

  vec3 band = mix(glowLow, glowTop, up) * inner
            + mix(peakLow, peakTop, up) * peak
            + mix(tailLow, tailTop, up) * tail
            + vec3(0.13, 0.12, 0.15) * line;
  // The interior keeps a faint cool cast.
  band += vec3(0.008, 0.014, 0.022) * step(x, 0.0);
  band *= u_fade;

  vec2 cell = floor(p / 9.0);
  float h = hash(cell);
  vec2 at = (cell + 0.2 + 0.6 * vec2(hash(cell + 7.1), hash(cell + 3.3))) * 9.0;
  float size = mix(0.5, 0.95, hash(cell + 1.7));
  float spot = smoothstep(size + 0.6, size - 0.2, length(p - at));
  float twinkle = 0.55 + 0.45 * sin(u_time * 11.0 + h * 40.0);
  float bright = mix(0.45, 1.0, hash(cell + 9.4));
  float inside = smoothstep(4.0, -6.0, x);
  float spark = step(0.955, h) * spot * twinkle * bright * inside * u_speck;

  vec3 c = band + vec3(spark);
  float a = clamp(max(max(c.r, c.g), c.b), 0.0, 1.0);
  fragColor = vec4(c, a);
}
`
