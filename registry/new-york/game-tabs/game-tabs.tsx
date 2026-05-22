"use client"

import * as React from "react"
import { Tabs as TabsPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"

export interface GameTabItem {
  value: string
  label: string
  meta?: string
  content: React.ReactNode
}

export interface GameTabsProps extends React.ComponentProps<typeof TabsPrimitive.Root> {
  tabs: GameTabItem[]
  iconSrc?: string
  listLabel?: string
}

export function GameTabs({
  tabs,
  iconSrc = "/gamecn/icons/game-tabs.png",
  listLabel = "Game tabs",
  className,
  defaultValue,
  ...props
}: GameTabsProps) {
  const firstValue = tabs[0]?.value

  return (
    <TabsPrimitive.Root
      className={cn("grid w-full gap-3", className)}
      defaultValue={defaultValue ?? firstValue}
      {...props}
    >
      <TabsPrimitive.List
        aria-label={listLabel}
        className="gamecn-frame inline-flex max-w-full items-center gap-1.5 overflow-x-auto rounded-[6px] border bg-card/85 p-1.5 text-muted-foreground shadow-[inset_0_1px_0_color-mix(in_oklch,var(--foreground)_8%,transparent)]"
      >
        {tabs.map((tab) => (
          <TabsPrimitive.Trigger
            className="gamecn-menu-trigger inline-flex min-h-11 shrink-0 items-center gap-2 rounded-[4px] border border-transparent px-4 py-2 font-[family-name:var(--font-display)] text-sm font-bold leading-5 transition hover:bg-background/70 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50 data-[state=active]:border-primary/45 data-[state=active]:bg-primary/12 data-[state=active]:text-foreground"
            key={tab.value}
            value={tab.value}
          >
            <img alt="" aria-hidden="true" className="size-5 object-contain" src={iconSrc} />
            {tab.label}
            {tab.meta ? <span className="gamecn-chip rounded-[4px] border bg-background px-2 py-1 text-xs text-muted-foreground">{tab.meta}</span> : null}
          </TabsPrimitive.Trigger>
        ))}
      </TabsPrimitive.List>
      {tabs.map((tab) => (
        <TabsPrimitive.Content
          className="gamecn-frame rounded-lg border bg-card p-5 text-sm leading-6 text-card-foreground shadow-[inset_0_1px_0_color-mix(in_oklch,var(--foreground)_8%,transparent)] outline-none"
          key={tab.value}
          value={tab.value}
        >
          {tab.content}
        </TabsPrimitive.Content>
      ))}
    </TabsPrimitive.Root>
  )
}
