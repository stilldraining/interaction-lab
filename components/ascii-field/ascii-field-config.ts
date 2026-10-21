// The ASCII field's look and motion. See reference/ascii-field/SPEC.md. Tune here.

// Characters from low to high value. Below `threshold` a cell is blank.
export const asciiRamp = "#%!'?>=+$CASIEFD"
export const asciiThreshold = 0.45
// How hard values above the threshold are pushed toward the top of the ramp, so
// blob interiors fill with solid letters and only the edges show symbols.
export const asciiContrast = 1.7

// Grid cell, px, and the monospace size drawn in it.
export const asciiCell = { width: 6.25, height: 10.5, font: 7.5 }

// Noise scale per column and row, and how fast it flows (per second).
// (y is x scaled by the cell's aspect, so shapes stay round.)
export const asciiScale = { x: 0.045, y: 0.076, speed: 0.16 }

// Colour stops by value (0 at the threshold, 1 at the peak), per card tone.
export const asciiTones = {
  dark: ["#2a2c5c", "#4a5dff", "#e6e9f5"],
  blue: ["#5f8cf5", "#8fc4f5", "#c8f2ff"],
} as const

export type AsciiTone = keyof typeof asciiTones
