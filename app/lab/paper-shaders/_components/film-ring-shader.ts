// Our own fragment shader, run on Paper's ShaderMount (WebGL2, GLSL 300 es).
// Paper supplies u_time, u_resolution and u_pixelRatio; the rest are ours.
// Paper's own vertex shader runs underneath, so its varyings (v_objectUV and
// friends) are available too; we use gl_FragCoord instead to stay in CSS px.
// Everything is in CSS pixels of the card, so the ring lines up exactly with
// the CSS mask that reveals the "Done" state behind it.
//
// The colour is a thin-film (soap bubble) cosine palette that shifts across
// the band, around the ring and over time. Sparkles are round specks on a 7px
// lattice that twinkle only near the wavefront. Output is premultiplied alpha,
// like Paper's own shaders.
export const filmRingShader = /* glsl */ `#version 300 es
precision highp float;

uniform float u_time;
// Paper's vertex shader is mediump, and a uniform shared by both stages must
// match, or the program fails to link.
uniform mediump vec2 u_resolution;

uniform vec2 u_size;     // card size, CSS px
uniform vec2 u_center;   // ring centre, CSS px from top left
uniform float u_radius;  // wavefront radius, CSS px
uniform float u_band;    // half-width of the coloured band, CSS px
uniform float u_fade;    // 0..1 overall strength

out vec4 fragColor;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

vec3 film(float t) {
  return 0.55 + 0.45 * cos(6.28318 * (t + vec3(0.0, 0.33, 0.67)));
}

void main() {
  vec2 p = gl_FragCoord.xy / u_resolution * u_size;
  p.y = u_size.y - p.y;
  vec2 d = p - u_center;
  float dist = length(d);
  float ang = atan(d.y, d.x);

  // A slow wobble on the edge, so it reads as a film rather than a stroke.
  float wob = 0.6 * sin(ang * 3.0 + u_time * 1.7) + 0.4 * sin(ang * 7.0 - u_time * 2.3);
  float x = (dist - u_radius - wob * u_band * 0.3) / u_band;

  // Sharp outer edge, softer trailing edge behind the wavefront.
  float band = x > 0.0 ? exp(-x * x * 4.0) : exp(-x * x * 0.8);
  vec3 col = film(x * 0.3 + ang * 0.12 + u_time * 0.2);
  col = mix(col, vec3(1.0), exp(-x * x * 12.0) * 0.45);

  vec2 cell = floor(p / 7.0);
  float h = hash(cell);
  float speck = smoothstep(1.4, 0.2, length(fract(p / 7.0) - 0.5) * 7.0);
  float twinkle = step(0.94, h) * (0.5 + 0.5 * sin(u_time * 14.0 + h * 50.0));
  float near = exp(-pow((dist - u_radius) / (u_band * 3.5), 2.0));
  float spark = speck * twinkle * near;

  float a = clamp(band * 0.85 + spark, 0.0, 1.0) * u_fade;
  vec3 c = (col * band * 0.85 + vec3(1.0) * spark) * u_fade;
  fragColor = vec4(c, a);
}
`
