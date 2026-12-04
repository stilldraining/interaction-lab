"use client"

import { AnimatePresence, motion, MotionConfig } from "motion/react"
import { useEffect, useRef, useState, useSyncExternalStore } from "react"

import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import {
  card,
  clipStamps,
  clockStart,
  deck,
  failAt,
  failColour,
  motion as m,
  stages,
  timing,
  type Stage,
} from "@/components/deployment-deck/deck-config"
import { CheckDisc } from "@/components/deployment-deck/deck-icons"
import { LedBar } from "@/components/deployment-deck/led-bar"

import "./deck-fonts.css"

type Phase = "pending" | "running" | "done" | "failed"
const mono = "font-['Deck_Mono',ui-monospace,monospace]"
const total = stages.reduce((s, st) => s + st.seconds, 0)
const DONE = stages.length // the Deployed card's index

const two = (n: number, w = 2) => String(Math.floor(n)).padStart(w, "0")
function clock(ms: number) {
  const s = ms / 1000
  return `${two((s / 3600) % 24)}:${two((s / 60) % 60)}:${two(s % 60)}.${two(ms % 1000, 3)}`
}

// Where a card sits for a level: 0 the front, 1–3 rows above (each a scaled card
// whose header shows), −1…−3 cards still to come peeking below. CSS px in the
// deck's fixed box; scale about the card's top centre.
function place(level: number, rows: number, dpr = 1) {
  const frontTop = deck.anchor + rows * (deck.row / 2)
  // Cards rest on whole device pixels: a card on a fractional one is resampled when
  // drawn, which blurs the LED cells on 125 % and 175 % screens.
  const snap = (y: number) => Math.round(y * dpr) / dpr
  if (level >= 0) return { y: snap(frontTop - level * deck.row), scale: 1 - (level * deck.rowInset * 2) / deck.width }
  const j = -level
  const scale = 1 - (deck.peekInsets[j - 1] * 2) / deck.width
  return { y: snap(frontTop + deck.front + j * deck.peekGap - deck.front * scale), scale }
}

// The screen's device pixel ratio, kept current when the window moves between screens.
const subscribeDpr = (onChange: () => void) => {
  const query = window.matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`)
  query.addEventListener("change", onChange)
  return () => query.removeEventListener("change", onChange)
}
const useDpr = () => useSyncExternalStore(subscribeDpr, () => window.devicePixelRatio || 1, () => 1)

// A blur swap for a line of text.
function Swap({ id, children, className }: { id: string; children: React.ReactNode; className?: string }) {
  return (
    <AnimatePresence mode="popLayout" initial={false}>
      <motion.span
        key={id}
        className={`block truncate ${className ?? ""}`}
        initial={{ opacity: 0, filter: "blur(4px)", y: 4 }}
        animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
        exit={{ opacity: 0, filter: "blur(4px)", y: -6, transition: { duration: 0.05 } }}
        transition={{ duration: m.logSwap }}
      >
        {children}
      </motion.span>
    </AnimatePresence>
  )
}

// A quarter arc of the stage colour on a faint track, one clockwise turn a second.
// Driven by rAF so frozen-clock captures see it turn.
function Spinner({ colour }: { colour: string }) {
  const ref = useRef<SVGSVGElement>(null)
  useEffect(() => {
    let raf = 0
    const spin = (now: number) => {
      if (ref.current) ref.current.style.transform = `rotate(${((now / 1000) % 1) * 360}deg)`
      raf = requestAnimationFrame(spin)
    }
    raf = requestAnimationFrame(spin)
    return () => cancelAnimationFrame(raf)
  }, [])
  return (
    <svg ref={ref} viewBox="0 0 12 12" className="size-[11.8px]" aria-hidden>
      <circle cx="6" cy="6" r="5.15" fill="none" stroke={colour} strokeOpacity={0.28} strokeWidth={1.5} />
      <circle cx="6" cy="6" r="5.15" fill="none" stroke={colour} strokeWidth={1.5} strokeDasharray="8.1 24.3" strokeLinecap="round" />
    </svg>
  )
}

function Cross() {
  return (
    <svg viewBox="0 0 12 12" className="size-[11px]" aria-hidden>
      <path d="M2 2l8 8M10 2l-8 8" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" />
    </svg>
  )
}

// stoicdesignn's deployment deck: a build told as a deck of stage cards. As a
// stage finishes, the next card slides up over it from the deck, leaving its header
// as a row on top (the old card lifts a little and settles back), and the row is
// washed in the stage's colour. The front card's LED bar eases towards full in the
// stage colour. It ends on a "Deployed" summary, or, with "Fail the build next
// time" ticked, on red static at Building.
export function DeploymentDeck() {
  const dpr = useDpr()
  const [run, setRun] = useState(0)
  const [phase, setPhase] = useState<Phase>("pending")
  // The front stage, and the one before the last fold (null after a reset), so a
  // fold can pick each card's path.
  const [step, setStep] = useState<{ active: number; prev: number | null }>({ active: 0, prev: null })
  const setActive = (i: number) => setStep((s) => ({ active: i, prev: s.active }))
  const active = step.active
  const [failNext, setFailNext] = useState(false)
  const [logIndex, setLogIndex] = useState(0)
  const [starts, setStarts] = useState<number[]>([])
  const [failedAt, setFailedAt] = useState<number>()
  const [now, setNow] = useState(0)
  const [clockZero, setClockZero] = useState<number | null>(null)
  // As the Deployed card arrives, the Deploying card stays on top for a moment
  // while its body blurs out.
  const [handingOver, setHandingOver] = useState(false)

  // One run: every change is a timer from the run's start.
  useEffect(() => {
    const first = run === 0
    const willFail = failNext
    const timers: ReturnType<typeof setTimeout>[] = []
    if (first) timers.push(setTimeout(() => setPhase("running"), timing.pending * 1000))
    let at = 0
    stages.forEach((st, i) => {
      // A failing run stops at Building: schedule nothing after it (a delay of
      // Infinity overflows and fires at once).
      if (!Number.isFinite(at)) return
      const seconds = st.seconds + (first && i === 0 ? timing.lead : 0)
      const startAt = at
      timers.push(
        setTimeout(
          () => {
            const t = performance.now()
            setClockZero((z) => z ?? t + (first ? timing.lead * 1000 : 0))
            setActive(i)
            setLogIndex(0)
            setStarts((s) => Object.assign([...s], { [i]: t }))
            st.logs.slice(1).forEach((_, k) => {
              const when = (k + 1) * timing.logBeat
              if (when < seconds) timers.push(setTimeout(() => setLogIndex(k + 1), when * 1000))
            })
            if (willFail && i === failAt.stage)
              timers.push(
                setTimeout(() => {
                  setFailedAt(performance.now())
                  setPhase("failed")
                }, failAt.after * 1000),
              )
          },
          (first ? timing.pending : 0) * 1000 + startAt * 1000,
        ),
      )
      at += seconds
      if (willFail && i === failAt.stage) at = Infinity
    })
    if (Number.isFinite(at))
      timers.push(
        setTimeout(() => {
          setActive(DONE)
          setHandingOver(true)
          timers.push(setTimeout(() => setHandingOver(false), m.doneHold * 1000))
          setPhase("done")
        }, ((first ? timing.pending : 0) + at) * 1000),
      )
    const tick = setInterval(() => setNow(performance.now()), 100)
    return () => {
      timers.forEach(clearTimeout)
      clearInterval(tick)
    }
    // A new run starts only from Redeploy.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [run])

  const redeploy = () => {
    setPhase("running")
    setStep({ active: 0, prev: null })
    setLogIndex(0)
    setStarts([])
    setFailedAt(undefined)
    setHandingOver(false)
    setRun((n) => n + 1)
  }

  const failed = phase === "failed"
  const rows = Math.min(deck.maxRows, active)
  const remaining = phase === "done" ? 0 : stages.length - 1 - active
  const frontTop = place(0, rows, dpr).y


  const header = (st: Stage | null, level: number, i: number, enteringAt: boolean) => {
    const isFront = level === 0
    const red = isFront && failed
    const Icon = st?.icon
    const lead = run === 0 && i === 0 ? timing.lead : 0
    const elapsed = starts[i] !== undefined ? Math.max(0, (now - starts[i]) / 1000 - lead) : 0
    return (
      <div className="absolute top-0 flex items-center" style={{ left: card.padX - 1.5, right: 15.5, height: card.header }}>
        {Icon && (
          <motion.span
            className="flex size-[16px] items-center justify-center"
            animate={{ color: red ? failColour : isFront ? "#f2f2f2" : "#8f8f8f" }}
            transition={{ duration: 0.2 }}
          >
            <Icon className="size-[15.5px]" />
          </motion.span>
        )}
        <motion.span
          className={`ml-[9.5px] tracking-[-0.005em] ${isFront ? "text-[14.3px]" : "text-[13.7px]"}`}
          initial={enteringAt ? { opacity: 0.7, color: "#969696" } : false}
          animate={{ opacity: 1, color: red ? failColour : isFront ? "#fbfbfb" : "#969696" }}
          
          transition={{ duration: enteringAt ? 0.08 : 0.18, delay: enteringAt ? 0.1 : 0 }}
        >
          {st?.label}
        </motion.span>
        <span className={`ml-auto flex items-center gap-[9.7px] text-[13px] ${mono}`}>
          {isFront && phase !== "pending" && (
            <motion.span
              className="flex items-center gap-[9.7px]"
              initial={enteringAt ? { opacity: 0 } : false}
              animate={{ opacity: 1 }}
              transition={{ delay: enteringAt ? 0.17 : 0, duration: 0.1 }}
              style={{ color: red ? failColour : "#f5f5f5" }}
            >
              {Math.floor(red ? failAt.after : elapsed)}s
              {red ? <Cross /> : <Spinner colour={st?.edge ?? "#fff"} />}
            </motion.span>
          )}
          {level >= 1 && st && (
            <motion.span
              className="text-[11.5px] text-[#6b6b6b]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: level === 1 ? 0.3 : 0, duration: 0.15 }}
            >
              {st.seconds.toFixed(1)}s
            </motion.span>
          )}
        </span>
      </div>
    )
  }

  const body = (st: Stage, i: number, entering: boolean) => {
    const message = failed ? `${st.label} failed after ${failAt.label}s` : st.logs[logIndex] ?? st.logs[0]
    const stamp =
      phase === "pending" || starts[i] === undefined || clockZero === null
        ? null
        : (clipStamps[run]?.[i] ?? clockStart + Math.max(0, starts[i] - clockZero))
    const seconds = st.seconds // the bar fills over the labelled time, even the first stage's longer one
    return (
      <motion.div
        className="absolute inset-0"
        initial={entering ? { opacity: 0, filter: "blur(6px)" } : false}
        // No filter at rest: even blur(0px) makes the browser resample the LED canvas.
        animate={{ opacity: 1, filter: "blur(0px)", transitionEnd: { filter: "none" } }}
        transition={{ delay: entering ? m.bodyHold : 0, duration: m.bodyIn }}
      >
        <div
          className="absolute overflow-hidden border border-[#272727] bg-[#181818]"
          style={{ top: card.bar.top, left: card.padX, right: card.padX, height: card.bar.height, borderRadius: card.bar.radius }}
        >
          <LedBar
            key={`${run}-${i}`}
            colour={st.colour}
            edge={st.edge}
            start={starts[i] ?? 0}
            seconds={seconds}
            pending={phase === "pending"}
            failedAt={failed ? failedAt : undefined}
          />
        </div>
        <p className={`absolute flex overflow-hidden text-[11.7px] whitespace-nowrap ${mono}`} style={{ top: card.logTop, left: card.padX, right: card.padX }}>
          <span className="shrink-0 text-[#f9f9f9]">{stamp === null ? "--:--:--.---" : clock(stamp)}</span>
          <span className="ml-[13px] min-w-0 flex-1">
            <Swap id={`${run}-${i}-${message}`} className={failed ? "text-[#eb5271]" : "text-[#9d9d9d]"}>
              {message}
            </Swap>
          </span>
        </p>
      </motion.div>
    )
  }

  const doneBody = () => (
    <motion.div
      className="absolute inset-0"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: m.bodyHold, duration: m.bodyIn }}
    >
      <div className="absolute flex gap-[6px]" style={{ top: card.chipsTop, left: card.padX }}>
        {stages.map((st, k) => (
          <motion.span
            key={st.id}
            className="flex h-[25px] items-center rounded-[8px] border border-[#2a2a2a] px-[7.5px] text-[12.2px] whitespace-nowrap text-[#8f8f8f]"
            initial={{ opacity: 0, filter: "blur(5px)" }}
            animate={{ opacity: 1, filter: "blur(0px)" }}
            transition={{ delay: m.chipsAt + k * m.chipStagger, duration: m.chipIn }}
          >
            {st.label}
            <span className={`ml-[5.5px] ${mono} text-[11.4px]`}>{st.seconds.toFixed(1)}s</span>
          </motion.span>
        ))}
      </div>
      <p className={`absolute text-[11.7px] whitespace-nowrap ${mono}`} style={{ top: card.logTop, left: card.padX }}>
        <span className="text-[#f9f9f9]">{clock(clockStart)}</span>
        <span className="ml-[13px] text-[#e6e6e6]">Ready in {Math.round(total)}s</span>
      </p>
    </motion.div>
  )

  const doneHeader = () => (
    <div className="absolute top-0 flex items-center" style={{ left: card.padX + 0.5, right: 16.5, height: card.header }}>
      <DoneCheck />
      <motion.span
        className="ml-[8.5px] text-[14.3px] text-[#fbfbfb]"
        initial={{ opacity: 0, filter: "blur(5px)" }}
        animate={{ opacity: 1, filter: "blur(0px)" }}
        transition={{ delay: m.titleAt, duration: m.chipIn }}
      >
        Deployed
      </motion.span>
      <span className={`ml-auto text-[12px] text-[#a3a3a3] ${mono}`}>{Math.round(total)}s</span>
    </div>
  )

  const cards = [...stages.map((st, i) => ({ id: st.id, st, i })), { id: "done", st: null, i: DONE }]

  return (
    <MotionConfig reducedMotion="user">
      <main className="flex min-h-svh items-center justify-center bg-deck-page p-4 font-['Deck_Sans',ui-sans-serif,system-ui,sans-serif] antialiased">
        <p className="sr-only" aria-live="polite">
          {phase === "done" ? `Deployed in ${Math.round(total)} seconds` : failed ? "Building failed" : `${stages[Math.min(active, stages.length - 1)].label}`}
        </p>
        {/* Shifts in whole device pixels: the browser snaps layout to them itself, but not
            a fractional transform, which would resample the LED cells. */}
        <div className="relative" style={{ width: deck.width, height: deck.stageHeight, translate: `${Math.round(deck.offsetX * dpr) / dpr}px 0` }}>
          <ol className="contents">
            {cards.map(({ id, st, i }) => {
              const level = active - i
              // Cards still to come show only while they're real stages; Deployed
              // arrives from the first peek slot without showing there first.
              const peekShown = level < 0 && -level <= Math.min(3, remaining) && st !== null
              if (level > deck.maxRows + 1 || (level < 0 && !peekShown)) return null
              const key = `${run}-${id}`
              const prev = step.prev === null ? undefined : { level: step.prev - i, rows: Math.min(deck.maxRows, step.prev) }
              const target = place(Math.min(level, deck.maxRows), rows, dpr)
              const evicted = level > deck.maxRows
              const recentred = prev ? prev.rows !== rows : false
              const folded = prev !== undefined && prev.level !== level
              let transition: object = { duration: m.rowMove, ease: "easeOut" }
              let y: number | (number | null)[] = target.y
              const scale = target.scale
              let opacity: number | number[] = 1
              let rotateX: number | number[] = 0
              // Perspective only while a card tilts: kept at rest it makes every card a 3D
              // layer, which the browser resamples on 125 % and 150 % screens and blurs
              // the LED cells. (Motion drops a perspective of 0 from the transform.)
              let transformPerspective: number | number[] = 0
              if (folded && prev.level === 0 && level === 1) {
                // The old front card tips back in 3D, lifts past its row slot and settles back.
                y = [null, target.y - m.lift, target.y]
                rotateX = [0, m.tilt, m.tilt, 0]
                transformPerspective = [m.perspective, m.perspective, 0]
                transition = {
                  y: { duration: m.settle, times: [0, m.liftPeak / m.settle, 1], ease: [[0.15, 0.85, 0.35, 1], "easeInOut"] },
                  scale: { duration: 0.27, ease: "easeInOut" },
                  rotateX: { duration: m.tiltFor, times: [0, 0.3, 0.6, 1], ease: "easeInOut" },
                  transformPerspective: { duration: m.tiltFor, times: [0, 0.99, 1], ease: "linear" },
                }
              } else if (folded && level === 0) {
                // The next card appears just under the old one"s header, grows to full
                // width and lifts with it a little past its place.
                // While the deck re-centres it starts 7 px low and rises 6 px past its
                // place; with the deck full it eases up 22 px into place.
                y = recentred ? [target.y + m.enterFrom[0], target.y - m.enterRise, target.y] : [target.y + m.enterFrom[1], target.y]
                opacity = [0.6, 1]
                transition = {
                  y: recentred
                    ? { duration: m.enterIn, times: [0, 0.35, 1], ease: ["easeOut", "easeInOut"] }
                    : { duration: m.enterIn, ease: "easeOut" },
                  scale: { duration: 0.1, ease: "easeOut" },
                  opacity: { duration: 0.08 },
                }
              } else if (evicted) {
                y = place(deck.maxRows, rows, dpr).y
                opacity = 0
                transition = { opacity: { delay: m.evictFade.at, duration: m.evictFade.duration } }
              } else if (folded && level > 1) {
                transition = { duration: m.rowMove, ease: recentred ? "easeOut" : "easeInOut", delay: recentred ? 0 : m.rowDelay }
              } else if (folded && level < 0) {
                // Cards still to come lift with the front ones, then drop to their new slot.
                y = [null, place(Math.max(prev.level, -3), prev.rows, dpr).y - m.lift, target.y]
                transition = {
                  y: { duration: m.settle, times: [0, 0.4, 1], ease: ["easeOut", "easeInOut"] },
                  scale: { duration: m.rowMove, ease: "easeOut" },
                }
              }
              const isFront = level === 0
              const entering = folded && isFront
              const z = level >= 0 ? 20 - level : 10 + level
              const zIndex = handingOver && phase === "done" && level === 1 ? 22 : z
              const red = isFront && failed
              return (
                <motion.li
                  key={key}
                  aria-hidden={level < 0 || evicted}
                  className="absolute top-0 left-0 list-none overflow-hidden border bg-deck-card"
                  style={{
                    width: deck.width,
                    height: deck.front,
                    borderRadius: deck.radius,
                    originY: 0,
                  }}
                  initial={prev === undefined ? { y: target.y, scale: target.scale } : st === null ? { ...place(-1, prev.rows, dpr), opacity: 0.6 } : prev.level < -3 ? place(-3, prev.rows, dpr) : false}
                  animate={{ y, scale, opacity, rotateX, transformPerspective, zIndex, borderColor: red ? "rgba(235,82,113,0.6)" : "#2b2b2b" }}
                  transition={{ transformPerspective: { duration: 0 }, ...transition, borderColor: { duration: 0.28 }, zIndex: { duration: 0 } }}
                >
                  {st ? header(st, level, i, entering) : doneHeader()}
                  <AnimatePresence initial={false} custom={phase === "done"}>
                    {isFront && st && (
                      <motion.div key="body" variants={bodyExit} exit="exit">
                        {body(st, i, entering)}
                      </motion.div>
                    )}
                  </AnimatePresence>
                  {isFront && !st && doneBody()}
                  {/* The row is washed in its stage's colour, sweeping left to right. */}
                  {folded && prev.level === 0 && level === 1 && st && <Wash colour={st.edge} />}
                </motion.li>
              )
            })}
          </ol>

          {/* The controls glide with the deck as it grows; a reset snaps them back. */}
          <motion.div
            className="absolute inset-x-0 top-0 flex items-center justify-center gap-[12px]"
            initial={false}
            animate={{ y: frontTop + deck.front + deck.controlsGap }}
            transition={step.prev === null ? { duration: 0 } : { duration: m.controlsMove, ease: "easeOut" }}
          >
            <Button
              variant="outline"
              onClick={redeploy}
              disabled={phase === "running" || phase === "pending"}
              className="h-[32px] rounded-[8px] border-[#2d2d2d] bg-[#161616] px-[14px] text-[13.5px] font-[500] text-[#fbfbfb] transition-[background-color] duration-[150ms] hover:bg-[#252525] hover:text-[#fbfbfb] active:scale-[0.96] disabled:bg-[#0c0c0c] disabled:text-[#828282] disabled:opacity-100 dark:bg-[#161616] dark:hover:bg-[#252525]"
            >
              Redeploy
            </Button>
            <div className="flex items-center gap-[8px]">
              <Checkbox
                id="fail-next"
                checked={failNext}
                onCheckedChange={(v) => setFailNext(v === true)}
                className="size-[13px] rounded-[3px] border-[#858585]/60 bg-[#3a3a3a] data-[state=checked]:border-white data-[state=checked]:bg-white data-[state=checked]:text-[#161616] dark:bg-[#3a3a3a] dark:data-[state=checked]:bg-white"
              />
              <Label htmlFor="fail-next" className="text-[13.7px] font-normal text-[#a0a0a0]">
                Fail the build next time
              </Label>
            </div>
          </motion.div>
        </div>
      </main>
    </MotionConfig>
  )
}

function DoneCheck() {
  const [fill, setFill] = useState(0)
  const [check, setCheck] = useState(0)
  useEffect(() => {
    const a = setTimeout(() => setFill(1), m.checkAt * 1000)
    const b = setTimeout(() => setCheck(1), (m.checkAt + m.checkFill) * 1000)
    return () => {
      clearTimeout(a)
      clearTimeout(b)
    }
  }, [])
  return (
    <motion.span className="flex size-[19px] text-white" initial={false}>
      <motion.span className="contents">
        <DiscFill fill={fill} check={check} />
      </motion.span>
    </motion.span>
  )
}

function DiscFill({ fill, check }: { fill: number; check: number }) {
  const [f, setF] = useState(0)
  useEffect(() => {
    if (!fill) return
    const start = performance.now()
    let raf = 0
    const step = (now: number) => {
      const k = Math.min(1, (now - start) / 1000 / m.checkFill)
      setF(k)
      if (k < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [fill])
  return <CheckDisc fill={f} check={check} />
}

// The front card's body leaves in a frame as the next card covers it; as the
// Deployed card arrives it blurs out instead.
const bodyExit = {
  exit: (done: boolean) =>
    done ? { opacity: 0, filter: "blur(6px)", transition: { duration: 0.15 } } : { opacity: 0, transition: { duration: 0.02 } },
}

function Wash({ colour }: { colour: string }) {
  // The stage colour fills the new row from the left, brightest at its leading
  // edge with a dimmer trail, until it covers the row; then it fades.
  const { start, sweep, end } = m.wash
  return (
    <motion.div
      aria-hidden
      className="pointer-events-none absolute inset-0"
      style={{ background: `linear-gradient(90deg, ${colour}1c, ${colour}45 50%, ${colour}80 80%, ${colour}40 92%, transparent)` }}
      initial={{ x: "-100%", opacity: 0 }}
      animate={{ x: ["-100%", "-100%", "0%"], opacity: [0, 0, 1, 1, 0] }}
      transition={{
        x: { duration: start + sweep, times: [0, start / (start + sweep), 1], ease: "linear" },
        opacity: { duration: end, times: [0, start / end, (start + 0.05) / end, (start + sweep * 0.75) / end, 1], ease: "linear" },
      }}
    />
  )
}
