import * as React from "react"

import { cn } from "@/lib/utils"

export interface AmmoCounterProps extends React.HTMLAttributes<HTMLDivElement> {
  current: number
  reserve?: number
  label?: string
  criticalAt?: number
  iconSrc?: string
}

export function AmmoCounter({
  current,
  reserve,
  label = "Ammo",
  criticalAt = 5,
  iconSrc = "/gamecn/icons/ammo-counter.png",
  className,
  ...props
}: AmmoCounterProps) {
  const critical = current <= criticalAt

  return (
    <div
      className={cn(
        "gamecn-frame gamecn-hud relative inline-flex items-end gap-3 overflow-hidden rounded-lg border bg-card px-4 py-3 text-card-foreground shadow-[0_18px_46px_color-mix(in_oklch,var(--background)_68%,black),inset_0_1px_0_color-mix(in_oklch,var(--foreground)_10%,transparent)] [clip-path:var(--gamecn-clip-md)] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-1/2 before:bg-white/10",
        critical && "[--gamecn-border:var(--gamecn-tone-danger)] shadow-[var(--gamecn-glow-danger)]",
        className,
      )}
      {...props}
    >
      <span className="gamecn-ornament" aria-hidden="true" />
      {iconSrc ? (
        <img
          alt=""
          aria-hidden="true"
          className="relative z-10 size-10 object-contain pb-1 drop-shadow-[0_0_14px_color-mix(in_oklch,var(--primary)_44%,transparent)]"
          src={iconSrc}
        />
      ) : null}
      <div className="relative z-10">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
          {label}
        </p>
        <p
          className={cn(
            "font-[family-name:var(--font-display)] text-4xl font-extrabold leading-none tabular-nums",
            critical ? "text-red-200" : "text-foreground",
          )}
        >
          {current}
        </p>
      </div>
      {reserve !== undefined ? (
        <div className="gamecn-chip relative z-10 pb-1 text-sm font-semibold tabular-nums text-muted-foreground">
          / {reserve}
        </div>
      ) : null}
    </div>
  )
}
