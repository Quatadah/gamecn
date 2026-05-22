import * as React from "react"

import { cn } from "@/lib/utils"

export interface CooldownRadialProps extends React.HTMLAttributes<HTMLDivElement> {
  value: number
  label?: string
  size?: number
  iconSrc?: string
}

export function CooldownRadial({
  value,
  label = "Cooldown",
  size = 72,
  iconSrc = "/gamecn/icons/cooldown-radial.png",
  className,
  children,
  ...props
}: CooldownRadialProps) {
  const percentage = Math.min(Math.max(value, 0), 100)

  return (
    <div
      className={cn(
        "gamecn-frame gamecn-hud gamecn-meter-track relative grid place-items-center rounded-full border bg-card text-card-foreground shadow-[0_16px_42px_color-mix(in_oklch,var(--background)_70%,black),0_0_22px_color-mix(in_oklch,var(--primary)_14%,transparent),inset_0_1px_0_color-mix(in_oklch,white_14%,transparent)]",
        className,
      )}
      style={{
        width: size,
        height: size,
        background: `conic-gradient(var(--gamecn-accent) ${percentage}%, var(--muted) 0)`,
      }}
      {...props}
    >
      <span className="gamecn-ornament" aria-hidden="true" />
      <div className="absolute inset-1.5 rounded-full border bg-background shadow-[inset_0_4px_10px_color-mix(in_oklch,var(--background)_82%,black)]" />
      <div className="pointer-events-none absolute inset-0 rounded-full border-2 border-foreground/8" />
      <div className="relative z-10 grid place-items-center text-center">
        {children ?? (
          <>
            {iconSrc ? (
              <img
                alt=""
                aria-hidden="true"
                className="mb-0.5 size-5 object-contain drop-shadow-[0_0_10px_color-mix(in_oklch,var(--primary)_55%,transparent)]"
                src={iconSrc}
              />
            ) : null}
            <span className="font-[family-name:var(--font-display)] text-lg font-bold tabular-nums">
              {percentage}
            </span>
            <span className="text-[0.625rem] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
              {label}
            </span>
          </>
        )}
      </div>
    </div>
  )
}
