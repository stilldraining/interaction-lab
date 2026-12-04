// Every value for the threat map hero. Sizes are in the clip's pixels (1080 × 1350);
// the poster is laid out at half that (540 × 675 CSS px) and drawn at device pixel ratio 2.
// "measured" = by script from the clip's frames; "estimated" = judged by eye; "invented" = not in the clip.

export const structure = {
  poster: { width: 1080, height: 1350, css: 0.5 }, // measured (clip size); working size × 0.5
  field: { height: 800 }, // measured: the field ends at y 800, the panel starts at 801
  grid: { cols: 83, rows: 62, pitch: 13, x0: 2, y0: 2 }, // measured: 13.00 px, cell centres at (2 + 13i, 2 + 13j)
  fps: 30, // measured: the clip's rate; the field is a 240-frame (8 s) loop that wraps almost seamlessly
  glyphFont: "600 11px 'Threat Mono'", // measured: Geist Mono 11 px, centred on the cell (template match 0.84)
  bead: { radius: 6.2, rim: "rgba(0, 0, 0, 0.3)", centreScale: 0.32 }, // measured: bright 12 px discs with a faint dark edge; a small dark dot (3 px) at the centre
  edgeDistance: 24, // cells whose colour differs from a neighbour by more than this are drawn flat (band edges stay hard)
  rules: { x: [61, 743, 1019], y: [110, 800, 1261] }, // measured: 1 px hairlines
  crosses: [[61, 110], [743, 110], [1019, 110], [61, 800], [743, 800], [1019, 800], [61, 1261], [144, 1261], [743, 1261], [1019, 1261]] as [number, number][], // measured: at the rules' meetings, and (144, 1261)
  wordmarkBox: { x: 48, y: 33, w: 145, h: 76 }, // measured
  statusBox: { x: 867, y: 33, w: 168, h: 64 }, // measured
  // Events: the same in all three clips. Frames are the clip's (1-based).
  events: [
    { birth: 31, centre: [608, 331] }, // measured
    { birth: 108, centre: [359.5, 650.5] }, // measured
    { birth: 183, centre: [899, 421] }, // measured
  ],
  tag: { dx: 24, dy: 25, h: 26 }, // measured: the pill's top-left from the event centre; height
  // Tag opacity and vertical offset (px) per frame after birth: in over +1..+3, out over +41..+44
  tagIn: [[0.6, 5], [0.88, 2], [1, 0]] as [number, number][], // measured: pill brightness against the clip's at +1 and +2 (clip 2, event 1 gave 0.36 / 0.70 by contrast; the fill colour says ~0.6 / ~0.88)
  tagOut: [[0.78, 2], [0.59, 3], [0.34, 5], [0.17, 6]] as [number, number][], // measured (clip 2, event 1)
  tagOutStart: 41, // measured: f72 for a birth at f31
}

export type Colourway = "violet" | "orange" | "grey"

export const feel = {
  colourways: {
    violet: {
      wordmark: "#f3e6f4", // measured: the clip's wordmark takes a tint of its colourway
      label: "Violet",
      eyebrow: "// RECON · ATTACK SURFACE",
      head: ["Every exposure,", "found first."],
      body: ["Mypex finds every system you expose to the internet, then", "attacks it daily so you see it first."],
      accent: "#a06fc0", // measured (eyebrow +, most saturated pixels)
      tags: [
        { text: "■ NEW HOST  api-7", fill: "#bad280", ink: "#102001" },
        { text: "■ EXPOSURE FOUND", fill: "#eb69c6", ink: "#300230" },
        { text: "■ AGENT ATTACHED", fill: "#69d5ec", ink: "#001c2f" },
      ],
    },
    orange: {
      wordmark: "#f6ece4", // measured: the clip's wordmark takes a tint of its colourway
      label: "Orange",
      eyebrow: "// EXPLOIT · VERIFIED FINDINGS",
      head: ["Threats found.", "Breaches stopped."],
      body: ["Agents map your attack surface, exploit what’s real and ship", "the exact fix, before anyone else finds it."],
      accent: "#e8582a",
      tags: [
        { text: "■ AUTH BYPASS  VERIFIED", fill: "#e85616", ink: "#4d0701" },
        { text: "■ FIX READY", fill: "#2ad7e8", ink: "#0e192f" },
        { text: "■ RE-TEST CLEAN", fill: "#eda920", ink: "#330505" },
      ],
    },
    grey: {
      wordmark: "#f2f2f2", // measured: the clip's wordmark takes a tint of its colourway
      label: "Grey",
      eyebrow: "// SECURITY · CONTINUOUS PENTEST",
      head: ["Attacked daily.", "Fixed by morning."],
      body: ["Mypex’s AI agents attack every internet-facing system you", "own, every day, and hand back verified fixes."],
      accent: "#9a92c2",
      tags: [
        { text: "■ EXPLOIT VERIFIED", fill: "#937fec", ink: "#0e0344" },
        { text: "■ ASSET FOUND  1,284", fill: "#5dd3ee", ink: "#011934" },
        { text: "■ PATCH SHIPPED", fill: "#aee169", ink: "#022100" },
      ],
    },
  } satisfies Record<Colourway, unknown>,
  wordmark: "Mypex", // stand-in for the clip's invented brand "Hypen": five letters, a capital, two descenders, about the same width
  status: ["AI PENTEST AGENT", "ALL AGENTS ONLINE"],
  footer: { left: "RECON  ·  EXPLOIT  ·  VERIFIED FIX", right: "MYPEX" }, // the clip leaves wide gaps round the dots
  colours: {
    panel: "#131313", // measured
    rule: "rgba(255, 255, 255, 0.115)", // measured: +27 levels over the panel's #131313, and pale over the orange bands, so a light see-through line
    cross: "rgba(255, 255, 255, 0.38)", // measured: #797979–#878787 over the panel
    head1: "#f7f7f7", // measured
    head2: "#767678", // measured
    body: "#c9c9c9", // measured
    eyebrow: "#c5c5c5", // measured
    footer: "#8f8f8f", // measured
    status: "#909095", // measured
    box: "rgba(26, 24, 28, 0.72)", // measured: inside ≈ 0.25 × field + 17; the rules show through
  },
  type: {
    // clip px; fitted against the clip's ink boxes
    eyebrow: { size: 12.9, x: 75, top: 823, tracking: 0 },
    head: { size: 85.7, x: 68, top: 863, lineHeight: 92, tracking: -2.2, weight: 300 },
    body: { size: 20.9, x: 74.5, top: 1063, lineHeight: 31, weight: 350 }, // measured: the clip's body is lighter and ~3% narrower than Geist 400 at 21.5
    footer: { size: 12.5, x: 72, right: 1017, top: 1285, tracking: 0.27 },
    wordmark: { size: 32.5, x: 70, top: 51 },
    status: { size: 13.2, right: 1017, top: 43, lineHeight: 21 },
    tag: { size: 12, tracking: -0.3, padL: 9, padR: 16, weight: 700 }, // the tags' fill and ink colours above are sampled from the clip
  },
  grain: { field: 7 }, // estimated: soft-light grain over the field
  // measured on the clip's empty panel (x 700–1000, y 1130–1258): mean 18.1, pixel sd 4.0; sd of block means
  // 3.4 (2 px), 2.7 (4), 2.25 (8), 2.0 (16), 1.66 (32), 0.92 (64). Octave strengths are the sd each scale adds.
  paper: { base: 18.0, octaves: [[1, 1.5], [2, 2.05], [4, 1.55], [8, 1.05], [16, 1.1], [32, 1.38], [64, 0.92]] as [number, number][] },
}
