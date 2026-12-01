// Library defaults and named presets, for scripts/analyse.mjs to compare a measured
// move against. A close match is evidence of which library (or which copy-pasted
// curve) produced the animation; no close match points to hand-tuned values.
//
// Springs are { stiffness, damping, mass }. Eases are cubic-bezier control points;
// their duration is fitted, since every library lets you set it.

export const springPresets = [
  // Motion (framer-motion): a transform animated with no transition gets this.
  { name: "Motion default for x/y/rotate (no transition set)", stiffness: 500, damping: 25, mass: 1 },
  // Motion: `type: "spring"` with nothing else.
  { name: 'Motion `type: "spring"` defaults', stiffness: 100, damping: 10, mass: 1 },
  { name: "Motion `visualDuration: 0.3, bounce: 0.3` (duration defaults)", visual: [0.3, 0.3] },
  // react-spring configs (tension = stiffness, friction = damping).
  { name: "react-spring config.default", stiffness: 170, damping: 26, mass: 1 },
  { name: "react-spring config.gentle", stiffness: 120, damping: 14, mass: 1 },
  { name: "react-spring config.wobbly", stiffness: 180, damping: 12, mass: 1 },
  { name: "react-spring config.stiff", stiffness: 210, damping: 20, mass: 1 },
  { name: "react-spring config.slow", stiffness: 280, damping: 60, mass: 1 },
  // SwiftUI-style presets, as Motion would express them (often copied to the web).
  { name: "SwiftUI .smooth (0.5s, bounce 0)", perceptual: [0.5, 0] },
  { name: "SwiftUI .snappy (0.5s, bounce 0.15)", perceptual: [0.5, 0.15] },
  { name: "SwiftUI .bouncy (0.5s, bounce 0.3)", perceptual: [0.5, 0.3] },
]

export const easePresets = [
  // CSS keywords.
  { name: "CSS ease", curve: [0.25, 0.1, 0.25, 1] },
  { name: "CSS ease-in", curve: [0.42, 0, 1, 1] },
  { name: "CSS ease-out / Motion easeOut", curve: [0, 0, 0.58, 1] },
  { name: "CSS ease-in-out / Motion easeInOut", curve: [0.42, 0, 0.58, 1] },
  { name: "linear", curve: [0, 0, 1, 1] },
  // Motion's default tween (non-transform values, 0.3s).
  { name: "Motion default tween ease", curve: [0.25, 0.1, 0.35, 1] },
  { name: "Motion backOut", curve: [0.33, 1.53, 0.69, 0.99] },
  // Tailwind (v3 and v4 share these).
  { name: "Tailwind ease-out", curve: [0, 0, 0.2, 1] },
  { name: "Tailwind ease-in-out / default transition", curve: [0.4, 0, 0.2, 1] },
  { name: "Tailwind ease-in", curve: [0.4, 0, 1, 1] },
  // Material.
  { name: "Material standard", curve: [0.2, 0, 0, 1] },
  { name: "Material emphasized decelerate", curve: [0.05, 0.7, 0.1, 1] },
  // easings.net (GSAP's power1-4.out are the quad to quint shapes).
  { name: "easeOutQuad / GSAP power1.out (GSAP's default)", curve: [0.5, 1, 0.89, 1] },
  { name: "easeOutCubic / GSAP power2.out", curve: [0.33, 1, 0.68, 1] },
  { name: "easeOutQuart / GSAP power3.out", curve: [0.25, 1, 0.5, 1] },
  { name: "easeOutQuint / GSAP power4.out", curve: [0.22, 1, 0.36, 1] },
  { name: "easeOutExpo", curve: [0.16, 1, 0.3, 1] },
  { name: "easeOutCirc", curve: [0, 0.55, 0.45, 1] },
  { name: "easeOutBack", curve: [0.34, 1.56, 0.64, 1] },
  { name: "easeInOutCubic", curve: [0.65, 0, 0.35, 1] },
  { name: "easeInOutQuart", curve: [0.76, 0, 0.24, 1] },
  { name: "easeInOutExpo", curve: [0.87, 0, 0.13, 1] },
  // Popular hand-picked curves.
  { name: "iOS sheet / Vaul drawer", curve: [0.32, 0.72, 0, 1] },
]
