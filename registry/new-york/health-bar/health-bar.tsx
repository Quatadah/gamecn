import * as React from "react"

import { cn } from "@/lib/utils"

type HealthBarTone = "health" | "mana" | "stamina" | "threat"

const toneIcons: Record<HealthBarTone, string> = {
  health: "/gamecn/icons/health-bar.png",
  mana: "/gamecn/icons/resource-pips.png",
  stamina: "/gamecn/icons/resource-pips.png",
  threat: "/gamecn/icons/status-effect-stack.png",
}

export interface HealthBarProps extends React.HTMLAttributes<HTMLDivElement> {
  value: number
  max?: number
  label?: string
  tone?: HealthBarTone
  showValue?: boolean
  iconSrc?: string
}

export function HealthBar({
  value,
  max = 100,
  label = "Health",
  tone = "health",
  showValue = true,
  iconSrc,
  className,
  ...props
}: HealthBarProps) {
  const safeMax = Math.max(max, 1)
  const safeValue = Math.min(Math.max(value, 0), safeMax)
  const percentage = Math.round((safeValue / safeMax) * 100)
  const critical = percentage <= 25

  return (
    <div
      className={cn(
        "gamecn-frame gamecn-hud relative w-full min-w-48 rounded-lg border bg-card/80 p-3 text-sm shadow-[0_16px_38px_color-mix(in_oklch,var(--background)_70%,black),inset_0_1px_0_color-mix(in_oklch,var(--foreground)_10%,transparent)] [clip-path:var(--gamecn-clip-md)]",
        className,
      )}
      {...props}
    >
      <span className="gamecn-ornament" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-[3px] rounded-md border border-foreground/5" />
      <div className="relative mb-2 flex items-center justify-between gap-3 font-[family-name:var(--font-display)] font-bold uppercase tracking-[0.12em]">
        <span className={cn("text-foreground", critical && tone === "health" && "text-[var(--gamecn-tone-danger)]")}>
          <span className="inline-flex items-center gap-2">
            <img
              alt=""
              aria-hidden="true"
              className="size-5 object-contain drop-shadow-[0_0_10px_color-mix(in_oklch,var(--primary)_50%,transparent)]"
              src={iconSrc ?? toneIcons[tone]}
            />
            {label}
          </span>
        </span>
        {showValue ? (
          <span className="gamecn-chip rounded border bg-background/70 px-1.5 py-0.5 text-xs tabular-nums text-muted-foreground">
            {safeValue}/{safeMax}
          </span>
        ) : null}
      </div>
      <div
        aria-label={label}
        aria-valuemax={safeMax}
        aria-valuemin={0}
        aria-valuenow={safeValue}
        className="gamecn-meter-track relative h-5 overflow-hidden rounded-[4px] border border-background bg-muted shadow-[inset_0_2px_7px_color-mix(in_oklch,var(--background)_78%,black)]"
        role="meter"
      >
        <div
          className="gamecn-meter-fill h-full rounded-[3px] shadow-[0_0_18px_color-mix(in_oklch,var(--primary)_42%,transparent),inset_0_1px_0_color-mix(in_oklch,white_42%,transparent)] transition-[width] duration-500 ease-out"
          style={{
            backgroundImage: `var(--gamecn-meter-${tone})`,
            width: `${percentage}%`,
          }}
        />
        <div className="gamecn-meter-ticks absolute inset-0 bg-[linear-gradient(90deg,color-mix(in_oklch,var(--background)_62%,transparent)_0,color-mix(in_oklch,var(--background)_62%,transparent)_1px,transparent_1px,transparent_10px)] bg-[length:12px_100%]" />
        <div className="absolute inset-x-0 top-0 h-1/2 bg-white/12" />
      </div>
    </div>
  )
}
