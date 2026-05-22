"use client"

import * as React from "react"
import { DropdownMenu as DropdownMenuPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"

export interface GameDropdownItem {
  label: string
  shortcut?: string
  disabled?: boolean
  danger?: boolean
  onSelect?: () => void
}

export interface GameDropdownProps extends React.ComponentProps<typeof DropdownMenuPrimitive.Root> {
  triggerLabel?: string
  title?: string
  items: GameDropdownItem[]
  align?: "start" | "center" | "end"
  iconSrc?: string
}

export function GameDropdown({
  triggerLabel = "Loadout",
  title = "Actions",
  items,
  align = "start",
  iconSrc = "/gamecn/icons/game-dropdown.png",
  ...props
}: GameDropdownProps) {
  return (
    <DropdownMenuPrimitive.Root {...props}>
      <DropdownMenuPrimitive.Trigger asChild>
        <button
          className="gamecn-menu-trigger inline-flex min-h-11 items-center gap-2 rounded-[5px] border bg-card px-4 py-2 font-[family-name:var(--font-display)] text-sm font-bold leading-5 text-card-foreground shadow-[inset_0_1px_0_color-mix(in_oklch,var(--foreground)_9%,transparent)] transition hover:border-primary/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
          type="button"
        >
          <img alt="" aria-hidden="true" className="size-6 object-contain" src={iconSrc} />
          {triggerLabel}
        </button>
      </DropdownMenuPrimitive.Trigger>
      <DropdownMenuPrimitive.Portal>
        <DropdownMenuPrimitive.Content
          align={align}
          className="gamecn-frame z-50 min-w-60 overflow-hidden rounded-lg border bg-card p-3 text-card-foreground shadow-[0_24px_70px_color-mix(in_oklch,var(--background)_62%,black),inset_0_1px_0_color-mix(in_oklch,var(--foreground)_10%,transparent)] [clip-path:var(--gamecn-clip-md)] data-[side=bottom]:animate-in data-[side=bottom]:slide-in-from-top-2"
          sideOffset={8}
        >
          <span className="gamecn-ornament" aria-hidden="true" />
          <div className="gamecn-header border-b px-3 pb-3 pt-2 font-[family-name:var(--font-display)] text-xs font-bold uppercase tracking-[0.16em] text-muted-foreground">
            {title}
          </div>
          <div className="grid gap-1.5 pt-3">
            {items.map((item) => (
              <DropdownMenuPrimitive.Item
                className={cn(
                  "gamecn-menu-item flex min-h-11 cursor-default select-none items-center justify-between gap-4 rounded-[4px] px-3.5 py-2 text-sm font-semibold leading-5 outline-none transition focus:bg-background focus:text-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-45",
                  item.danger ? "text-destructive" : "text-muted-foreground",
                )}
                disabled={item.disabled}
                key={item.label}
                onSelect={item.onSelect}
              >
                <span>{item.label}</span>
                {item.shortcut ? (
                  <span className="gamecn-chip rounded-[4px] border bg-background px-2 py-1 font-mono text-[0.7rem] text-muted-foreground">{item.shortcut}</span>
                ) : null}
              </DropdownMenuPrimitive.Item>
            ))}
          </div>
        </DropdownMenuPrimitive.Content>
      </DropdownMenuPrimitive.Portal>
    </DropdownMenuPrimitive.Root>
  )
}
