"use client"

import { Bookmark, House, MessageCircle, User } from "lucide-react"
import { MotionConfig, motion } from "motion/react"
import { parseAsStringLiteral, useQueryState } from "nuqs"

import { PillNavHighlight } from "@/components/pill-nav-highlight"
import {
  pillNavLabelShown,
  pillNavMotion,
  pillNavVariants,
} from "@/components/pill-nav-motion"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { cn } from "@/lib/utils"

const items = [
  { value: "home", label: "Home", icon: House },
  { value: "saved", label: "Saved", icon: Bookmark },
  { value: "inbox", label: "Inbox", icon: MessageCircle, count: 2 },
  { value: "profile", label: "Profile", icon: User },
] as const

type Tab = (typeof items)[number]["value"]

const tabs = items.map((item) => item.value)

export function PillNav() {
  const [tab, setTab] = useQueryState(
    "tab",
    parseAsStringLiteral(tabs).withDefault("home")
  )
  // ?motion=original|refined switches between the two versions while we compare them.
  const [variant] = useQueryState(
    "motion",
    parseAsStringLiteral(pillNavVariants).withDefault("original")
  )
  const m = pillNavMotion[variant]

  return (
    <MotionConfig transition={m.spring} reducedMotion="user">
      <Tabs value={tab} onValueChange={(value) => setTab(value as Tab)}>
        <TabsList
          className={cn(
            "rounded-full bg-nav-surface p-1 group-data-horizontal/tabs:h-14",
            m.trackClass
          )}
        >
          {items.map((item) => {
            const active = item.value === tab
            const Icon = item.icon

            return (
              <TabsTrigger
                key={item.value}
                value={item.value}
                asChild
                aria-label={
                  "count" in item
                    ? `${item.label}, ${item.count} unread`
                    : item.label
                }
                // Classes go on the trigger so cn() can override shadcn's defaults; asChild only concatenates.
                // The nav looks the same in both themes, so the dark: and data-active: styles are overridden too.
                // transition-colors replaces shadcn's transition-all, which would fight Motion's layout transforms.
                className={cn(
                  "h-12 flex-none cursor-pointer gap-3 rounded-full border-0 px-4 text-lg font-medium transition-colors focus-visible:ring-white/40",
                  // Colours change over the pill's travel time, so icons don't vanish before the pill arrives.
                  m.colorDuration,
                  m.activeTabClass,
                  "text-nav-icon hover:text-white dark:text-nav-icon dark:hover:text-white",
                  "data-active:bg-transparent data-active:text-nav-pill-foreground group-data-[variant=default]/tabs-list:data-active:shadow-none data-active:hover:text-nav-pill-foreground",
                  "dark:data-active:border-transparent dark:data-active:bg-transparent dark:data-active:text-nav-pill-foreground dark:data-active:hover:text-nav-pill-foreground"
                )}
              >
                <motion.button layout whileTap={m.press}>
                  {active && <PillNavHighlight spring={m.spring} />}
                  <motion.span layout="position" className="relative">
                    <Icon
                      className="size-5.5"
                      fill={active ? "currentColor" : "none"}
                    />
                    {"count" in item && (
                      <Badge
                        className={cn(
                          "absolute -top-2.5 -right-2.5 size-5 px-0 text-xs font-semibold ring-2",
                          active
                            ? "bg-nav-pill-foreground text-white ring-nav-pill"
                            : "bg-white text-nav-pill-foreground ring-nav-surface"
                        )}
                      >
                        {item.count}
                      </Badge>
                    )}
                  </motion.span>
                  {active && (
                    <motion.span
                      layout="position"
                      className="relative leading-none"
                      initial={m.labelHidden}
                      animate={pillNavLabelShown}
                      transition={m.label}
                    >
                      {item.label}
                    </motion.span>
                  )}
                </motion.button>
              </TabsTrigger>
            )
          })}
        </TabsList>
      </Tabs>
    </MotionConfig>
  )
}
