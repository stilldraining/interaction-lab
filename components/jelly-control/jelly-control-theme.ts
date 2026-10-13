// Looks for the jelly control (Tailwind classes; colours live in globals.css).
//   glass - dark stage, frosted track and pill, white buttons
//   light - the reference: grey track, white pill, black buttons
export const jellyThemes = ["glass", "light"] as const
export type JellyTheme = (typeof jellyThemes)[number]

type JellyThemeClasses = {
  stage: string
  // The track always keeps its blur and outer shadow. Its fill and inner edge show
  // only while open: closed, the pill is the whole control, so there is one shape,
  // not a pill nested just inside a track.
  track: string
  trackFill: string
  trackBare: string
  pill: string
  // The play/close circle and Try it.
  solid: string
  option: string
  label: string
  // The Try it text field.
  field: string
}

export const jellyTheme: Record<JellyTheme, JellyThemeClasses> = {
  glass: {
    stage: "bg-jelly-glass-stage",
    track:
      "backdrop-blur-2xl backdrop-saturate-150 transition-[background-color,box-shadow] duration-200",
    trackFill:
      "bg-white/6 shadow-[inset_0_1px_0_rgb(255_255_255/0.14),inset_0_0_0_1px_rgb(255_255_255/0.08),0_12px_40px_rgb(0_0_0/0.45)]",
    trackBare:
      "bg-white/0 shadow-[inset_0_1px_0_rgb(255_255_255/0),inset_0_0_0_1px_rgb(255_255_255/0),0_12px_40px_rgb(0_0_0/0.45)]",
    pill: "bg-white/16 shadow-[inset_0_1px_0_rgb(255_255_255/0.35),inset_0_0_0_1px_rgb(255_255_255/0.12),0_4px_14px_rgb(0_0_0/0.25)]",
    solid: "bg-white text-jelly-ink hover:bg-white/85",
    option:
      "text-white/55 hover:text-white data-[state=on]:text-white focus-visible:ring-white/40",
    label: "text-white",
    field: "text-white caret-white placeholder:text-white/45",
  },
  light: {
    stage: "bg-jelly-stage",
    track:
      "shadow-[0_4px_18px_rgb(0_0_0/0.07)] transition-[background-color] duration-200",
    trackFill: "bg-jelly-track",
    trackBare: "bg-jelly-track/0",
    pill: "bg-jelly-pill",
    solid: "bg-jelly-ink text-white hover:bg-jelly-ink/85",
    option:
      "text-jelly-muted hover:text-jelly-ink data-[state=on]:text-jelly-ink",
    label: "text-jelly-ink",
    field: "text-jelly-ink placeholder:text-jelly-muted",
  },
}
