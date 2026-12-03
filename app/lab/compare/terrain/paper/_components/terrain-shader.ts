// Green dot terrain as our own GLSL on Paper's ShaderMount.
// Everything is computed per grid cell in CSS px; the fragment draws the round dots.
export const terrainShader = /* glsl */ `#version 300 es
precision highp float;

uniform float u_t;
uniform mediump vec2 u_resolution;
uniform float u_thr;
uniform float u_sea;

out vec4 fragColor;

const float PITCH = 13.5;
const vec2 ORIGIN = vec2(7.5, 6.0);

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float vnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x),
             mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
float fbm(vec2 p) {
  float a = 0.5, s = 0.0;
  for (int i = 0; i < 4; i++) { s += a * vnoise(p); p = p * 2.03 + 17.1; a *= 0.5; }
  return s;
}
float land(vec2 c) { return fbm(c * 0.045 + 3.7) - u_thr; }

void main() {
  vec2 size = vec2(1080.0, 1350.0);
  vec2 p = gl_FragCoord.xy / u_resolution * size;
  p.y = size.y - p.y;
  vec2 cell = floor((p - ORIGIN) / PITCH + 0.5);
  vec2 ctr = ORIGIN + cell * PITCH;
  vec3 bg = vec3(0.0078, 0.145, 0.0706);
  vec3 col = bg;
  float rad = 0.0;

  float l = land(cell);
  if (l > 0.0 && cell.x >= 0.0 && cell.y >= 0.0 && cell.x < 80.0 && cell.y < 100.0) {
    // shoreline: any water within ~2.8 cells
    bool shore = false;
    for (int dy = -3; dy <= 3; dy++) {
      for (int dx = -3; dx <= 3; dx++) {
        if (dx * dx + dy * dy > 8) continue;
        if (land(cell + vec2(dx, dy)) <= 0.0) shore = true;
      }
    }
    float n2 = fbm(cell * 0.11 + 40.0);
    float rn = hash(cell + 9.0);
    if (shore) { col = vec3(0.514, 0.863, 0.565); rad = 5.5; }
    else if (n2 < u_sea) { col = vec3(0.2, 0.380, 0.282); rad = 2.6 + 0.4 * rn; }
    else if (n2 < u_sea + 0.07) { col = vec3(0.141, 0.384, 0.247); rad = 4.0; }
    else { col = vec3(0.255, 0.557, 0.345); rad = 4.6; }

    // twinkles, 10 Hz
    float step_ = floor(u_t * 10.0);
    float tw = hash(cell + step_ * 7.31);
    if (tw < 0.03) {
      col = hash(cell + step_ * 3.7 + 1.0) < 0.75 ? vec3(0.875, 0.941, 0.878) : vec3(0.98, 0.831, 0.31);
      rad = 5.0;
    }

    // flash band, three replays
    float tf = u_t - 0.72; if (u_t > 2.0) tf = u_t - 2.33; if (u_t > 3.5) tf = u_t - 3.80;
    float prog = tf / 0.78;
    if (prog > 0.0 && prog < 1.0) {
      vec2 d = vec2(0.45, 0.89);
      float u = dot(ctr, d);
      float c = mix(50.0, 1750.0, prog);
      float hw = 200.0 * pow(sin(3.14159 * prog), 0.8);
      float rough = (fbm(cell * 0.06 + 70.0) - 0.5) * 260.0;
      float f = (hw - abs(u - c + rough)) / 70.0 + (hash(cell + 5.0) - 0.5) * 0.9;
      if (f > 0.0) { col = vec3(0.875, 0.941, 0.878); rad = max(rad, 5.2); }
    }
  }
  float dd = length(p - ctr);
  float a = rad > 0.0 ? 1.0 - smoothstep(rad - 0.6, rad + 0.6, dd) : 0.0;
  fragColor = vec4(mix(bg, col, a), 1.0);
}
`
