// Every value for the threat map hero. Sizes are in the clip's pixels (1080 × 1350);
// the poster is laid out at half that (540 × 675 CSS px) and drawn at device pixel ratio 2.
// "measured" = by script from the clip's frames; "estimated" = judged by eye; "invented" = not in the clip.

export const structure = {
  poster: { width: 1080, height: 1350, css: 0.5 }, // measured (clip size); working size × 0.5
  field: { height: 800 }, // measured: the field ends at y 800, the panel starts at 801
  grid: { cols: 83, rows: 62, pitch: 13, x0: 2, y0: 0 }, // measured: 13.00 px; read at centres (2 + 13i, 2 + 13j), drawn at 13j because the clip and ours line up best that way (cross-correlation: 2 px)
  fps: 30, // measured: the clip's rate; the field is a 240-frame (8 s) loop that wraps almost seamlessly
  glyphFont: "600 11px 'Threat Mono'", // measured: Geist Mono 11 px, centred on the cell (template match 0.84)
  bead: { radius: 5.5, centreScale: 0.32, outline: "rgba(0, 0, 0, 0.8)", centreFont: "600 8px 'Threat Mono'" }, // measured: ~12 px discs in a thin dark ring, a small dark + at the centre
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
  tag: { dx: 24, dy: 23, h: 26 }, // measured: the pill's top-left sits at the event centre + (24, 25) in the clip; 23 lands ours there (our top edge reads 2 px low)
  // Tag opacity and vertical offset (px) per frame after birth: in over +1..+3, out over +41..+44
  tagIn: [[0.36, 5], [0.7, 2], [1, 0]] as [number, number][], // measured (clip 2, event 1)
  tagOut: [[0.78, 2], [0.59, 3], [0.34, 5], [0.17, 6]] as [number, number][], // measured (clip 2, event 1)
  tagOutStart: 41, // measured: f72 for a birth at f31
}

export type Colourway = "violet" | "orange" | "grey"

export const feel = {
  colourways: {
    violet: {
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
  footer: { left: "RECON · EXPLOIT · VERIFIED FIX", right: "MYPEX" },
  colours: {
    panel: "#131313", // measured
    rule: "rgba(255, 255, 255, 0.115)", // measured: +27 levels over the panel's #131313, and pale over the orange bands, so a light see-through line
    cross: "rgba(255, 255, 255, 0.38)", // measured: #797979–#878787 over the panel
    head1: "#f7f7f7", // measured
    head2: "#767678", // measured
    body: "#c9c9c9", // measured
    eyebrow: "#c5c5c5", // measured
    footer: "#8f8f8f", // measured
    wordmark: "#fdfbfd", // measured
    status: "#909095", // measured
    box: "rgba(20, 18, 22, 0.75)", // measured: inside ≈ 0.25 × field + 17
  },
  type: {
    // clip px; fitted against the clip's ink boxes
    eyebrow: { size: 12.9, x: 75, top: 821, tracking: 0 },
    head: { size: 85.7, x: 68, top: 861, lineHeight: 92, tracking: -2.2, weight: 300 },
    body: { size: 21.5, x: 74.5, top: 1062, lineHeight: 31, weight: 400 },
    footer: { size: 12.5, x: 72, right: 1017, top: 1283, tracking: 1.3 },
    wordmark: { size: 32.5, x: 70, top: 47 },
    status: { size: 13.2, right: 1017, top: 41, lineHeight: 21 },
    tag: { size: 12, tracking: -0.3, padL: 9, padR: 13, weight: 700 }, // the tags' fill and ink colours above are sampled from the clip
  },
  grain: { field: 7 }, // estimated: soft-light grain over the field
  // measured on the clip's empty panel (x 700–1000, y 1130–1258): mean 18.1, pixel sd 4.0; sd of block means
  // 3.4 (2 px), 2.7 (4), 2.25 (8), 2.0 (16), 1.66 (32), 0.92 (64). Octave strengths are the sd each scale adds.
  paper: { base: 17.0, octaves: [[1, 1.5], [2, 2.05], [4, 1.55], [8, 1.05], [16, 1.1], [32, 1.38], [64, 0.92]] as [number, number][] },
}
