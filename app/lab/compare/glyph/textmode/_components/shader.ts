// Violet glyph web as a textmode.js material shader: ridged noise decides which
// cells are lit, each lit cell re-rolls a glyph (a font character) and colour.
export const shader = /* glsl */ `#version 300 es
precision highp float;

in vec2 v_uv;

uniform float u_time;
uniform vec2 u_grid;
uniform float u_aspect;
uniform float u_band;
uniform float u_dbg;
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
  // re-roll about every 2 frames at 20 fps, staggered per cell
  float rate = 14.0 + 14.0 * hash(vec3(cell, 3.0));
  float tick = floor(u_time * rate + hash(vec3(cell, 9.0)) * 10.0);
  float r1 = hash(vec3(cell, tick));
  float r2 = hash(vec3(cell + 17.0, tick));

  vec3 ink = vec3(0.0);
  float g = u_g2.y;
  float d = web(cell);
  if (d < u_band) {
    float k = floor(r1 * 6.0);
    float q = floor(fract(r1 * 37.0) * 4.0);
    float br = q < 1.0 ? u_g0.z : q < 2.0 ? u_g0.w : q < 3.0 ? u_g1.x : u_g1.y;
    g = k < 1.0 ? u_g0.x : k < 2.0 ? u_g0.y : k < 3.0 ? br : k < 4.0 ? u_g1.z : k < 5.0 ? u_g0.x : u_g1.w;
    vec3 pink = vec3(1.0, 0.082, 0.631);
    vec3 teal = vec3(0.0, 0.69, 0.557);
    vec3 violet = vec3(0.235, 0.071, 0.553);
    ink = r2 < 0.13 ? pink : r2 < 0.255 ? teal : violet;
    if (d > u_band * 0.7 && r2 > 0.6) g = u_g2.y;
  } else if (r1 > 0.985) {
    g = r2 < 0.6 ? u_g2.x : u_g1.z;
    ink = r2 < 0.6 ? vec3(0.235, 0.071, 0.553) : vec3(0.0, 0.69, 0.557);
  }

  if (u_dbg >= 0.0) { g = u_dbg + cell.x + u_grid.x * cell.y; ink = vec3(1.0); }
  o_character = glyph(g);
  o_primaryColor = vec4(ink, 1.0);
  o_secondaryColor = vec4(0.0);
}
`
