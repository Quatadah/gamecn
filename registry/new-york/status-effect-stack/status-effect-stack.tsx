import * as React from "react"

import { cn } from "@/lib/utils"

export interface StatusEffect {
  name: string
  description?: string
  stacks?: number
  seconds?: number
  maxSeconds?: number
  tone?: "buff" | "debuff" | "neutral" | "arcane"
  iconSrc?: string
  expired?: boolean
}

const toneClasses = {
  buff: "border-[var(--gamecn-tone-success)] bg-[color-mix(in_oklch,var(--gamecn-tone-success)_16%,transparent)] text-[var(--gamecn-tone-success)]",
  debuff: "border-[var(--gamecn-tone-danger)] bg-[color-mix(in_oklch,var(--gamecn-tone-danger)_16%,transparent)] text-[var(--gamecn-tone-danger)]",
  neutral: "border-[var(--gamecn-border)] bg-muted text-muted-foreground",
  arcane: "border-[var(--gamecn-tone-arcane)] bg-[color-mix(in_oklch,var(--gamecn-tone-arcane)_16%,transparent)] text-[var(--gamecn-tone-arcane)]",
}

const fallbackIcons = {
  buff: "/gamecn/icons/status-effect-stack.png",
  debuff: "/gamecn/icons/status-effect-stack.png",
  neutral: "/gamecn/icons/game-badge.png",
  arcane: "/gamecn/icons/gamecn-theme.png",
}

export interface StatusEffectStackProps
  extends React.HTMLAttributes<HTMLDivElement> {
  effects: StatusEffect[]
  size?: "sm" | "md" | "lg"
  showLabels?: boolean
}

const sizeClasses = {
  sm: "h-11 w-11 [&_img]:size-6",
  md: "h-13 w-13 [&_img]:size-8",
  lg: "h-16 w-16 [&_img]:size-10",
}

export function StatusEffectStack({
  effects,
  size = "md",
  showLabels = false,
  className,
  ...props
}: StatusEffectStackProps) {
  return (
    <div className={cn("flex flex-wrap gap-2", className)} {...props}>
      {effects.map((effect) => {
        const tone = effect.tone ?? "neutral"
        const iconSrc = effect.iconSrc ?? fallbackIcons[tone]
        const duration =
          effect.seconds !== undefined && effect.maxSeconds
            ? Math.min(100, Math.max(0, Math.round((effect.seconds / effect.maxSeconds) * 100)))
            : null

        return (
          <div
            className={cn(
              "gamecn-chip relative flex items-center justify-center rounded-[6px] border shadow-[0_14px_30px_color-mix(in_oklch,var(--background)_68%,black),inset_0_1px_0_color-mix(in_oklch,white_14%,transparent)] [clip-path:var(--gamecn-clip-md)]",
              sizeClasses[size],
              toneClasses[tone],
              effect.expired && "opacity-45 grayscale",
              showLabels && "w-auto min-w-36 justify-start gap-2 px-2",
            )}
            key={effect.name}
            title={effect.description ?? effect.name}
          >
            <img
              alt=""
              aria-hidden="true"
              className="object-contain drop-shadow-[0_0_12px_currentColor]"
              src={iconSrc}
            />
            {showLabels ? (
              <span className="min-w-0 pr-4 text-left">
                <span className="block truncate text-xs font-bold leading-none">
                  {effect.name}
                </span>
                {effect.description ? (
                  <span className="mt-1 block truncate text-[0.625rem] text-muted-foreground">
                    {effect.description}
                  </span>
                ) : null}
              </span>
            ) : null}
            {effect.stacks ? (
              <span className="gamecn-badge absolute -right-1 -top-1 rounded-[3px] border bg-background px-1 text-[0.625rem] font-bold tabular-nums text-foreground">
                {effect.stacks}
              </span>
            ) : null}
            {effect.seconds !== undefined ? (
              <span
                className={cn(
                  "absolute text-[0.625rem] font-bold tabular-nums",
                  duration !== null ? "bottom-2" : "bottom-0.5",
                )}
              >
                {effect.seconds}s
              </span>
            ) : null}
            {duration !== null ? (
              <span className="gamecn-meter-track absolute inset-x-1 bottom-1 h-1 overflow-hidden rounded-full bg-background/70">
                <span
                  className="gamecn-meter-fill block h-full rounded-full bg-current"
                  style={{ width: `${duration}%` }}
                />
              </span>
            ) : null}
            <span className="sr-only">{effect.name}</span>
          </div>
        )
      })}
    </div>
  )
}
