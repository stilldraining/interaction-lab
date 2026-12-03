import "@/components/lab-vendor/smoothui/smoothui.css"
import "@fontsource-variable/geist"
import "@fontsource-variable/geist-mono"

import { SmoothToast } from "./_components/smooth-toast"

export const metadata = { title: "Toast compare · SmoothUI" }

export default function Page() {
  return (
    <main className="relative h-dvh w-full overflow-hidden bg-[#0d0d0e]">
      <SmoothToast />
    </main>
  )
}
