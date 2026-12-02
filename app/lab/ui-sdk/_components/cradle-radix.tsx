"use client"

import { Switch as SwitchPrimitive } from "radix-ui"
import { useId, useRef, useState } from "react"

import { cn } from "@/lib/utils"

import { CradleRig, type CradleRigHandle } from "./cradle-rig"
import { ledClass, ledOnRadix, thumbClass, trackClass } from "./cradle-switch-classes"

// The same cradle switch on Radix, for comparison. Radix has no controller and
// no change reasons: the physics sets React state directly, and every
// onCheckedChange is a user press, so it always kicks the physics.
export function CradleRadix() {
  const labelId = useId()
  const [on, setOn] = useState(false)
  const rig = useRef<CradleRigHandle>(null)

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-baseline justify-between px-1 text-sm">
        <span id={labelId} className="font-medium text-foreground">
          Desk lamp
        </span>
        <span className="font-mono text-xs text-muted-foreground">{on ? "on" : "off"}</span>
      </div>
      <CradleRig ref={rig} initialOn={false} onCommit={(side) => setOn(side > 0)}>
        <SwitchPrimitive.Root
          aria-labelledby={labelId}
          checked={on}
          onCheckedChange={(next) => {
            setOn(next)
            rig.current?.kick(next ? 1 : -1)
          }}
          className={trackClass}
        >
          <SwitchPrimitive.Thumb data-cradle-thumb="" className={thumbClass}>
            <span aria-hidden="true" className={cn(ledClass, ledOnRadix)} />
          </SwitchPrimitive.Thumb>
        </SwitchPrimitive.Root>
      </CradleRig>
    </div>
  )
}
