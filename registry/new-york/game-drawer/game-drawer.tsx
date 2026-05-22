"use client"

import * as React from "react"
import { Dialog as DialogPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"

export interface GameDrawerProps extends React.ComponentProps<typeof DialogPrimitive.Root> {
  trigger?: React.ReactNode
  title: string
  description?: string
  side?: "left" | "right" | "bottom"
  iconSrc?: string
  footer?: React.ReactNode
  children: React.ReactNode
  contentClassName?: string
}

export function GameDrawer({
  trigger,
  title,
  description,
  side = "right",
  iconSrc = "/gamecn/icons/game-drawer.png",
  footer,
  children,
  contentClassName,
  ...props
}: GameDrawerProps) {
  return (
    <DialogPrimitive.Root {...props}>
      <DialogPrimitive.Trigger asChild>
        {trigger ?? (
          <button
            className="gamecn-button min-h-11 rounded-[5px] border bg-card px-5 py-2 font-[family-name:var(--font-display)] text-sm font-extrabold uppercase tracking-[0.12em] text-card-foreground shadow-[inset_0_1px_0_color-mix(in_oklch,var(--foreground)_9%,transparent)]"
            type="button"
          >
            Open Drawer
          </button>
        )}
      </DialogPrimitive.Trigger>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-background/72 backdrop-blur-sm data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0" />
        <DialogPrimitive.Content
          className={cn(
            "gamecn-frame fixed z-50 flex flex-col overflow-hidden border bg-card text-card-foreground shadow-[0_30px_90px_color-mix(in_oklch,var(--background)_42%,black),inset_0_1px_0_color-mix(in_oklch,var(--foreground)_10%,transparent)] outline-none before:pointer-events-none before:absolute before:inset-0 before:bg-[linear-gradient(135deg,color-mix(in_oklch,var(--foreground)_7%,transparent),transparent_42%)]",
            side === "right" &&
              "inset-y-0 right-0 w-[min(24rem,calc(100vw-1rem))] border-l data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right",
            side === "left" &&
              "inset-y-0 left-0 w-[min(24rem,calc(100vw-1rem))] border-r data-[state=closed]:slide-out-to-left data-[state=open]:slide-in-from-left",
            side === "bottom" &&
              "inset-x-0 bottom-0 max-h-[82vh] rounded-t-lg border-t data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom",
            "data-[state=closed]:animate-out data-[state=closed]:duration-300 data-[state=open]:animate-in data-[state=open]:duration-500",
            contentClassName,
          )}
        >
          <span className="gamecn-ornament" aria-hidden="true" />
          <header className="gamecn-header relative z-10 flex items-start justify-between gap-4 border-b bg-background/55 px-6 py-5">
            <div className="flex min-w-0 items-start gap-3">
              <img alt="" aria-hidden="true" className="size-12 shrink-0 object-contain" src={iconSrc} />
              <div className="min-w-0">
                <DialogPrimitive.Title className="font-[family-name:var(--font-display)] text-xl font-extrabold">
                  {title}
                </DialogPrimitive.Title>
                {description ? (
                  <DialogPrimitive.Description className="mt-1 text-sm leading-6 text-muted-foreground">
                    {description}
                  </DialogPrimitive.Description>
                ) : null}
              </div>
            </div>
            <DialogPrimitive.Close className="gamecn-close grid size-10 shrink-0 place-items-center rounded-[4px] border bg-background text-sm font-bold text-muted-foreground transition hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50">
              <span aria-hidden="true">x</span>
              <span className="sr-only">Close</span>
            </DialogPrimitive.Close>
          </header>
          <div className="relative z-10 flex-1 overflow-y-auto p-6 text-sm leading-6">{children}</div>
          {footer ? (
            <footer className="gamecn-footer relative z-10 border-t bg-background/45 p-5">{footer}</footer>
          ) : null}
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  )
}
