"use client"

import { createSwitchController, Switch, SwitchThumb } from "@ui-sdk/react/switch"
import { useId, useRef, useState } from "react"

import { cn } from "@/lib/utils"

import { CradleRig, type CradleRigHandle } from "./cradle-rig"
import { ledClass, ledOnUiSdk, thumbClass, trackClass } from "./cradle-switch-classes"

// The cradle switch on UI SDK. The physics reports a side through the
// controller with reason "imperative", so the switch's state, its ARIA and the
// agent bridge all see the same change a press would make. Presses, keys and
// agent calls come back through onCheckedChange and kick the physics.
export function CradleUiSdk() {
  const labelId = useId()
  const [on, setOn] = useState(false)
  const [controller] = useState(() => createSwitchController())
  const rig = useRef<CradleRigHandle>(null)

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-baseline justify-between px-1 text-sm">
        <span id={labelId} className="font-medium text-foreground">
          Studio lights
        </span>
        <span className="font-mono text-xs text-muted-foreground">{on ? "on" : "off"}</span>
      </div>
      <CradleRig
        ref={rig}
        initialOn={false}
        onCommit={(side) => controller.setChecked(side > 0, { reason: "imperative" })}
      >
        <Switch
          aria-labelledby={labelId}
          checked={on}
          controller={controller}
          onCheckedChange={(next, details) => {
            setOn(next)
            // The physics' own report: the thumb is already there.
            if (details.reason === "imperative" && details.source !== "agent") return
            rig.current?.kick(next ? 1 : -1)
          }}
          className={trackClass}
        >
          <SwitchThumb data-cradle-thumb="" className={thumbClass}>
            <span aria-hidden="true" className={cn(ledClass, ledOnUiSdk)} />
          </SwitchThumb>
        </Switch>
      </CradleRig>
    </div>
  )
}
