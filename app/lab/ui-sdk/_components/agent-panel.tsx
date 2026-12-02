"use client"

import { createAgent } from "@ui-sdk/react/agent"
import { useState } from "react"

import { Button } from "@/components/ui/button"

// What an in-page agent sees and does through UI SDK's bridge: snapshot() lists
// the UI SDK components on the page with their labels, state and actions;
// act() calls an action by label. The Radix switch isn't in the snapshot.
let agent: ReturnType<typeof createAgent> | undefined
const getAgent = () => (agent ??= createAgent())

export function AgentPanel() {
  const [out, setOut] = useState("Press Read the page.")

  const read = () => setOut(JSON.stringify(getAgent().snapshot(), null, 2))
  const set = async (checked: boolean) => {
    const result = await getAgent().act({
      steps: [{ ref: "Studio lights", action: "setChecked", args: [checked] }],
    })
    setOut(JSON.stringify(result, null, 2))
  }

  return (
    <div className="flex w-full max-w-160 flex-col gap-3">
      <div className="flex flex-wrap gap-2">
        <Button variant="outline" size="sm" onClick={read}>
          Read the page
        </Button>
        <Button variant="outline" size="sm" onClick={() => set(true)}>
          Agent: lights on
        </Button>
        <Button variant="outline" size="sm" onClick={() => set(false)}>
          Agent: lights off
        </Button>
      </div>
      <pre className="max-h-64 overflow-auto rounded-xl bg-cradle-bar p-4 font-mono text-xs text-cradle-stage">{out}</pre>
    </div>
  )
}
