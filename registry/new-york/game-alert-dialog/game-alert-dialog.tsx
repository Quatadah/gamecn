"use client"

import * as React from "react"
import { Dialog as DialogPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"

export interface GameAlertDialogProps extends React.ComponentProps<typeof DialogPrimitive.Root> {
  trigger?: React.ReactNode
  title: string
  description: string
  confirmLabel?: string
  cancelLabel?: string
  tone?: "warning" | "danger"
  iconSrc?: string
  onConfirm?: () => void
}

export function GameAlertDialog({
  trigger,
  title,
  description,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  tone = "warning",
  iconSrc = "/gamecn/icons/game-alert-dialog.png",
  onConfirm,
  ...props
}: GameAlertDialogProps) {
  return (
    <DialogPrimitive.Root {...props}>
      <DialogPrimitive.Trigger asChild>
        {trigger ?? (
          <button
            className="gamecn-button min-h-11 rounded-[5px] border bg-card px-5 py-2 font-[family-name:var(--font-display)] text-sm font-extrabold uppercase tracking-[0.12em] text-card-foreground"
            type="button"
          >
            Open Alert
          </button>
        )}
      </DialogPrimitive.Trigger>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-background/78 backdrop-blur-sm data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0" />
        <DialogPrimitive.Content
          className={cn(
            "gamecn-frame fixed left-1/2 top-1/2 z-50 grid w-[calc(100vw-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 gap-5 overflow-hidden rounded-lg border bg-card p-6 text-card-foreground shadow-[0_30px_90px_color-mix(in_oklch,var(--background)_42%,black),inset_0_1px_0_color-mix(in_oklch,var(--foreground)_10%,transparent)] outline-none [clip-path:var(--gamecn-clip-md)]",
            tone === "danger" ? "[--gamecn-border:var(--gamecn-tone-danger)]" : "[--gamecn-border:var(--gamecn-tone-warning)]",
          )}
          role="alertdialog"
        >
          <span className="gamecn-ornament" aria-hidden="true" />
          <div className="flex gap-3">
            <img alt="" aria-hidden="true" className="size-14 shrink-0 object-contain" src={iconSrc} />
            <div className="min-w-0">
              <DialogPrimitive.Title className="font-[family-name:var(--font-display)] text-xl font-extrabold">
                {title}
              </DialogPrimitive.Title>
              <DialogPrimitive.Description className="mt-2 text-sm leading-6 text-muted-foreground">
                {description}
              </DialogPrimitive.Description>
            </div>
          </div>
          <div className="gamecn-footer flex flex-wrap justify-end gap-3 border-t pt-5">
            <DialogPrimitive.Close className="gamecn-close min-h-11 rounded-[5px] border bg-background px-5 py-2 text-sm font-bold text-foreground">
              {cancelLabel}
            </DialogPrimitive.Close>
            <DialogPrimitive.Close
              className={cn(
                "gamecn-action min-h-11 rounded-[5px] border px-5 py-2 font-[family-name:var(--font-display)] text-sm font-extrabold uppercase tracking-[0.12em]",
                tone === "danger" ? "bg-[var(--gamecn-tone-danger)] text-white" : "bg-primary text-primary-foreground",
              )}
              onClick={onConfirm}
            >
              {confirmLabel}
            </DialogPrimitive.Close>
          </div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  )
}
