"use client"

import { Check, Users, X } from "lucide-react"
import { AnimatePresence, motion } from "motion/react"

import { GroupAvatarStack } from "@/components/create-group/create-group-avatar"
import {
  groupCloseDelay,
  groupFinishSpring,
  groupSheen,
  groupShellSpring,
  groupSwapHidden,
  groupSwapShown,
  groupSwapTransition,
} from "@/components/create-group/create-group-motion"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const swap = {
  initial: groupSwapHidden,
  animate: groupSwapShown,
  exit: groupSwapHidden,
  transition: groupSwapTransition,
}

// The title chip (icon, title, chosen avatars) and the close button. When the group
// is created the chip itself becomes the result: it turns green, the title becomes
// a check and the group's name, and the close button folds away.
export function GroupHeader({
  title,
  done,
  name,
  selected,
  landed,
  onClose,
}: {
  title: string
  done: boolean
  name: string
  selected: string[]
  landed: string[]
  onClose: () => void
}) {
  return (
    <div className="flex items-center gap-2">
      <motion.div
        layout
        transition={{ layout: done ? groupFinishSpring : groupShellSpring }}
        // The chip stays full width when it turns green (name left, avatars right),
        // so it never jumps; the card narrows round it instead.
        className={cn(
          "relative flex h-10 min-w-0 flex-1 items-center gap-2 overflow-hidden pr-2 pl-3 transition-colors duration-300",
          done ? "bg-group-success text-white" : "bg-group-fill text-group-ink"
        )}
        // Radius through style so Motion keeps it round as the chip resizes.
        style={{ borderRadius: 20 }}
      >
        <motion.span
          layout="position"
          className="relative grid size-4 shrink-0 place-items-center"
        >
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span key={done ? "check" : "users"} {...swap}>
              {done ? (
                <Check className="size-4" strokeWidth={2.75} />
              ) : (
                <Users className="size-4" strokeWidth={2.25} />
              )}
            </motion.span>
          </AnimatePresence>
        </motion.span>
        <motion.span
          layout="position"
          className={cn(
            "relative h-5 min-w-0 flex-1 overflow-hidden text-[14px] leading-5 font-semibold whitespace-nowrap"
          )}
        >
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={done ? `done-${name}` : title}
              // Clipped, not ellipsised, as in the reference.
              className="block"
              {...swap}
            >
              {done ? name : title}
            </motion.span>
          </AnimatePresence>
        </motion.span>
        <motion.div
          layout="position"
          className={cn("shrink-0", done && "ml-3")}
        >
          <GroupAvatarStack ids={selected} landed={landed} />
        </motion.div>
        {done && (
          // A light sweep across the chip once it's green.
          <motion.span
            aria-hidden
            className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-linear-to-r from-transparent via-white/45 to-transparent"
            initial={{ x: "-100%" }}
            animate={{ x: "250%" }}
            transition={groupSheen}
          />
        )}
      </motion.div>
      {/* popLayout: the close button stops holding its space as soon as it leaves. */}
      <AnimatePresence mode="popLayout">
        {!done && (
          <motion.div
            key="close"
            initial={{ opacity: 0, scale: 0.8, filter: "blur(4px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, scale: 0.8, filter: "blur(4px)" }}
            transition={{ ...groupSwapTransition, delay: groupCloseDelay }}
          >
            <Button
              type="button"
              size="icon"
              aria-label="Close"
              onClick={onClose}
              className="size-10 shrink-0 rounded-full bg-group-fill text-group-ink hover:bg-group-fill/70"
            >
              <X className="size-4" strokeWidth={2.25} />
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
