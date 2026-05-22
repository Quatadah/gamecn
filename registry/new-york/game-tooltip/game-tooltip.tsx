"use client"

import * as React from "react"
import { Tooltip as TooltipPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"

export interface GameTooltipProps extends React.ComponentProps<typeof TooltipPrimitive.Root> {
  trigger?: React.ReactNode
  title?: string
  description: string
  side?: "top" | "right" | "bottom" | "left"
  iconSrc?: string
}

export function GameTooltip({
  trigger,
  title = "Inspect",
  description,
  side = "top",
  iconSrc = "/gamecn/icons/game-tooltip.png",
  ...props
}: GameTooltipProps) {
  return (
    <TooltipPrimitive.Provider delayDuration={120}>
      <TooltipPrimitive.Root {...props}>
        <TooltipPrimitive.Trigger asChild>
          {trigger ?? (
            <button
              className="gamecn-menu-trigger inline-flex min-h-11 items-center gap-2 rounded-[5px] border bg-card px-4 py-2 font-[family-name:var(--font-display)] text-sm font-bold leading-5 text-card-foreground transition hover:border-primary/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
              type="button"
            >
              <img alt="" aria-hidden="true" className="size-6 object-contain" src={iconSrc} />
              Hover Intel
            </button>
          )}
        </TooltipPrimitive.Trigger>
        <TooltipPrimitive.Portal>
          <TooltipPrimitive.Content
            className={cn(
              "gamecn-frame z-50 max-w-80 overflow-hidden rounded-[6px] border bg-card p-4 text-card-foreground shadow-[0_18px_48px_color-mix(in_oklch,var(--background)_62%,black),inset_0_1px_0_color-mix(in_oklch,var(--foreground)_10%,transparent)] [clip-path:var(--gamecn-clip-md)]",
              "data-[state=delayed-open]:animate-in data-[state=delayed-open]:fade-in-0 data-[state=delayed-open]:zoom-in-95",
            )}
            side={side}
            sideOffset={10}
          >
            <span className="gamecn-ornament" aria-hidden="true" />
            <div className="flex gap-3">
              <img alt="" aria-hidden="true" className="size-8 shrink-0 object-contain" src={iconSrc} />
              <div className="min-w-0">
                <p className="font-[family-name:var(--font-display)] text-sm font-extrabold">{title}</p>
                <p className="mt-1.5 text-xs leading-5 text-muted-foreground">{description}</p>
              </div>
            </div>
            <TooltipPrimitive.Arrow className="size-3 rotate-45 border-l border-t bg-card fill-card" />
          </TooltipPrimitive.Content>
        </TooltipPrimitive.Portal>
      </TooltipPrimitive.Root>
    </TooltipPrimitive.Provider>
  )
}
