import * as React from "react"

import { cn } from "@/lib/utils"

export interface ScoreboardRow {
  name: string
  score: number
  rank?: number
  assists?: number
  defeats?: number
  status?: "up" | "down" | "tied"
}

export interface ScoreboardProps extends React.HTMLAttributes<HTMLDivElement> {
  rows: ScoreboardRow[]
  title?: string
  iconSrc?: string
  compact?: boolean
}

const statusClasses = {
  up: "text-[var(--gamecn-tone-success)]",
  down: "text-[var(--gamecn-tone-danger)]",
  tied: "text-muted-foreground",
}

export function Scoreboard({
  rows,
  title = "Scoreboard",
  iconSrc = "/gamecn/icons/scoreboard.png",
  compact = false,
  className,
  ...props
}: ScoreboardProps) {
  return (
    <section
      className={cn(
        "gamecn-frame overflow-hidden rounded-lg border bg-card text-card-foreground shadow-[0_22px_60px_color-mix(in_oklch,var(--background)_68%,black),inset_0_1px_0_color-mix(in_oklch,var(--foreground)_10%,transparent)] [clip-path:var(--gamecn-clip-md)]",
        className,
      )}
      {...props}
    >
      <span className="gamecn-ornament" aria-hidden="true" />
      <header className="gamecn-header flex items-center justify-between gap-3 border-b bg-background/55 px-4 py-3">
        <div className="flex min-w-0 items-center gap-2">
          <img alt="" aria-hidden="true" className="size-9 object-contain" src={iconSrc} />
          <h3 className="truncate font-[family-name:var(--font-display)] text-lg font-bold">
            {title}
          </h3>
        </div>
      </header>
      <div className="divide-y">
        {rows.map((row, index) => {
          const status = row.status ?? "tied"

          return (
            <div
              className={cn(
                "gamecn-list-item grid grid-cols-[auto_1fr_auto] items-center gap-3 px-4",
                compact ? "py-2 text-sm" : "py-3",
              )}
              key={row.name}
            >
              <span className="w-7 text-xs font-bold tabular-nums text-muted-foreground">
                #{row.rank ?? index + 1}
              </span>
              <div className="min-w-0">
                <p className="truncate font-bold">{row.name}</p>
                {!compact ? (
                  <p className="text-xs text-muted-foreground">
                    {row.defeats ?? 0} defeats / {row.assists ?? 0} assists
                  </p>
                ) : null}
              </div>
              <span className={cn("font-[family-name:var(--font-display)] text-xl font-bold tabular-nums", statusClasses[status])}>
                {row.score}
              </span>
            </div>
          )
        })}
      </div>
    </section>
  )
}
