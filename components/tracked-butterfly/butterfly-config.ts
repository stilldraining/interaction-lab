// Navedux's tracked pixel butterfly, measured from the clip (1080 × 1080, 60 fps).
// The piece is laid out in the clip's own pixels (1080 square) and scaled to fit;
// coordinate labels read in those pixels, as in the clip.

export const stage = 1080
// The cell grid is not square: columns 7 px apart, rows about 9.5 (measured by
// counting runs along a row and a column of the clip).
export const pitch = { x: 7, y: 9.5 }
export const body = { x: 595, top: 505, bottom: 695, half: 11 }

// The right half's outline, traced from the clip's extents row by row; the left
// half mirrors it about the body.
export const forewing: [number, number][] = [
  [600, 520], [640, 470], [700, 430], [770, 395], [840, 368], [900, 358], [952, 372],
  [962, 398], [942, 432], [905, 478], [886, 520], [858, 546], [800, 568], [700, 584], [600, 590],
]
export const hindwing: [number, number][] = [
  [600, 596], [700, 604], [790, 614], [838, 634], [858, 668], [866, 706], [852, 750],
  [826, 790], [790, 824], [740, 846], [690, 830], [660, 796], [640, 742], [620, 700], [600, 692],
]
export const antennae = { root: [597, 508], tips: [[540, 383], [660, 388]], bend: 24 }

// Colours, sampled where marked.
export const ink = {
  stage: "#010101",
  grid: "rgba(255,255,255,0.035)",
  // Rendered half, from the body out (sampled: #6592f5, #6c74f5, edge #eeaaef).
  wing: ["#3f6af4", "#5a70f5", "#7a62ee", "#c46ee2", "#eeaaef"],
  bodyCell: "#86a4ff", // a column of blue pills, the brightest #d9fdff (sampled)
  bodyBright: "#d9fdff",
  // Wireframe half.
  dot: "#173d2d",
  mint: "#5ef0b0",
  antenna: "#c8c8f0",
  hud: "rgba(200, 200, 214, 0.42)",
  hudText: "#c8c8d0",
  box: "#5ee0c8",
  // Ripple: pink outside and cyan inside on the wireframe half, lavender-white on
  // the rendered half.
  ripplePink: [255, 106, 192],
  rippleCyan: [64, 232, 208],
  rippleLight: [222, 208, 255],
}

export const cells = {
  pill: { w: 3, h: 7 }, // rendered half, measured
  dot: { rx: 2.8, ry: 2.3 }, // wireframe dots, nearly touching side by side
  bar: { w: 2, h: 7 }, // the mint readings
  sparse: 0.3, // the share of wireframe cells left out, in eroded patches
  flicker: 8, // Hz the mint readings change
  litShare: 0.06,
}

// The HUD: 25 tracked points; the box follows the pointer on a short spring and
// locks onto the body.
export const hud = { points: 25, labelled: 9, box: 50, follow: 16, minSpacing: 70 }

// Click ripple: a ring of lit cells, ~500 px/s, three cells wide, gone in ~0.8 s.
export const ripple = { speed: 500, band: 36, life: 0.8 }

// The flap: a quick fold towards the body and a slower open; on a slow idle timer
// and on a click on the body. Folded, the far wingtips shrink to ~40% width.
export const flap = { fold: 0.15, open: 0.25, depth: 0.62, every: [3.2, 5.5] as [number, number], first: 0.5 }
