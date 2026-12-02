"use client"

import { X } from "lucide-react"
import { AnimatePresence, motion, MotionConfig } from "motion/react"
import { useEffect, useRef, useState } from "react"

import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import {
  bar,
  chipStagger,
  clockStart,
  deck,
  doneIcon as DoneIcon,
  failAt,
  failColour,
  fold,
  logSwap,
  stages,
  wash,
  type Stage,
} from "@/components/deployment-deck/deck-config"
import { LedBar } from "@/components/deployment-deck/led-bar"

import "./deck-fonts.css"

type Phase = "running" | "done" | "failed"
const mono = "font-['Deck_Mono',ui-monospace,monospace]"
const total = stages.reduce((s, st) => s + st.seconds, 0)

const two = (n: number, w = 2) => String(Math.floor(n)).padStart(w, "0")
function clock(ms: number) {
  const s = ms / 1000
  return `${two((s / 3600) % 24)}:${two((s / 60) % 60)}:${two(s % 60)}.${two(ms % 1000, 3)}`
}

// A blur swap for a line of text: the old one blurs out as the new one blurs in.
function Swap({ id, children, className }: { id: string; children: React.ReactNode; className?: string }) {
  return (
    <AnimatePresence mode="popLayout" initial={false}>
      <motion.span
        key={id}
        className={className}
        initial={{ opacity: 0, filter: "blur(4px)" }}
        animate={{ opacity: 1, filter: "blur(0px)" }}
        exit={{ opacity: 0, filter: "blur(4px)" }}
        transition={{ duration: logSwap }}
      >
        {children}
      </motion.span>
    </AnimatePresence>
  )
}

function Spinner({ colour }: { colour: string }) {
  return (
    <svg viewBox="0 0 16 16" className="size-[14px] animate-spin" aria-hidden>
      <circle cx="8" cy="8" r="6" fill="none" stroke={colour} strokeOpacity={0.25} strokeWidth={2} />
      <circle cx="8" cy="8" r="6" fill="none" stroke={colour} strokeWidth={2} strokeDasharray="26 38" strokeLinecap="round" />
    </svg>
  )
}

// stoicdesignn's deployment deck: a build told as a deck of stage cards. The front
// card fills an LED track in its stage's colour, then folds into a slim row on top,
// and the next stage rises in. It ends on a "Deployed" summary, or, with "Fail the
// build next time" ticked, on a red failure at Building.
export function DeploymentDeck() {
  const [run, setRun] = useState(0)
  const [active, setActive] = useState(0)
  const [phase, setPhase] = useState<Phase>("running")
  const [failNext, setFailNext] = useState(false)
  const [logIndex, setLogIndex] = useState(0)
  const [now, setNow] = useState(0)
  const [stageStart, setStageStart] = useState(0)
  const [stageClock, setStageClock] = useState<number[]>([])
  const firstStart = useRef<number | null>(null)

  // Run the stages on timers; each change of stage is one fold.
  useEffect(() => {
    firstStart.current ??= performance.now()
    const first = firstStart.current
    const willFail = failNext
    const timers: ReturnType<typeof setTimeout>[] = []
    let at = 0
    stages.forEach((st, i) => {
      const startAt = at
      timers.push(
        setTimeout(() => {
          setActive(i)
          setLogIndex(0)
          const t = performance.now()
          setStageStart(t)
          setNow(t)
          setStageClock((c) => Object.assign([...c], { [i]: clockStart + (t - first) }))
          // Log lines swap through the stage.
          st.logs.slice(1).forEach((_, k) => timers.push(setTimeout(() => setLogIndex(k + 1), ((k + 1) / st.logs.length) * st.seconds * 1000)))
          if (willFail && i === failAt.stage) timers.push(setTimeout(() => setPhase("failed"), failAt.after * 1000))
        }, startAt * 1000),
      )
      at += st.seconds
      if (willFail && i === failAt.stage) at = Infinity
    })
    if (Number.isFinite(at)) timers.push(setTimeout(() => setPhase("done"), at * 1000))
    const second = setInterval(() => setNow(performance.now()), 250)
    return () => {
      timers.forEach(clearTimeout)
      clearInterval(second)
    }
    // A new run starts only from Redeploy.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [run])

  const finished = phase === "done" ? stages.length : active
  const rowsShown = Math.min(deck.rows, finished)
  const frontTop = rowsShown * deck.row
  const pending = phase === "running" ? stages.length - 1 - active : phase === "failed" ? stages.length - 1 - active : 0
  const elapsed = Math.max(0, (now - stageStart) / 1000)
  const failed = phase === "failed"

  const redeploy = () => {
    setPhase("running")
    setActive(0)
    setLogIndex(0)
    setRun((n) => n + 1)
  }

  const front = (st: Stage, i: number) => {
    const colour = failed ? failColour : st.colour
    const Icon = st.icon
    const message = failed ? `${st.label} failed after ${failAt.after}s` : st.logs[logIndex] ?? st.logs[0]
    return (
      <>
        <div className="absolute inset-x-[14px] top-0 flex h-[32px] items-center gap-[9px]">
          <Icon className="size-[15px]" style={{ color: failed ? failColour : "#d4d4d4" }} strokeWidth={2.2} />
          <span className="text-[14.5px] font-[480]" style={{ color: failed ? failColour : "#f2f2f2" }}>{st.label}</span>
          <span className={`ml-auto flex items-center gap-[8px] text-[15px] ${mono}`} style={{ color: failed ? failColour : "#f2f2f2" }}>
            {Math.floor(failed ? failAt.after : elapsed)}s
            {failed ? <X className="size-[16px]" strokeWidth={2} /> : <Spinner colour={colour} />}
          </span>
        </div>
        <div
          className="absolute overflow-hidden rounded-[8px] border border-white/[0.05] bg-[#1e1e1e]"
          style={{ top: bar.top, left: bar.inset, right: bar.inset, height: bar.height }}
        >
          <LedBar
            key={`${run}-${i}`}
            colour={colour}
            failed={failed}
            start={stageStart}
            seconds={st.seconds}
            stopAt={failAt.after / st.seconds}
          />
        </div>
        <p className={`absolute inset-x-[14px] top-[100px] overflow-hidden text-[13px] whitespace-nowrap ${mono}`}>
          <span className="text-[#f2f2f2]">{clock(stageClock[i] ?? clockStart)}</span>
          <span className="ml-[11px]">
            <Swap id={`${run}-${i}-${message}`} className={failed ? "text-[#eb5271]" : "text-[#9a9a9a]"}>
              {message}
            </Swap>
          </span>
        </p>
      </>
    )
  }

  const row = (st: Stage) => {
    const Icon = st.icon
    return (
      <div className="absolute inset-x-[14px] top-0 flex h-[30px] items-center gap-[9px] text-[#a3a3a3]">
        <Icon className="size-[13px]" strokeWidth={2.2} />
        <span className="text-[14px]">{st.label}</span>
        <motion.span
          className={`ml-auto text-[12.5px] ${mono}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.2 }}
        >
          {st.seconds.toFixed(1)}s
        </motion.span>
      </div>
    )
  }

  return (
    <MotionConfig reducedMotion="user">
      <main className="flex min-h-svh flex-col items-center justify-center gap-[60px] bg-deck-page p-4 font-['Deck_Sans',ui-sans-serif,system-ui,sans-serif] antialiased">
        <p className="sr-only" aria-live="polite">
          {phase === "done" ? `Deployed in ${Math.round(total)} seconds` : failed ? "Building failed" : `${stages[active].label}`}
        </p>
        <motion.div
          className="relative"
          style={{ width: deck.width }}
          initial={false}
          animate={{ height: frontTop + deck.front }}
          transition={fold}
        >
          {/* Cards still to come peek out below the front one */}
          {deck.peek.slice(0, pending).map((down, k) => (
            <motion.div
              key={`peek${k}`}
              className="absolute rounded-[12px] border border-white/[0.06]"
              style={{ backgroundColor: k === 0 ? "#121212" : "#0d0d0d", zIndex: 1 - k }}
              initial={false}
              animate={{ top: frontTop + down, left: deck.peekInset * (k + 1), right: deck.peekInset * (k + 1), height: deck.front }}
              transition={fold}
            />
          ))}

          <AnimatePresence initial={false}>
            {stages.map((st, i) => {
              if (i > active && phase !== "done") return null
              const level = phase === "done" ? stages.length - i : active - i
              if (level > deck.rows) return null
              const isFront = level === 0
              return (
                <motion.div
                  key={`${run}-${st.id}`}
                  className="absolute overflow-hidden rounded-[12px] border bg-deck-card"
                  style={{ zIndex: 20 - level, borderColor: isFront && failed ? "rgba(235,82,113,0.55)" : "rgba(255,255,255,0.07)" }}
                  initial={{ top: frontTop + deck.peek[0], left: deck.peekInset, right: deck.peekInset, height: deck.front, opacity: 0.6 }}
                  animate={{
                    top: frontTop - level * deck.row,
                    left: level * deck.rowInset,
                    right: level * deck.rowInset,
                    height: isFront ? deck.front : deck.row + 20,
                    opacity: 1,
                  }}
                  exit={{ opacity: 0, top: frontTop - (level + 1) * deck.row - 8, transition: { duration: 0.2 } }}
                  transition={fold}
                >
                  <AnimatePresence initial={false}>
                    <motion.div
                      key={isFront ? "front" : "row"}
                      className="absolute inset-0"
                      initial={{ opacity: 0, filter: "blur(6px)" }}
                      animate={{ opacity: 1, filter: "blur(0px)" }}
                      exit={{ opacity: 0, filter: "blur(6px)", transition: { duration: 0.12 } }}
                      transition={{ duration: 0.22 }}
                    >
                      {isFront ? front(st, i) : row(st)}
                    </motion.div>
                  </AnimatePresence>
                  {/* A finished stage's row glows in its colour for a moment */}
                  {level === 1 && (
                    <motion.div
                      aria-hidden
                      className="pointer-events-none absolute inset-0"
                      style={{ background: `linear-gradient(90deg, ${st.colour}55, ${st.colour}22 70%, transparent)` }}
                      initial={{ opacity: 1 }}
                      animate={{ opacity: 0 }}
                      transition={{ duration: wash, ease: "easeOut" }}
                    />
                  )}
                </motion.div>
              )
            })}

            {phase === "done" && (
              <motion.div
                key={`${run}-done`}
                className="absolute overflow-hidden rounded-[12px] border border-white/[0.07] bg-deck-card"
                style={{ zIndex: 20 }}
                initial={{ top: frontTop + deck.peek[0], left: deck.peekInset, right: deck.peekInset, height: deck.front, opacity: 0.6 }}
                animate={{ top: frontTop, left: 0, right: 0, height: deck.front, opacity: 1 }}
                transition={fold}
              >
                <div className="absolute inset-x-[14px] top-0 flex h-[32px] items-center gap-[9px]">
                  <motion.span
                    className="flex size-[17px] items-center justify-center rounded-full border border-white/40"
                    initial={{ backgroundColor: "rgba(255,255,255,0)", scale: 1 }}
                    animate={{ backgroundColor: "rgba(255,255,255,1)", scale: [1, 1.2, 1] }}
                    transition={{ delay: 0.45, duration: 0.18 }}
                  >
                    <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 0.1 }}>
                      <DoneIcon className="size-[11px] text-deck-card" strokeWidth={3.5} />
                    </motion.span>
                  </motion.span>
                  <motion.span className="text-[14.5px] font-[480] text-[#f2f2f2]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 0.2 }}>
                    Deployed
                  </motion.span>
                  <span className={`ml-auto text-[15px] text-[#f2f2f2] ${mono}`}>{Math.round(total)}s</span>
                </div>
                <div className="absolute inset-x-[14px] top-[39px] flex gap-[6px]">
                  {stages.map((st, k) => (
                    <motion.span
                      key={st.id}
                      className="rounded-[6px] border border-white/[0.08] bg-[#1b1b1b] px-[7px] py-[3px] text-[12.5px] whitespace-nowrap text-[#a3a3a3]"
                      initial={{ opacity: 0, filter: "blur(4px)" }}
                      animate={{ opacity: 1, filter: "blur(0px)" }}
                      transition={{ delay: 0.15 + k * chipStagger, duration: 0.2 }}
                    >
                      {st.label} <span className={mono}>{st.seconds.toFixed(1)}s</span>
                    </motion.span>
                  ))}
                </div>
                <p className={`absolute inset-x-[14px] top-[100px] text-[13px] ${mono}`}>
                  <span className="text-[#f2f2f2]">{clock(stageClock[0] ?? clockStart)}</span>
                  <span className="ml-[11px] text-[#d4d4d4]">Ready in {Math.round(total)}s</span>
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        <div className="flex items-center gap-[12px]">
          <Button
            variant="outline"
            onClick={redeploy}
            disabled={phase === "running"}
            className="h-[32px] rounded-[8px] border-white/[0.08] bg-deck-card px-[14px] text-[14px] text-[#f2f2f2] hover:bg-[#1e1e1e] hover:text-white disabled:text-[#8a8a8a] disabled:opacity-100"
          >
            Redeploy
          </Button>
          <div className="flex items-center gap-[8px]">
            <Checkbox id="fail-next" checked={failNext} onCheckedChange={(v) => setFailNext(v === true)} className="border-white/30 bg-[#222]" />
            <Label htmlFor="fail-next" className="text-[14px] font-normal text-[#a3a3a3]">
              Fail the build next time
            </Label>
          </div>
        </div>
      </main>
    </MotionConfig>
  )
}
