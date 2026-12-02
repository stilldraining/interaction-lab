// The same field as the CPU path, computed per cell in a textmode.js material
// shader. textmode.js runs it on the instanced cell geometry of a rect that
// covers the grid and reads three outputs: glyph index, glyph colour, cell
// colour. Glyph indices come from the font's `characters` list.
export const fieldShader = /* glsl */ `#version 300 es
precision highp float;

in vec2 v_uv;

uniform float u_time;
uniform vec2 u_grid;      // cols, rows
uniform float u_aspect;   // cell height / width, so rings stay round
uniform vec4 u_glyphs;    // blank, plus, cross, dot
uniform float u_glyphHash;
uniform vec4 u_p0;        // pulse: x, y (cells from centre), start time, active
uniform vec4 u_p1;
uniform vec4 u_p2;
uniform vec4 u_p3;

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

float field(vec2 c) {
  vec3 p = vec3(c.x * 0.06, c.y * 0.06 * u_aspect, u_time * 0.12);
  return 0.65 * vnoise(p) + 0.35 * vnoise(p * 2.1 + 7.0);
}

float band(vec2 c) {
  return floor(field(c) * 6.0);
}

float ring(vec4 p, vec2 c) {
  if (p.w < 0.5) return 0.0;
  float age = u_time - p.z;
  if (age < 0.0 || age > 2.4) return 0.0;
  vec2 d = (c - p.xy) * vec2(1.0, u_aspect);
  float r = age * 16.0;
  return exp(-pow((length(d) - r) / 1.6, 2.0)) * (1.0 - age / 2.4);
}

vec4 glyph(float index) {
  int g = int(index + 0.5);
  return vec4(float(g % 256) / 255.0, float(g / 256) / 255.0, 0.0, 0.0);
}

void main() {
  vec2 cell = floor(v_uv * u_grid);
  float b = band(cell);
  bool edge = b != band(cell + vec2(1.0, 0.0)) || b != band(cell + vec2(0.0, 1.0));
  float pulse = ring(u_p0, cell) + ring(u_p1, cell) + ring(u_p2, cell) + ring(u_p3, cell);

  vec3 ink = vec3(0.23, 0.25, 0.33);
  float g = u_glyphs.x;
  if (mod(b, 2.0) > 0.5) {
    g = mod(cell.x + cell.y, 2.0) > 0.5 ? u_glyphs.y : u_glyphs.z;
    ink = vec3(0.42, 0.45, 0.58);
  }
  if (edge) {
    float t = v_uv.x;
    vec3 pink = vec3(1.0, 0.44, 0.68);
    vec3 blue = vec3(0.44, 0.66, 1.0);
    vec3 yellow = vec3(1.0, 0.84, 0.44);
    ink = t < 0.5 ? mix(pink, blue, t * 2.0) : mix(blue, yellow, t * 2.0 - 1.0);
    g = u_glyphs.w;
  }
  if (pulse > 0.18) {
    g = u_glyphHash;
    ink = mix(ink, vec3(1.0), clamp(pulse, 0.0, 1.0));
  }

  o_character = glyph(g);
  o_primaryColor = vec4(ink, 1.0);
  o_secondaryColor = vec4(0.04, 0.043, 0.063, 1.0);
}
`
