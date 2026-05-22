import * as React from "react"

import { cn } from "@/lib/utils"

export interface CraftingJob {
  id: string
  name: string
  progress: number
  timeLeft?: string
  status?: "queued" | "crafting" | "ready" | "blocked"
}

export interface CraftingQueueProps extends React.HTMLAttributes<HTMLDivElement> {
  jobs: CraftingJob[]
  emptyText?: string
  iconSrc?: string
  compact?: boolean
}

const statusClasses = {
  queued: "border-border text-muted-foreground",
  crafting: "border-primary/60 text-primary",
  ready: "border-[var(--gamecn-tone-success)] text-[var(--gamecn-tone-success)]",
  blocked: "border-[var(--gamecn-tone-danger)] text-[var(--gamecn-tone-danger)]",
}

export function CraftingQueue({
  jobs,
  emptyText = "No crafting jobs queued",
  iconSrc = "/gamecn/icons/crafting-queue.png",
  compact = false,
  className,
  ...props
}: CraftingQueueProps) {
  return (
    <section
      className={cn(
        "gamecn-frame relative overflow-hidden rounded-lg border bg-card p-4 text-card-foreground shadow-[0_22px_60px_color-mix(in_oklch,var(--background)_68%,black),inset_0_1px_0_color-mix(in_oklch,var(--foreground)_10%,transparent)] [clip-path:var(--gamecn-clip-md)]",
        compact && "p-3",
        className,
      )}
      {...props}
    >
      <span className="gamecn-ornament" aria-hidden="true" />
      <div className="gamecn-header mb-3 flex items-center gap-2">
        <img alt="" aria-hidden="true" className="size-9 object-contain" src={iconSrc} />
        <h3 className="font-[family-name:var(--font-display)] text-lg font-bold">
          Crafting Queue
        </h3>
      </div>
      {jobs.length ? (
        <ol className="grid gap-2">
          {jobs.map((job) => {
            const status = job.status ?? "queued"
            const progress = Math.min(100, Math.max(0, job.progress))

            return (
              <li
                className={cn("gamecn-list-item rounded-[6px] border bg-background/65 p-3", statusClasses[status])}
                key={job.id}
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="min-w-0 truncate text-sm font-bold">{job.name}</span>
                  <span className="text-xs font-semibold uppercase tracking-[0.12em]">
                    {job.timeLeft ?? status}
                  </span>
                </div>
                <div className="gamecn-meter-track mt-2 h-2 overflow-hidden rounded-full border border-background bg-muted">
                  <div className="gamecn-meter-fill h-full rounded-full bg-current" style={{ width: `${progress}%` }} />
                </div>
              </li>
            )
          })}
        </ol>
      ) : (
        <div className="gamecn-list-item rounded-[6px] border border-dashed bg-background/45 p-4 text-sm text-muted-foreground">
          {emptyText}
        </div>
      )}
    </section>
  )
}
