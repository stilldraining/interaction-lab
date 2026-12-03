// Violet glyph web (dakshpixelup, Study 6) as a textmode.js material shader.
// A drifting ridged-noise web decides which cells are lit; each lit cell
// re-rolls its glyph and colour every few frames. The empty ground gets sparse
// hatched squares and teal dashes. Outputs: glyph index, glyph colour, cell colour.
export const webShader = /* glsl */ `#version 300 es
precision highp float;

in vec2 v_uv;

uniform float u_time;
uniform vec2 u_grid;     // cols, rows
uniform float u_aspect;  // cell height / width
uniform vec4 u_g0;       // filled, outlined, bracket a, bracket b
uniform vec4 u_g1;       // bracket c, bracket d, slash, dot
uniform vec2 u_g2;       // hatch, blank

layout(location = 0) out vec4 o_character;
layout(location = 1) out vec4 o_primaryColor;
layout(location = 2) out vec4 o_secondaryColor;

float hash(vec3 p) {
  p = fract(p * 0.3183099 + 0.1);
  p *= 17.0;
  return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
}

float vnoise(vec3 x) {
  vec3 i = floor(x);
  vec3 f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(mix(hash(i), hash(i + vec3(1, 0, 0)), f.x), mix(hash(i + vec3(0, 1, 0)), hash(i + vec3(1, 1, 0)), f.x), f.y),
    mix(mix(hash(i + vec3(0, 0, 1)), hash(i + vec3(1, 0, 1)), f.x), mix(hash(i + vec3(0, 1, 1)), hash(i + vec3(1, 1, 1)), f.x), f.y),
    f.z);
}

// Ridged noise: near zero along the web's strands.
float web(vec2 c) {
  vec3 p = vec3(c.x * 0.075, c.y * 0.075 * u_aspect, u_time * 0.06);
  float n = 0.7 * vnoise(p) + 0.3 * vnoise(p * 2.3 + 11.0);
  return abs(n - 0.5);
}

vec4 glyph(float index) {
  int g = int(index + 0.5);
  return vec4(float(g % 256) / 255.0, float(g / 256) / 255.0, 0.0, 0.0);
}

void main() {
  vec2 cell = floor(v_uv * u_grid);
  // Each cell re-rolls on its own beat: about 6 to 12 times a second.
  float rate = 6.0 + 6.0 * hash(vec3(cell, 3.0));
  float tick = floor(u_time * rate + hash(vec3(cell, 9.0)) * 10.0);
  float r1 = hash(vec3(cell, tick));
  float r2 = hash(vec3(cell + 17.0, tick));

  vec3 ground = vec3(0.075, 0.055, 0.2);
  vec3 ink = ground;
  float g = u_g2.y;

  float d = web(cell);
  if (d < 0.04) {
    // On the web: pick one of eight glyphs and one of three colours.
    float k = floor(r1 * 8.0);
    g = k < 1.0 ? u_g0.x : k < 2.0 ? u_g0.y : k < 3.0 ? u_g0.z : k < 4.0 ? u_g0.w
      : k < 5.0 ? u_g1.x : k < 6.0 ? u_g1.y : k < 7.0 ? u_g1.z : u_g1.w;
    vec3 pink = vec3(1.0, 0.42, 0.72);
    vec3 teal = vec3(0.25, 0.9, 0.82);
    vec3 violet = vec3(0.62, 0.48, 1.0);
    ink = r2 < 0.4 ? pink : r2 < 0.7 ? teal : violet;
    // Thin edges of the strand flicker off more often, so it reads as a band.
    if (d > 0.027 && r2 > 0.6) g = u_g2.y;
  } else if (r1 > 0.985) {
    // Stray marks in the gaps: faint hatched squares and teal dashes.
    g = r2 < 0.6 ? u_g2.x : u_g1.z;
    ink = r2 < 0.6 ? vec3(0.36, 0.27, 0.7) : vec3(0.18, 0.55, 0.55);
  }

  o_character = glyph(g);
  o_primaryColor = vec4(ink, 1.0);
  o_secondaryColor = vec4(ground, 1.0);
}
`
