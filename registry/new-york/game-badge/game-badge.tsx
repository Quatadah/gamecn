import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const gameBadgeVariants = cva(
  "gamecn-badge inline-flex w-fit items-center gap-1 rounded-[4px] border px-2 py-1 font-[family-name:var(--font-display)] text-xs font-extrabold uppercase tracking-[0.14em] shadow-[inset_0_1px_0_color-mix(in_oklch,white_12%,transparent),0_8px_18px_color-mix(in_oklch,var(--background)_70%,black)] [clip-path:var(--gamecn-clip-md)]",
  {
    variants: {
      tone: {
        neutral: "border-border bg-muted text-muted-foreground",
        success: "border-[var(--gamecn-tone-success)] bg-[color-mix(in_oklch,var(--gamecn-tone-success)_16%,transparent)] text-[var(--gamecn-tone-success)]",
        warning: "border-[var(--gamecn-tone-warning)] bg-[color-mix(in_oklch,var(--gamecn-tone-warning)_16%,transparent)] text-[var(--gamecn-tone-warning)]",
        danger: "border-[var(--gamecn-tone-danger)] bg-[color-mix(in_oklch,var(--gamecn-tone-danger)_16%,transparent)] text-[var(--gamecn-tone-danger)]",
        arcane: "border-[var(--gamecn-tone-arcane)] bg-[color-mix(in_oklch,var(--gamecn-tone-arcane)_16%,transparent)] text-[var(--gamecn-tone-arcane)]",
      },
    },
    defaultVariants: {
      tone: "neutral",
    },
  },
)

export interface GameBadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof gameBadgeVariants> {
  iconSrc?: string
}

export function GameBadge({
  className,
  tone,
  iconSrc = "/gamecn/icons/game-badge.png",
  children,
  ...props
}: GameBadgeProps) {
  return (
    <span className={cn(gameBadgeVariants({ tone }), className)} {...props}>
      {iconSrc ? (
        <img
          alt=""
          aria-hidden="true"
          className="size-4 object-contain drop-shadow-[0_0_8px_currentColor]"
          src={iconSrc}
        />
      ) : null}
      {children}
    </span>
  )
}
