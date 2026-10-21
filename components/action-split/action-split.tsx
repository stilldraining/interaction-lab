"use client"

import {
  ArrowDownLeft,
  ArrowUpRight,
  CircleUserRound,
  QrCode,
  type LucideIcon,
} from "lucide-react"
import { MotionConfig } from "motion/react"
import { parseAsStringLiteral, useQueryState } from "nuqs"
import { useState, type ReactNode } from "react"
import { toast } from "sonner"

import { ActionSplitGoo } from "@/components/action-split/action-split-goo"
import { ActionSplitPrimary } from "@/components/action-split/action-split-primary"
import { ActionSplitSlot } from "@/components/action-split/action-split-slot"

const modes = ["pay", "request"] as const

// A follow-up action: icon and label.
function Secondary({
  icon: Icon,
  children,
}: {
  icon: LucideIcon
  children: string
}) {
  return (
    <span className="flex items-center gap-1.5 px-2.5 text-[13px] font-semibold">
      <Icon className="size-4" strokeWidth={2.5} />
      {children}
    </span>
  )
}

type Slot = {
  key: string | null
  label?: string
  onClick?: () => void
  content?: ReactNode
}

// Two actions that split into contextual follow-ups. Three fixed slots (left,
// middle, right) each spring to fit what they hold, so the clicked action turns
// into its follow-up, a second one grows out of the gap, and the other action
// closes down to its circle, which becomes ✕ (action-split-primary.tsx).
// The pills are drawn by a goo layer behind the buttons, so they melt together
// as they pass close to each other (action-split-goo.tsx).
export function ActionSplit() {
  const [mode, setMode] = useQueryState("split", parseAsStringLiteral(modes))
  const [widths, setWidths] = useState<(number | undefined)[]>([])
  const [pressed, setPressed] = useState<number | null>(null)
  const close = () => setMode(null)
  // Which pill the middle one grows out of: Scan QR out of Request, Contact out of Pay.
  const emerge =
    mode === "pay" ? "right" : mode === "request" ? "left" : undefined
  const act = (name: string) => () => toast(name)

  const slots: Slot[] = [
    // Left: Pay, or Contact after Pay, or Pay closed down to ✕ after Request.
    mode === "pay"
      ? {
          key: "contact",
          onClick: act("Pay a contact"),
          content: <Secondary icon={CircleUserRound}>Contact</Secondary>,
        }
      : {
          key: "pay",
          label: mode === "request" ? "Close" : undefined,
          onClick: mode === "request" ? close : () => setMode("pay"),
          content: (
            <ActionSplitPrimary
              icon={ArrowUpRight}
              tone="bg-split-pay"
              label="Pay"
              closed={mode === "request"}
            />
          ),
        },
    // Middle: grows out of the gap. Scan QR after Pay, Contact after Request.
    mode === "pay"
      ? {
          key: "scan",
          onClick: act("Scan a QR code"),
          content: <Secondary icon={QrCode}>Scan QR</Secondary>,
        }
      : mode === "request"
        ? {
            key: "request-contact",
            onClick: act("Request from a contact"),
            content: <Secondary icon={CircleUserRound}>Contact</Secondary>,
          }
        : { key: null },
    // Right: Request, or Request closed down to ✕ after Pay, or My QR after Request.
    mode === "request"
      ? {
          key: "my-qr",
          onClick: act("Show my QR code"),
          content: <Secondary icon={QrCode}>My QR</Secondary>,
        }
      : {
          key: "request",
          label: mode === "pay" ? "Close" : undefined,
          onClick: mode === "pay" ? close : () => setMode("request"),
          content: (
            <ActionSplitPrimary
              icon={ArrowDownLeft}
              tone="bg-split-request"
              label="Request"
              closed={mode === "pay"}
            />
          ),
        },
  ]

  // The goo layer waits for the first measurements, so it doesn't grow in on load.
  // After that it stays mounted: a slot whose new content isn't measured yet keeps
  // its last width (or 0 for the middle), so every change springs.
  const [ready, setReady] = useState(false)
  if (
    !ready &&
    slots.every(
      (slot, index) => slot.key === null || widths[index] !== undefined
    )
  )
    setReady(true)

  return (
    <MotionConfig reducedMotion="user">
      <div className="grid">
        {ready && (
          <ActionSplitGoo
            pressed={pressed}
            slots={slots.map((slot, index) => ({
              width: widths[index],
              empty: slot.key === null,
              emerge: index === 1 ? emerge : undefined,
            }))}
          />
        )}
        <div
          role="group"
          aria-label="Payments"
          className="relative col-start-1 row-start-1 flex items-center gap-1.5 justify-self-center"
        >
          {slots.map((slot, index) => (
            <ActionSplitSlot
              key={index}
              contentKey={slot.key}
              label={slot.label}
              onClick={slot.onClick}
              onWidth={(width) =>
                setWidths((all) => {
                  if (all[index] === width) return all
                  const next = [...all]
                  next[index] = width
                  return next
                })
              }
              onPress={(on) => setPressed(on ? index : null)}
              emerge={index === 1 ? emerge : undefined}
            >
              {slot.content}
            </ActionSplitSlot>
          ))}
        </div>
      </div>
    </MotionConfig>
  )
}
