"use client"

import * as React from "react"
import { Menubar as MenubarPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"

export interface GameMenuBarGroup {
  label: string
  items: {
    label: string
    shortcut?: string
    disabled?: boolean
    danger?: boolean
    onSelect?: () => void
  }[]
}

export interface GameMenuBarProps extends React.ComponentProps<typeof MenubarPrimitive.Root> {
  groups: GameMenuBarGroup[]
  iconSrc?: string
}

export function GameMenuBar({
  groups,
  iconSrc = "/gamecn/icons/game-menu-bar.png",
  className,
  ...props
}: GameMenuBarProps) {
  return (
    <MenubarPrimitive.Root
      className={cn(
        "gamecn-frame inline-flex max-w-full items-center gap-1.5 overflow-x-auto rounded-[6px] border bg-card/90 p-1.5 text-card-foreground shadow-[inset_0_1px_0_color-mix(in_oklch,var(--foreground)_8%,transparent)]",
        className,
      )}
      {...props}
    >
      {groups.map((group) => (
        <MenubarPrimitive.Menu key={group.label}>
          <MenubarPrimitive.Trigger className="gamecn-menu-trigger inline-flex min-h-11 shrink-0 items-center gap-2 rounded-[4px] border border-transparent px-4 py-2 font-[family-name:var(--font-display)] text-sm font-bold leading-5 text-muted-foreground outline-none transition hover:bg-background/70 hover:text-foreground focus:bg-background/70 data-[state=open]:border-primary/45 data-[state=open]:bg-primary/12 data-[state=open]:text-foreground">
            <img alt="" aria-hidden="true" className="size-5 object-contain" src={iconSrc} />
            {group.label}
          </MenubarPrimitive.Trigger>
          <MenubarPrimitive.Portal>
            <MenubarPrimitive.Content
              align="start"
              className="gamecn-frame z-50 min-w-60 overflow-hidden rounded-lg border bg-card p-3 text-card-foreground shadow-[0_24px_70px_color-mix(in_oklch,var(--background)_62%,black),inset_0_1px_0_color-mix(in_oklch,var(--foreground)_10%,transparent)] [clip-path:var(--gamecn-clip-md)]"
              sideOffset={8}
            >
              <span className="gamecn-ornament" aria-hidden="true" />
              {group.items.map((item) => (
                <MenubarPrimitive.Item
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
                </MenubarPrimitive.Item>
              ))}
            </MenubarPrimitive.Content>
          </MenubarPrimitive.Portal>
        </MenubarPrimitive.Menu>
      ))}
    </MenubarPrimitive.Root>
  )
}
