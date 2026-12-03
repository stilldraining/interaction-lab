import type { SceneValue, ScenePattern } from "@/components/lab-vendor/dots-engine/compare/dot-matrix-scene";

type V = SceneValue;
const ref = (name: "col" | "row" | "t" | "index"): V => ({ fn: "ref", name });
const add = (...of: V[]): V => ({ fn: "add", of });
const mul = (...of: V[]): V => ({ fn: "mul", of });
const sub = (a: V, b: V): V => ({ fn: "sub", a, b });
const mix = (from: V, to: V, k: V): V => ({ fn: "mix", from, to, k });
const smooth = (from: V, to: V, of: V): V => ({ fn: "smooth", from, to, of });
const noise = (x: V, y: V): V => ({ fn: "noise", x, y, z: 0 });
const hash = (of: V): V => ({ fn: "hash", of });
const floor = (of: V): V => ({ fn: "floor", of });
const abs = (of: V): V => ({ fn: "abs", of });
const clamp = (of: V): V => ({ fn: "clamp", of });
const min = (...of: V[]): V => ({ fn: "min", of });
const max = (...of: V[]): V => ({ fn: "max", of });
const sin = (of: V): V => ({ fn: "sin", of });

export type Tuning = {
  thr: number; // land threshold on the land noise
  q1: number; // interior noise: below = small dots
  q2: number; // above = mid dots
  reach: number; // shoreline reach in cells
  twinkle: number; // share of land cells lit per slot
  seed: number;
  seconds: number; // loop length
};

export const DEFAULTS: Tuning = { thr: 0.465, q1: 0.43, q2: 0.56, reach: 2.6, twinkle: 0.03, seed: 0, seconds: 1.7 };

// palette order: 0 mint, 1 mid, 2 dark, 3 small, 4 white, 5 yellow
export const TONE = { mint: 0, mid: 1, dark: 2, small: 3, white: 4, yellow: 5 } as const;
// per-tone light level and dot scale (dot = 0.7 pitch * 1.6 * scale... scale value is grow / 1.6)
const LEVEL = { mint: 0.75, mid: 0.6, dark: 0.6, small: 0.6, white: 1, yellow: 0.8 };
const GROW = { mint: 1.16, mid: 1.05, dark: 0.85, small: 0.5, white: 1.16, yellow: 1.16 };

const STARTS_ALL = [0.72, 2.33, 3.8];
const DUR = 0.78;

export function terrainScene(p: Tuning = DEFAULTS): ScenePattern {
  const SECONDS = p.seconds;
  const STARTS = STARTS_ALL.filter((start) => start + DUR < SECONDS + 0.3);
  const col = ref("col");
  const row = ref("row");
  const s = p.seed;
  const land = (dx: number, dy: number): V => {
    const x = add(col, dx);
    const y = add(row, dy);
    return add(
      mul(0.65, noise(add(mul(x, 0.045), 3.1 + s), add(mul(y, 0.045), 7.7))),
      mul(0.35, noise(add(mul(x, 0.115), 20 + s), add(mul(y, 0.115), 5))),
    );
  };
  const step = (of: V, edge: number): V => smooth(edge, edge + 0.004, of);
  const isLand = step(land(0, 0), p.thr);
  const r = p.reach;
  const nearest = min(
    ...[0, 1, 2, 3, 4, 5].map((k) => land(r * Math.cos((k * Math.PI) / 3), r * Math.sin((k * Math.PI) / 3))),
  );
  // 1 when any neighbour at reach is water
  const nearWater = sub(1, step(nearest, p.thr));
  const shore = mul(isLand, nearWater);

  const n2 = add(
    mul(0.6, noise(add(mul(col, 0.13), 50 + s), add(mul(row, 0.13), 9))),
    mul(0.4, noise(add(mul(col, 0.31), 3), add(mul(row, 0.31), 77 + s))),
  );
  const s1 = step(n2, p.q1);
  const s2 = step(n2, p.q2);
  const tone = (mint: number, small: number, dark: number, mid: number): V =>
    mix(add(small, mul(sub(dark, small), s1), mul(sub(mid, dark), s2)), mint, shore);

  // flash: a soft band along a diagonal normal, noise-roughened
  const u = sub(mul(col, 1 / 99), 0.4);
  const v = sub(mul(row, 1 / 99), 0.5);
  const dist = add(
    mul(0.55 * 2, u),
    mul(0.83 * 2, v),
    mul(0.4, sub(noise(add(mul(col, 0.35), 90), add(mul(row, 0.35), 40)), 0.5)),
    mul(0.3, sub(hash(add(mul(ref("index"), 3.7), 1.3)), 0.5)),
  );
  const flashOf = (start: number): V => {
    const tau = clamp({ fn: "div", a: sub(mul(ref("t"), SECONDS), start), b: DUR });
    const centre = add(-0.9, mul(2.1, tau));
    const width = mul(0.84, sin(mul({ fn: "pow", a: tau, b: 1.4 }, Math.PI)));
    return smooth(0, 0.012, sub(mul(width, 0.5), abs(sub(dist, centre))));
  };
  const flash = STARTS.length === 0 ? 0 : max(...STARTS.map(flashOf));

  // twinkles on a 10 Hz clock
  const stepNo = floor(mul(ref("t"), SECONDS * 10));
  const off = floor(mul(hash(mul(ref("index"), 1.7)), 10));
  const slot = floor({ fn: "div", a: add(stepNo, off), b: 10 });
  const roll = hash(add(mul(ref("index"), 12.9898), mul(slot, 78.233), 5.1 + s));
  const lit = sub(1, smooth(p.twinkle, p.twinkle + 0.002, roll));
  const yellow = sub(1, smooth(0.25, 0.252, hash(add(mul(ref("index"), 3.3), mul(slot, 9.1)))));

  const over = (base: V, white: number, yel: number): V => {
    const withFlash = mix(base, white, flash);
    const twink = mix(white, yel, yellow);
    return mix(withFlash, twink, lit);
  };

  const light = mul(isLand, over(tone(LEVEL.mint, LEVEL.small, LEVEL.dark, LEVEL.mid), LEVEL.white, LEVEL.yellow));
  const scale = over(tone(GROW.mint, GROW.small, GROW.dark, GROW.mid), GROW.white, GROW.yellow);
  const scaleN: V = mul(scale, 1 / 1.6);
  const idx = over(
    mix(add(3, mul(-1, s1), mul(-1, s2)), TONE.mint, shore),
    TONE.white,
    TONE.yellow,
  );
  const tint: V = mul(idx, 1 / 5);

  return {
    duration: Math.round(SECONDS * 1000),
    light: { op: "light", value: light },
    scale: { op: "light", value: scaleN },
    tint: { op: "light", value: tint },
  };
}
