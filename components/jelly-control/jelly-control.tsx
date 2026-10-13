"use client"

import { X } from "lucide-react"
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useReducedMotion,
} from "motion/react"
import { useEffect, useRef, useState } from "react"

import { JellyBlob } from "@/components/jelly-control/jelly-blob"
import { JellyCompose } from "@/components/jelly-control/jelly-control-compose"
import {
  jellyHidden,
  jellyIconHidden,
  jellyIconShown,
  jellyIconSwap,
  jellyIn,
  jellyMotion,
  jellyOut,
  jellyPress,
  jellyShown,
  jellySwallowMs,
  jellyTrack,
  type JellyVariant,
} from "@/components/jelly-control/jelly-control-motion"
import {
  jellyTheme,
  type JellyTheme,
} from "@/components/jelly-control/jelly-control-theme"
import { Button } from "@/components/ui/button"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { cn } from "@/lib/utils"

const options = [
  { id: "realism", label: "Realism" },
  { id: "multi", label: "Multi-speaker" },
  { id: "native", label: "Native" },
] as const
type Option = (typeof options)[number]["id"]

// Rounded play and pause glyphs, as in the reference.
function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className="size-full">
      <path
        d="M7.5 5.2v13.6c0 .8.9 1.3 1.6.9l10.4-6.8c.6-.4.6-1.3 0-1.7L9.1 4.3c-.7-.4-1.6.1-1.6.9Z"
        fill="currentColor"
      />
    </svg>
  )
}
function PauseIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className="size-full">
      <rect
        x="5.5"
        y="4"
        width="4.5"
        height="16"
        rx="1.5"
        fill="currentColor"
      />
      <rect x="14" y="4" width="4.5" height="16" rx="1.5" fill="currentColor" />
    </svg>
  )
}

const iconSwap = {
  initial: jellyIconHidden,
  animate: jellyIconShown,
  exit: jellyIconHidden,
  transition: jellyIconSwap,
}

export function JellyControl({
  variant = "jelly",
  theme = "glass",
}: {
  variant?: JellyVariant
  theme?: JellyTheme
}) {
  const look = jellyTheme[theme]
  const [open, setOpen] = useState(false)
  // Try it: the bar becomes a text field until the text is sent.
  const [composing, setComposing] = useState(false)
  // Closing, step one: the content blurs out and the pill fills the bar.
  const [closing, setClosing] = useState(false)
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined)
  const reduced = useReducedMotion()
  useEffect(() => () => clearTimeout(closeTimer.current), [])
  const [active, setActive] = useState<Option>("realism")
  const [playing, setPlaying] = useState(true)
  const [size, setSize] = useState<{ width: number; height: number }>()
  const rowRef = useRef<HTMLDivElement>(null)
  const fieldRef = useRef<HTMLDivElement>(null)
  const optionRefs = useRef<Partial<Record<Option, HTMLButtonElement | null>>>(
    {}
  )

  // The track follows the row's size.
  const measureRow = (el: HTMLDivElement | null) => {
    rowRef.current = el
    if (!el) return
    const observer = new ResizeObserver(() =>
      setSize({ width: el.offsetWidth, height: el.offsetHeight })
    )
    observer.observe(el)
    return () => observer.disconnect()
  }

  const show = () => {
    setActive("realism")
    setPlaying(true)
    setComposing(false)
    setOpen(true)
  }
  // Step two: the bar closes, and the pill and track gather in together.
  const close = () => {
    if (closing) return
    setClosing(true)
    closeTimer.current = setTimeout(
      () => {
        setClosing(false)
        setComposing(false)
        setOpen(false)
      },
      reduced ? 0 : jellySwallowMs
    )
  }
  // The circle turns back to play as soon as closing starts, before it shrinks.
  const showX = open && !closing
  const activeLabel = options.find((option) => option.id === active)!.label

  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        className={cn(
          "relative flex items-center justify-start overflow-hidden",
          look.track,
          open && !closing ? look.trackFill : look.trackBare
        )}
        style={{ borderRadius: 999 }}
        initial={false}
        animate={{
          width: size?.width ?? "auto",
          height: size?.height ?? "auto",
        }}
        transition={jellyTrack}
      >
        <div
          ref={measureRow}
          className={cn(
            "relative flex w-max shrink-0 items-center",
            open ? "gap-1.5 p-1.5" : "gap-4 py-2.5 pr-7 pl-2.5"
          )}
        >
          {/* Play when closed, close when open; it stays put through the morph and the
              track grows out to the right of it. */}
          <Button
            asChild
            size="icon"
            className={cn(
              "relative z-10 shrink-0 rounded-full p-0 transition-colors",
              look.solid,
              open ? "size-11" : "size-7"
            )}
          >
            <motion.button
              type="button"
              aria-label={open ? "Close samples" : "Play Eleven v4 samples"}
              onClick={open ? close : show}
              whileTap={jellyPress}
              // Its box changes size at once (so the options land in place and the
              // white pill gets one target); layout animates the change with a transform.
              layout
              style={{ borderRadius: 999 }}
              transition={jellyTrack}
            >
              <span className="relative grid size-4 place-items-center">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={showX ? "close" : "play"}
                    className={cn("grid", showX ? "size-4" : "size-3")}
                    {...iconSwap}
                  >
                    {showX ? (
                      <X className="size-4" strokeWidth={2.75} />
                    ) : (
                      <PlayIcon />
                    )}
                  </motion.span>
                </AnimatePresence>
              </span>
            </motion.button>
          </Button>

          <AnimatePresence mode="popLayout" initial={false}>
            {open && composing ? (
              <JellyCompose
                key="compose"
                label={activeLabel}
                fieldRef={fieldRef}
                fieldClass={look.field}
                solidClass={look.solid}
                // Sending plays the text in the chosen option.
                onSend={() => {
                  setPlaying(true)
                  setComposing(false)
                }}
                onCancel={() => setComposing(false)}
                hidden={closing}
              />
            ) : open ? (
              <motion.div
                key="open"
                className="relative z-10 flex items-center gap-1.5"
                initial={jellyHidden}
                animate={closing ? jellyHidden : jellyShown}
                exit={{ ...jellyHidden, transition: jellyOut }}
                transition={closing ? jellyOut : jellyIn}
              >
                <ToggleGroup
                  type="single"
                  spacing={1.5}
                  aria-label="Voice sample"
                  value={active}
                  // Tapping the playing option again pauses it.
                  onValueChange={(value) => {
                    if (!value) return setPlaying((on) => !on)
                    setActive(value as Option)
                    setPlaying(true)
                  }}
                >
                  {options.map((option) => {
                    const isActive = option.id === active
                    return (
                      <ToggleGroupItem
                        key={option.id}
                        value={option.id}
                        ref={(el) => {
                          optionRefs.current[option.id] = el
                        }}
                        aria-label={`${option.label}${isActive && playing ? ", playing" : ""}`}
                        className={cn(
                          "h-11 gap-2.5 rounded-full px-5 text-[15px] font-medium transition-colors duration-200 hover:bg-transparent aria-pressed:bg-transparent data-[state=on]:bg-transparent",
                          look.option
                        )}
                      >
                        <span className="relative grid size-3.5 place-items-center">
                          <AnimatePresence mode="popLayout" initial={false}>
                            <motion.span
                              key={isActive && playing ? "pause" : "play"}
                              className="grid size-3.5"
                              {...iconSwap}
                            >
                              {isActive && playing ? (
                                <PauseIcon />
                              ) : (
                                <PlayIcon />
                              )}
                            </motion.span>
                          </AnimatePresence>
                        </span>
                        {option.label}
                      </ToggleGroupItem>
                    )
                  })}
                </ToggleGroup>
                <Button
                  className={cn(
                    "h-11 rounded-full px-5 text-[15px] font-medium transition-colors",
                    look.solid
                  )}
                  onClick={() => setComposing(true)}
                >
                  Try it
                </Button>
              </motion.div>
            ) : (
              <motion.button
                key="closed"
                type="button"
                onClick={show}
                tabIndex={-1}
                aria-hidden
                className={cn(
                  "relative z-10 cursor-pointer text-[16px] whitespace-nowrap",
                  look.label
                )}
                initial={jellyHidden}
                animate={jellyShown}
                exit={{ ...jellyHidden, transition: jellyOut }}
                transition={jellyIn}
              >
                Play Eleven v4 samples
              </motion.button>
            )}
          </AnimatePresence>

          {/* The white pill: the whole control when closed, the chosen option when open,
              the text field while trying it.
              It sits last so the option refs are attached before it measures; z-10 on the
              content keeps it underneath. */}
          <JellyBlob
            watch={
              !open
                ? "closed"
                : closing
                  ? "closing"
                  : composing
                    ? "compose"
                    : `open-${active}`
            }
            getTarget={(row) =>
              !open || closing
                ? row
                : composing
                  ? fieldRef.current
                  : optionRefs.current[active]
            }
            // Closed, the pill is the whole control: it moves with the track.
            whole={open ? undefined : jellyTrack}
            motion={jellyMotion[variant]}
            className={look.pill}
          />
        </div>
      </motion.div>
    </MotionConfig>
  )
}
