"use client"

import { Users } from "lucide-react"
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useReducedMotion,
} from "motion/react"
import { useEffect, useRef, useState } from "react"
import { flushSync } from "react-dom"

import { GroupAvatar } from "@/components/create-group/create-group-avatar"
import {
  defaultColor,
  initials,
  personById,
} from "@/components/create-group/create-group-data"
import { GroupFooter } from "@/components/create-group/create-group-footer"
import { GroupHeader } from "@/components/create-group/create-group-header"
import {
  groupBodyHidden,
  groupBodyIn,
  groupBodyOut,
  groupBodyShown,
  groupCreatingMs,
  groupFinishSpring,
  groupFlySpring,
  groupPress,
  groupShellHeightSpring,
  groupShellSpring,
  groupViewHidden,
  groupViewIn,
  groupViewOut,
  groupViewShown,
} from "@/components/create-group/create-group-motion"
import { GroupName } from "@/components/create-group/create-group-name"
import { GroupPeople } from "@/components/create-group/create-group-people"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type Step = "button" | "people" | "name" | "creating" | "done"
type View = "button" | "card"
type Point = { x: number; y: number }
type Flight = { id: string; from: Point; to: Point }

const viewFor = (step: Step): View => (step === "button" ? "button" : "card")

export function CreateGroup() {
  const [step, setStep] = useState<Step>("button")
  const viewRef = useRef<View>("button")
  const [selected, setSelected] = useState<string[]>([])
  const [landed, setLanded] = useState<string[]>([])
  const [flights, setFlights] = useState<Flight[]>([])
  const [name, setName] = useState("")
  const [color, setColor] = useState(defaultColor)
  const [size, setSize] = useState<{ width: number; height: number }>()
  const cardRef = useRef<HTMLDivElement>(null)
  const timers = useRef<ReturnType<typeof setTimeout>[]>([])
  const reduced = useReducedMotion()
  const view = viewFor(step)
  const done = step === "done"

  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  const go = (next: Step) => {
    viewRef.current = viewFor(next)
    setStep(next)
  }

  // The shell follows the size of the view it's showing now. The outgoing view keeps
  // its size while it blurs away, so it's left out of the measurement.
  const measure = (forView: View) => (el: HTMLElement | null) => {
    if (!el) return
    const observer = new ResizeObserver(() => {
      if (viewRef.current === forView)
        setSize({ width: el.offsetWidth, height: el.offsetHeight })
    })
    observer.observe(el)
    return () => observer.disconnect()
  }

  const land = (id: string) => {
    setLanded((ids) => (ids.includes(id) ? ids : [...ids, id]))
    setFlights((all) => all.filter((flight) => flight.id !== id))
  }

  // Choosing someone sends a copy of their avatar from the row up into the header stack.
  const toggle = (id: string) => {
    if (selected.includes(id)) {
      setSelected((ids) => ids.filter((other) => other !== id))
      setLanded((ids) => ids.filter((other) => other !== id))
      setFlights((all) => all.filter((flight) => flight.id !== id))
      return
    }
    const card = cardRef.current
    const centre = (selector: string) => {
      const box = card?.querySelector(selector)?.getBoundingClientRect()
      const base = card?.getBoundingClientRect()
      return box && base
        ? {
            x: box.left + box.width / 2 - base.left,
            y: box.top + box.height / 2 - base.top,
          }
        : undefined
    }
    const from = centre(`[data-row-avatar="${id}"]`)
    // Render the stack slot (still invisible) so we know where the flight ends.
    flushSync(() => setSelected((ids) => [...ids, id]))
    const to = centre(`[data-stack-avatar="${id}"]`)
    if (!from || !to || reduced) return land(id)
    setFlights((all) => [...all, { id, from, to }])
  }

  const reset = () => {
    timers.current.forEach(clearTimeout)
    setSelected([])
    setLanded([])
    setFlights([])
    setName("")
    setColor(defaultColor)
    go("button")
  }

  const create = () => {
    if (!name.trim()) setName("New group")
    go("creating")
    timers.current.push(setTimeout(() => go("done"), groupCreatingMs))
  }

  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        // Content is pinned to the top: as the card grows or shrinks, the header stays
        // at the card's top edge instead of re-centring and jumping.
        className="relative flex items-start justify-center overflow-hidden bg-group-shell shadow-code-shell"
        initial={false}
        animate={{
          width: size?.width ?? "auto",
          height: size?.height ?? "auto",
          // Pills for the button and the finished group, a card in between.
          borderRadius: view === "card" && !done ? 26 : 25,
        }}
        transition={
          reduced
            ? { duration: 0 }
            : done
              ? groupFinishSpring
              : { ...groupShellSpring, height: groupShellHeightSpring }
        }
      >
        {/* Views share one grid cell, so the outgoing one blurs away in place while
            the shell resizes around it. */}
        <div className="grid shrink-0">
          <AnimatePresence initial={false}>
            <motion.div
              key={view}
              ref={measure(view)}
              className="col-start-1 row-start-1 self-start justify-self-center"
              initial={groupViewHidden}
              animate={groupViewShown}
              exit={{ ...groupViewHidden, transition: groupViewOut }}
              transition={groupViewIn}
            >
              {view === "button" && (
                <div className="p-[5px]">
                  <Button
                    asChild
                    className="h-10 gap-2 rounded-full bg-group-fill px-4 text-[14px] font-semibold text-group-ink hover:bg-group-fill active:not-aria-[haspopup]:translate-y-0"
                  >
                    <motion.button
                      type="button"
                      whileTap={groupPress}
                      onClick={() => go("people")}
                    >
                      <Users className="size-4" strokeWidth={2.25} />
                      New group
                    </motion.button>
                  </Button>
                </div>
              )}

              {view === "card" && (
                <div
                  ref={cardRef}
                  // Once the group is made only the header chip remains, and the
                  // card hugs it.
                  className={cn(
                    "relative flex flex-col gap-3",
                    done
                      ? "max-w-[264px] min-w-[188px] p-[5px]"
                      : "w-[264px] p-2"
                  )}
                >
                  <GroupHeader
                    title={step === "people" ? "Add people" : "Name the group"}
                    done={done}
                    name={name}
                    selected={selected}
                    landed={landed}
                    onClose={reset}
                  />
                  {/* popLayout: the outgoing content stops holding space, so the card
                      starts shrinking round the chip straight away. */}
                  <AnimatePresence mode="popLayout">
                    {!done && (
                      <motion.div
                        key="rest"
                        className="flex flex-col gap-3"
                        exit={{ ...groupBodyHidden, transition: groupBodyOut }}
                      >
                        <AnimatePresence mode="popLayout">
                          <motion.div
                            key={step === "people" ? "people" : "name"}
                            initial={groupBodyHidden}
                            animate={groupBodyShown}
                            exit={{
                              ...groupBodyHidden,
                              transition: groupBodyOut,
                            }}
                            transition={groupBodyIn}
                          >
                            {step === "people" ? (
                              <GroupPeople
                                selected={selected}
                                onToggle={toggle}
                              />
                            ) : (
                              <GroupName
                                name={name}
                                onName={setName}
                                color={color}
                                onColor={setColor}
                                onSubmit={create}
                              />
                            )}
                          </motion.div>
                        </AnimatePresence>
                        <GroupFooter
                          step={
                            step === "people"
                              ? "people"
                              : step === "name"
                                ? "name"
                                : "creating"
                          }
                          count={selected.length}
                          onNext={() => go("name")}
                          onBack={() => go("people")}
                          onCreate={create}
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {done && (
                    // The finished chip is the way back to the start.
                    <Button
                      type="button"
                      variant="ghost"
                      onClick={reset}
                      aria-label={`${name} created. Start again`}
                      className="absolute inset-0 h-auto rounded-full bg-transparent p-0 hover:bg-transparent"
                    />
                  )}

                  {/* Avatars in flight from a row to the header stack. */}
                  {flights.map((flight) => {
                    const person = personById(flight.id)
                    return (
                      <motion.div
                        key={flight.id}
                        aria-hidden
                        className="pointer-events-none absolute z-10 rounded-full ring-2 ring-group-shell"
                        style={{
                          left: flight.from.x - 12,
                          top: flight.from.y - 12,
                        }}
                        initial={{ x: 0, y: 0 }}
                        animate={{
                          x: flight.to.x - flight.from.x,
                          y: flight.to.y - flight.from.y,
                        }}
                        transition={groupFlySpring}
                        onAnimationComplete={() => land(flight.id)}
                      >
                        <GroupAvatar
                          text={initials(person.name)}
                          tone={person.color}
                        />
                      </motion.div>
                    )
                  })}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.div>
    </MotionConfig>
  )
}
