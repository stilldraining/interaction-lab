// The colour passes the island can use after rendering (see pixel-post.ts).
// Kept free of imports so the server-rendered stage can read it without
// pulling in three.js or postprocessing.
export const postModes = ["off", "depth", "srgb", "dither"] as const
export type PostMode = (typeof postModes)[number]
