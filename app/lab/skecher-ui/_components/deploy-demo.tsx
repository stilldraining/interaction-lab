"use client"

import { RotateCcw } from "lucide-react"
import { useEffect, useState } from "react"

import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"

import { DeploymentProcess, type DeploymentStage, type DeploymentStatus } from "./deployment-process"

// Drives Skecher's DeploymentProcess with a fake build: each stage runs for its
// estimate, then the next takes the front. "Fail at Building" stops it there,
// like the "Fail the build next time" toggle in Atlas study 4.
const stages: DeploymentStage[] = [
  { id: "init", label: "Initializing", estimate: 1400, logs: ["Allocating build machine…", "Restoring cache (212 MB)"] },
  { id: "clone", label: "Cloning", estimate: 1800, logs: ["Cloning github.com/lab/site…", "Checked out 8f3c2e1"] },
  { id: "install", label: "Installing", estimate: 3200, logs: ["Resolving 1,284 packages…", "Linked 1,284 packages in 2.1s"] },
  { id: "build", label: "Building", estimate: 4200, logs: ["Compiling 312 modules…", "Generating static pages (24/24)"] },
  { id: "deploy", label: "Deploying", estimate: 2200, logs: ["Uploading build output…", "Assigning domains"] },
]

const failAt = 3

export function DeployDemo() {
  const [active, setActive] = useState(0)
  const [status, setStatus] = useState<DeploymentStatus>("running")
  const [fail, setFail] = useState(false)
  const [run, setRun] = useState(0)

  useEffect(() => {
    if (status !== "running") return
    const timer = setTimeout(() => {
      if (fail && active === failAt) setStatus("error")
      else if (active === stages.length - 1) setStatus("ready")
      else setActive(active + 1)
    }, stages[active].estimate)
    return () => clearTimeout(timer)
  }, [active, status, fail, run])

  function restart() {
    setActive(0)
    setStatus("running")
    setRun((n) => n + 1)
  }

  return (
    <div className="flex w-full max-w-md flex-col gap-6">
      {/* key: a fresh deck per run, so the stage timers restart from zero */}
      <DeploymentProcess key={run} stages={stages} activeIndex={active} status={status} />
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Checkbox id="fail" checked={fail} onCheckedChange={(v) => setFail(v === true)} />
          <Label htmlFor="fail" className="text-xs text-muted-foreground">
            Fail at Building
          </Label>
        </div>
        <Button variant="outline" size="sm" onClick={restart}>
          <RotateCcw /> Restart
        </Button>
      </div>
    </div>
  )
}
