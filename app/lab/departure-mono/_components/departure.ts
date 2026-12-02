import localFont from "next/font/local"

// Departure Mono v1.500 by Helena Zhang (SIL OFL 1.1), served from
// public/lab/fonts/departure-mono with its licence beside it.
export const departure = localFont({
  src: "../../../../public/lab/fonts/departure-mono/DepartureMono-Regular.woff2",
  variable: "--font-departure",
  display: "swap",
})
