"use client"

import { SwarmSelect } from "dots-swarm/ui"
import { Check, ChevronDown } from "lucide-react"
import { useReducedMotion } from "motion/react"
import { parseAsStringLiteral, useQueryState } from "nuqs"
import { Select } from "radix-ui"
import { useCallback, useEffect, useRef, useState } from "react"

import {
  vibeById,
  vibes,
  type Vibe,
} from "@/components/vibe-select/vibe-select-data"
import {
  boxOf,
  gather,
  parseColor,
  spill,
  type Box,
} from "@/components/vibe-select/vibe-swarm"

const vibeIds = vibes.map((vibe) => vibe.id)

// The resolved colour of a vibe's token, for the canvas.
const colorOf = (id: Vibe) =>
  parseColor(
    getComputedStyle(document.documentElement).getPropertyValue(
      `--vibe-${vibeById(id).token}`
    )
  )

// A select whose menu pours out of the trigger as pixels and, when you choose,
// breaks back up in the new vibe's colour and sinks into the label.
//
// Dots UI provides the control (Radix underneath: keyboard, focus, form value).
// Its built-in particle handoff is replaced by our own pixel swarm (vibe-swarm.ts),
// so the menu content is the plain Radix part, which has no handoff of its own.
export function VibeSelect() {
  const [value, setValue] = useQueryState(
    "vibe",
    parseAsStringLiteral(vibeIds).withDefault("obsidian")
  )
  const vibe = vibeById(value)
  const [open, setOpen] = useState(false)
  const reduced = useReducedMotion()

  const triggerRef = useRef<HTMLButtonElement>(null)
  const labelRef = useRef<HTMLSpanElement>(null)
  // Where the menu sat, kept for the gather (Radix removes it as it closes).
  const menuBox = useRef<Box>(undefined)
  // The value being chosen, which arrives just before the menu closes.
  const chosen = useRef<Vibe>(value)
  const stop = useRef<() => void>(undefined)
  useEffect(() => () => stop.current?.(), [])

  // The menu mounts hidden; once positioned, the swarm spills into it.
  const onMenu = useCallback(
    (menu: HTMLDivElement | null) => {
      if (!menu || reduced) return
      menu.style.opacity = "0"
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          const trigger = triggerRef.current
          if (!trigger || !menu.isConnected) return
          menuBox.current = boxOf(menu)
          stop.current?.()
          stop.current = spill(
            boxOf(trigger),
            menuBox.current,
            colorOf(chosen.current),
            (opacity) => (menu.style.opacity = String(opacity))
          )
        })
      )
    },
    [reduced]
  )

  // Closing (chosen or dismissed): the menu gathers into the label.
  const onOpenChange = (next: boolean) => {
    setOpen(next)
    if (next) {
      chosen.current = value
      return
    }
    const trigger = triggerRef.current
    const label = labelRef.current
    if (reduced || !menuBox.current || !trigger || !label) return
    label.style.opacity = "0"
    stop.current?.()
    stop.current = gather(
      menuBox.current,
      boxOf(trigger),
      boxOf(label),
      colorOf(chosen.current),
      (opacity) => (label.style.opacity = String(opacity))
    )
  }

  return (
    <SwarmSelect.Root
      value={value}
      open={open}
      onOpenChange={onOpenChange}
      onValueChange={(next) => {
        chosen.current = next as Vibe
        setValue(next as Vibe)
      }}
    >
      <SwarmSelect.Trigger
        ref={triggerRef}
        aria-label="Vibe"
        className="group h-10 w-58.5 min-w-0 justify-start gap-2.5 rounded-full border border-vibe-line bg-white px-4 text-sm text-vibe-ink shadow-[0_1px_2px_rgb(0_0_0/0.04)] outline-none focus-visible:border-vibe-ink/45"
      >
        <span className="text-vibe-muted">Vibe</span>
        <SwarmSelect.Value>
          <span ref={labelRef}>{vibe.label}</span>
        </SwarmSelect.Value>
        <SwarmSelect.Icon className="text-vibe-ink opacity-100">
          <ChevronDown
            className="size-3.5 transition-transform duration-200 group-data-[state=open]:rotate-180"
            strokeWidth={2.5}
          />
        </SwarmSelect.Icon>
      </SwarmSelect.Trigger>

      <SwarmSelect.Portal>
        <Select.Content
          ref={onMenu}
          position="popper"
          sideOffset={8}
          className="z-50 w-(--radix-select-trigger-width) overflow-hidden rounded-[10px] border border-vibe-line/70 bg-white p-1.5 shadow-[0_10px_30px_rgb(0_0_0/0.08)]"
        >
          <SwarmSelect.Viewport>
            {vibes.map((item) => (
              <SwarmSelect.Item
                key={item.id}
                value={item.id}
                className="h-8.75 rounded-md px-3 py-0 text-sm font-medium text-vibe-muted data-[highlighted]:bg-vibe-hover data-[state=checked]:text-vibe-ink"
              >
                <SwarmSelect.ItemText>{item.label}</SwarmSelect.ItemText>
                <SwarmSelect.ItemIndicator className="ml-auto text-vibe-ink">
                  <Check className="size-3.5" strokeWidth={2.5} />
                </SwarmSelect.ItemIndicator>
              </SwarmSelect.Item>
            ))}
          </SwarmSelect.Viewport>
        </Select.Content>
      </SwarmSelect.Portal>
    </SwarmSelect.Root>
  )
}
