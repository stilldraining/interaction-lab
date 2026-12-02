"use client"

import dynamic from "next/dynamic"

// Rive's runtime touches window when it loads, so it only runs in the browser.
const StocksPanel = dynamic(() => import("./stocks-panel").then((m) => m.StocksPanel), {
  ssr: false,
  loading: () => <div className="aspect-[4/3] w-full max-w-180 rounded-2xl border border-border bg-muted/30" />,
})

export function RiveShell() {
  return <StocksPanel />
}
