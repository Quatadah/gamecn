import * as React from "react"

import { cn } from "@/lib/utils"

export interface AchievementToastProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string
  description?: string
  points?: number
  rarity?: "bronze" | "silver" | "gold" | "mythic"
  progress?: number
  iconSrc?: string
  compact?: boolean
}

const rarityClasses = {
  bronze: "[--gamecn-border:var(--gamecn-rarity-common)]",
  silver: "[--gamecn-border:var(--gamecn-rarity-rare)]",
  gold: "[--gamecn-border:var(--gamecn-rarity-legendary)]",
  mythic: "[--gamecn-border:var(--gamecn-rarity-epic)]",
}

export function AchievementToast({
  title,
  description,
  points,
  rarity = "gold",
  progress,
  iconSrc = "/gamecn/icons/achievement-toast.png",
  compact = false,
  className,
  ...props
}: AchievementToastProps) {
  const safeProgress =
    progress === undefined ? undefined : Math.min(100, Math.max(0, progress))

  return (
    <aside
      className={cn(
        "gamecn-frame relative flex w-full max-w-md items-center gap-3 overflow-hidden rounded-lg border bg-card p-4 text-card-foreground shadow-[0_22px_60px_color-mix(in_oklch,var(--background)_68%,black),inset_0_1px_0_color-mix(in_oklch,var(--foreground)_10%,transparent)] [clip-path:var(--gamecn-clip-md)] before:pointer-events-none before:absolute before:inset-0 before:bg-[radial-gradient(circle_at_0_0,color-mix(in_oklch,var(--accent)_20%,transparent),transparent_34%)]",
        compact && "max-w-sm p-3",
        rarityClasses[rarity],
        className,
      )}
      role="status"
      {...props}
    >
      <span className="gamecn-ornament" aria-hidden="true" />
      <img
        alt=""
        aria-hidden="true"
        className={cn("relative z-10 object-contain drop-shadow-[0_0_16px_color-mix(in_oklch,var(--accent)_55%,transparent)]", compact ? "size-12" : "size-16")}
        src={iconSrc}
      />
      <div className="relative z-10 min-w-0 flex-1">
        <p className="text-[0.6875rem] font-bold uppercase tracking-[0.16em] text-muted-foreground">
          Achievement unlocked
        </p>
        <h3 className="truncate font-[family-name:var(--font-display)] text-lg font-extrabold">
          {title}
        </h3>
        {description ? (
          <p className="mt-1 line-clamp-2 text-sm leading-5 text-muted-foreground">
            {description}
          </p>
        ) : null}
        {safeProgress !== undefined ? (
          <div className="gamecn-meter-track mt-3 h-1.5 overflow-hidden rounded-full border border-background bg-muted">
            <div className="gamecn-meter-fill h-full rounded-full bg-accent" style={{ width: `${safeProgress}%` }} />
          </div>
        ) : null}
      </div>
      {points !== undefined ? (
        <div className="gamecn-chip relative z-10 rounded-[4px] border bg-background px-2 py-1 text-right font-[family-name:var(--font-display)] font-bold tabular-nums">
          +{points}
        </div>
      ) : null}
    </aside>
  )
}
