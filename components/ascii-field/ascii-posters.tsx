import { Asterisk } from "lucide-react"

import { AsciiField } from "@/components/ascii-field/ascii-field"
import { Card } from "@/components/ui/card"

const poster =
  "relative h-120 w-67.5 shrink-0 gap-0 overflow-hidden rounded-[14px] border-0 p-0 text-white shadow-none ring-0"

// Two poster cards with a flowing ASCII field. The layout follows the reference;
// the copy is neutral placeholder text (the reference is a real brand's poster).
export function AsciiPosters() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-5.5">
      <Card className={`${poster} bg-ascii-dark`}>
        <div className="relative z-10 px-4 pt-5">
          <p className="text-[26px] leading-none font-bold tracking-tight">
            Fieldwork
          </p>
          <p className="mt-0.5 text-[10px] leading-none font-medium">Studio</p>
          <p className="mt-5 text-[20px] leading-[1.1] font-medium tracking-tight">
            Where signal slowly turns into shape
          </p>
        </div>
        <AsciiField
          tone="dark"
          seed={7}
          className="absolute inset-x-0 bottom-0 h-2/3"
        />
      </Card>

      <Card className={`${poster} bg-ascii-blue`}>
        <AsciiField
          tone="blue"
          seed={19}
          className="absolute inset-x-0 top-0 h-3/4"
        />
        <div className="absolute inset-x-0 bottom-0 z-10 px-4 pb-5">
          <Asterisk className="size-7" strokeWidth={3} aria-hidden />
          <p className="mt-3 text-[20px] leading-[1.1] font-medium tracking-tight">
            A study in ASCII motion
          </p>
        </div>
      </Card>
    </div>
  )
}
