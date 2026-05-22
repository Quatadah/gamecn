"use client"

import * as React from "react"
import { Popover as PopoverPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"

export interface GamePopoverStat {
  label: string
  value: string
}

export interface GamePopoverProps extends React.ComponentProps<typeof PopoverPrimitive.Root> {
  triggerLabel?: string
  title: string
  description?: string
  stats?: GamePopoverStat[]
  iconSrc?: string
  children?: React.ReactNode
}

export function GamePopover({
  triggerLabel = "Inspect",
  title,
  description,
  stats = [],
  iconSrc = "/gamecn/icons/game-popover.png",
  children,
  ...props
}: GamePopoverProps) {
  return (
    <PopoverPrimitive.Root {...props}>
      <PopoverPrimitive.Trigger asChild>
        <button
          className="gamecn-menu-trigger inline-flex min-h-11 items-center gap-2 rounded-[5px] border bg-card px-4 py-2 font-[family-name:var(--font-display)] text-sm font-bold leading-5 text-card-foreground transition hover:border-primary/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
          type="button"
        >
          <img alt="" aria-hidden="true" className="size-6 object-contain" src={iconSrc} />
          {triggerLabel}
        </button>
      </PopoverPrimitive.Trigger>
      <PopoverPrimitive.Portal>
        <PopoverPrimitive.Content
          className={cn(
            "gamecn-frame z-50 w-80 overflow-hidden rounded-lg border bg-card text-card-foreground shadow-[0_24px_70px_color-mix(in_oklch,var(--background)_62%,black),inset_0_1px_0_color-mix(in_oklch,var(--foreground)_10%,transparent)] outline-none [clip-path:var(--gamecn-clip-md)]",
            "data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95",
          )}
          sideOffset={10}
        >
          <span className="gamecn-ornament" aria-hidden="true" />
          <div className="gamecn-header flex gap-3 border-b bg-background/55 p-5">
            <img alt="" aria-hidden="true" className="size-12 shrink-0 object-contain" src={iconSrc} />
            <div className="min-w-0">
              <h3 className="font-[family-name:var(--font-display)] text-lg font-extrabold">{title}</h3>
              {description ? (
                <p className="mt-1 text-sm leading-5 text-muted-foreground">{description}</p>
              ) : null}
            </div>
          </div>
          {stats.length ? (
            <div className="grid grid-cols-2 gap-3 p-5">
              {stats.map((stat) => (
                <div className="gamecn-chip rounded-[5px] border bg-background/70 p-3" key={stat.label}>
                  <p className="text-[0.65rem] font-bold uppercase tracking-[0.14em] text-muted-foreground">
                    {stat.label}
                  </p>
                  <p className="mt-1 font-[family-name:var(--font-display)] font-bold">{stat.value}</p>
                </div>
              ))}
            </div>
          ) : null}
          {children ? <div className="px-5 pb-5 text-sm leading-6">{children}</div> : null}
          <PopoverPrimitive.Arrow className="size-3 rotate-45 border-l border-t bg-card fill-card" />
        </PopoverPrimitive.Content>
      </PopoverPrimitive.Portal>
    </PopoverPrimitive.Root>
  )
}
