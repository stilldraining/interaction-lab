// Shader colours for the wipe. Paper's components take colour strings, not CSS
// variables, so these live here; the DOM colours are tokens in globals.css.

// Thin-film edge: pink, green, blue, as on a soap bubble.
// Module-level so the array keeps its identity: Paper's components are memoised
// on their props and rebuild every uniform when one changes.
export const smokeRingColors = ["#ffffff", "#ff7ad9", "#7dffb2", "#6fb6ff", "#ff7ad900"]

// SmokeRing scales its uv by (0.8 + 1.2 × noise), which pulls the visible edge
// inside the radius uniform. Pushing the uniform out by this factor lines it up
// with the reveal mask. Found by eye.
export const smokeRingScale = 1.3

// Motion for the wipe, in seconds.
export const wipeTiming = {
  orb: 0.32, // button label collapses into the orb
  sweep: 0.95, // ring travels from the orb past the far corner
  fade: 0.35, // ring fades after the sweep
}
