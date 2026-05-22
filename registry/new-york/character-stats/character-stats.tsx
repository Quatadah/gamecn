import * as React from "react"

import { cn } from "@/lib/utils"

export interface CharacterStat {
  label: string
  value: number | string
  delta?: number
  max?: number
  tone?: "neutral" | "positive" | "warning" | "danger" | "arcane"
  iconSrc?: string
}

export interface CharacterStatsProps extends React.HTMLAttributes<HTMLDListElement> {
  stats: CharacterStat[]
  iconSrc?: string
  columns?: number
  density?: "default" | "compact"
  showBars?: boolean
}

const toneClasses = {
  neutral: "[--gamecn-border:var(--gamecn-border)]",
  positive: "[--gamecn-border:var(--gamecn-tone-success)]",
  warning: "[--gamecn-border:var(--gamecn-tone-warning)]",
  danger: "[--gamecn-border:var(--gamecn-tone-danger)]",
  arcane: "[--gamecn-border:var(--gamecn-tone-arcane)]",
}

const barClasses = {
  neutral: "bg-primary",
  positive: "bg-[var(--gamecn-tone-success)]",
  warning: "bg-[var(--gamecn-tone-warning)]",
  danger: "bg-[var(--gamecn-tone-danger)]",
  arcane: "bg-[var(--gamecn-tone-arcane)]",
}

export function CharacterStats({
  stats,
  iconSrc = "/gamecn/icons/character-stats.png",
  columns = 2,
  density = "default",
  showBars = true,
  className,
  ...props
}: CharacterStatsProps) {
  return (
    <dl
      className={cn("grid gap-2", className)}
      style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
      {...props}
    >
      {stats.map((stat) => {
        const tone = stat.tone ?? (stat.delta && stat.delta < 0 ? "danger" : "neutral")
        const numericValue =
          typeof stat.value === "number" ? stat.value : Number.parseFloat(stat.value)
        const percentage =
          stat.max && Number.isFinite(numericValue)
            ? Math.min(100, Math.max(0, Math.round((numericValue / stat.max) * 100)))
            : null

        return (
            <div
              className={cn(
              "gamecn-frame gamecn-frame-sm rounded-[6px] border bg-card shadow-[0_12px_28px_color-mix(in_oklch,var(--background)_72%,black),inset_0_1px_0_color-mix(in_oklch,var(--foreground)_9%,transparent)] [clip-path:var(--gamecn-clip-md)]",
              density === "compact" ? "p-2" : "p-3",
              toneClasses[tone],
            )}
            key={stat.label}
          >
            <span className="gamecn-ornament" aria-hidden="true" />
            <dt className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground">
              <img
                alt=""
                aria-hidden="true"
                className={cn(
                  "object-contain drop-shadow-[0_0_8px_color-mix(in_oklch,var(--primary)_42%,transparent)]",
                  density === "compact" ? "size-4" : "size-5",
                )}
                src={stat.iconSrc ?? iconSrc}
              />
              <span className="truncate">{stat.label}</span>
            </dt>
            <dd className="mt-1 flex items-end justify-between gap-3">
              <span
                className={cn(
                  "font-[family-name:var(--font-display)] font-bold tabular-nums",
                  density === "compact" ? "text-xl" : "text-2xl",
                )}
              >
                {stat.value}
              </span>
              {stat.delta !== undefined ? (
                <span
                  className={cn(
                    "gamecn-chip rounded-[3px] border bg-background px-1 text-xs font-bold tabular-nums",
                    stat.delta > 0
                      ? "text-[var(--gamecn-tone-success)]"
                      : stat.delta < 0
                        ? "text-[var(--gamecn-tone-danger)]"
                        : "text-muted-foreground",
                  )}
                >
                  {stat.delta > 0 ? "+" : ""}
                  {stat.delta}
                </span>
              ) : null}
            </dd>
            {showBars && percentage !== null ? (
              <div className="gamecn-meter-track mt-2 h-1.5 overflow-hidden rounded-full border border-background bg-muted">
                <div
                  className={cn(
                    "gamecn-meter-fill h-full rounded-full shadow-[0_0_10px_currentColor]",
                    barClasses[tone],
                  )}
                  style={{ width: `${percentage}%` }}
                />
              </div>
            ) : null}
          </div>
        )
      })}
    </dl>
  )
}
