// Shared look for the switch inside the cradle, so both versions are pixel
// identical and only the behaviour library differs. The track sits on the row
// of balls (stage centre 320, row 248): 96 × 52, thumb travel 52, thumb 44.
// State selectors differ: UI SDK sets data-checked, Radix sets data-state.

export const trackClass =
  "absolute top-[222px] left-[272px] h-13 w-24 rounded-full bg-cradle-track shadow-cradle-track outline-none focus-visible:ring-3 focus-visible:ring-cradle-on/60"

export const thumbClass =
  "absolute top-1 left-6.5 grid size-11 place-items-center rounded-full bg-(image:--cradle-chrome) shadow-cradle-ball"

// The LED inside the thumb.
export const ledClass = "size-2.5 rounded-full bg-cradle-led transition-[background-color,box-shadow] duration-300"
export const ledOnUiSdk = "in-data-checked:bg-cradle-on in-data-checked:shadow-cradle-led"
export const ledOnRadix = "in-data-[state=checked]:bg-cradle-on in-data-[state=checked]:shadow-cradle-led"
