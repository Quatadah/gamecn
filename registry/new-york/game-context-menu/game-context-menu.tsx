"use client"

import * as React from "react"
import { ContextMenu as ContextMenuPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"

export interface GameContextMenuItem {
  label: string
  shortcut?: string
  disabled?: boolean
  danger?: boolean
  onSelect?: () => void
}

export interface GameContextMenuProps extends React.ComponentProps<typeof ContextMenuPrimitive.Root> {
  children?: React.ReactNode
  title?: string
  items: GameContextMenuItem[]
  iconSrc?: string
}

export function GameContextMenu({
  children,
  title = "Context",
  items,
  iconSrc = "/gamecn/icons/game-context-menu.png",
  ...props
}: GameContextMenuProps) {
  return (
    <ContextMenuPrimitive.Root {...props}>
      <ContextMenuPrimitive.Trigger asChild>
        {children ?? (
          <div className="grid min-h-32 place-items-center rounded-lg border border-dashed bg-card p-4 text-center text-sm text-muted-foreground">
            Right-click command node
          </div>
        )}
      </ContextMenuPrimitive.Trigger>
      <ContextMenuPrimitive.Portal>
        <ContextMenuPrimitive.Content
          className="gamecn-frame z-50 min-w-60 overflow-hidden rounded-lg border bg-card p-3 text-card-foreground shadow-[0_24px_70px_color-mix(in_oklch,var(--background)_62%,black),inset_0_1px_0_color-mix(in_oklch,var(--foreground)_10%,transparent)] [clip-path:var(--gamecn-clip-md)] data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95"
        >
          <span className="gamecn-ornament" aria-hidden="true" />
          <div className="gamecn-header flex items-center gap-2 border-b px-3 pb-3 pt-2">
            <img alt="" aria-hidden="true" className="size-6 object-contain" src={iconSrc} />
            <p className="font-[family-name:var(--font-display)] text-xs font-bold uppercase tracking-[0.16em] text-muted-foreground">
              {title}
            </p>
          </div>
          <div className="grid gap-1.5 pt-3">
            {items.map((item) => (
              <ContextMenuPrimitive.Item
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
              </ContextMenuPrimitive.Item>
            ))}
          </div>
        </ContextMenuPrimitive.Content>
      </ContextMenuPrimitive.Portal>
    </ContextMenuPrimitive.Root>
  )
}
