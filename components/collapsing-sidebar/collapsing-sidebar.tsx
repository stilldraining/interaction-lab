"use client"

import {
  Folder,
  House,
  Inbox,
  PanelLeft,
  PanelTop,
  ToggleLeft,
} from "lucide-react"
import { LayoutGroup, motion, MotionConfig } from "motion/react"
import { useState } from "react"

import {
  sidebarCollapse,
  sidebarExpand,
  sidebarWidth,
} from "@/components/collapsing-sidebar/collapsing-sidebar-motion"
import { SidebarItem } from "@/components/collapsing-sidebar/sidebar-item"
import { SidebarLabel } from "@/components/collapsing-sidebar/sidebar-label"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"

const pages = [
  { label: "Home", icon: House },
  { label: "Inbox", icon: Inbox, count: 3 },
  { label: "Projects", icon: Folder },
  { label: "Calendar", icon: PanelTop },
  { label: "Settings", icon: ToggleLeft },
]

// A dark sidebar card that folds down to an icon rail. Collapsing, the labels
// fade out first and then the card eases in; expanding, the card overshoots
// and the labels fade back in from the top.
export function CollapsingSidebar() {
  const [collapsed, setCollapsed] = useState(false)
  const [selected, setSelected] = useState(0)

  return (
    <MotionConfig reducedMotion="user">
      <motion.nav
        aria-label="Workspace"
        className="flex h-100 flex-col overflow-hidden rounded-3xl bg-sidebar-demo-card"
        initial={false}
        animate={{
          width: collapsed ? sidebarWidth.collapsed : sidebarWidth.expanded,
        }}
        transition={collapsed ? sidebarCollapse : sidebarExpand}
      >
        <div className="flex items-center gap-3.5 px-5 pt-5">
          <Avatar className="size-7.5 shrink-0 after:hidden">
            <AvatarFallback className="bg-linear-to-br from-sidebar-demo-avatar-from to-sidebar-demo-avatar-to" />
          </Avatar>
          <SidebarLabel
            collapsed={collapsed}
            order={0}
            className="text-[17px] font-medium whitespace-nowrap text-sidebar-demo-ink"
          >
            Lumen
          </SidebarLabel>
        </div>

        <LayoutGroup>
          <div className="mt-6.25 flex flex-col gap-1.25 px-[12.5px]">
            {pages.map((page, index) => (
              <SidebarItem
                key={page.label}
                {...page}
                order={index + 1}
                collapsed={collapsed}
                selected={selected === index}
                onSelect={() => setSelected(index)}
              />
            ))}
          </div>
        </LayoutGroup>

        <Separator className="mt-auto mb-4.25 bg-sidebar-demo-divider" />
        <div className="px-[12.5px] pb-2.75">
          <SidebarItem
            icon={PanelLeft}
            label="Collapse"
            order={pages.length + 1}
            collapsed={collapsed}
            onSelect={() => setCollapsed((c) => !c)}
          />
        </div>
      </motion.nav>
    </MotionConfig>
  )
}
