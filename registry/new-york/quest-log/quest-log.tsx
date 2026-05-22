import * as React from "react"

import { cn } from "@/lib/utils"

export interface QuestStep {
  title: string
  complete?: boolean
}

export interface QuestLogProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string
  zone?: string
  reward?: string
  steps: QuestStep[]
  iconSrc?: string
}

export function QuestLog({
  title,
  zone,
  reward,
  steps,
  iconSrc = "/gamecn/icons/quest-log.png",
  className,
  ...props
}: QuestLogProps) {
  const completed = steps.filter((step) => step.complete).length

  return (
    <section
      className={cn(
        "gamecn-frame gamecn-paper relative overflow-hidden rounded-lg border bg-card p-4 text-card-foreground shadow-[0_22px_60px_color-mix(in_oklch,var(--background)_68%,black),inset_0_1px_0_color-mix(in_oklch,var(--foreground)_10%,transparent)] [clip-path:var(--gamecn-clip-md)] before:pointer-events-none before:absolute before:inset-0 before:bg-[radial-gradient(circle_at_0_0,color-mix(in_oklch,var(--accent)_14%,transparent),transparent_34%),linear-gradient(135deg,color-mix(in_oklch,var(--foreground)_7%,transparent),transparent_32%)] after:pointer-events-none after:absolute after:inset-[3px] after:border after:border-foreground/8",
        className,
      )}
      {...props}
    >
      <span className="gamecn-ornament" aria-hidden="true" />
      <div className="relative z-10 flex items-start justify-between gap-4">
        <div className="flex items-start gap-3">
          <img
            alt=""
            aria-hidden="true"
            className="size-11 object-contain drop-shadow-[0_0_14px_color-mix(in_oklch,var(--accent)_50%,transparent)]"
            src={iconSrc}
          />
          <div className="space-y-1">
            <h3 className="font-[family-name:var(--font-display)] text-xl font-bold leading-tight">
              {title}
            </h3>
            {zone ? (
              <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
                <span className="size-2 rounded-full bg-primary shadow-[0_0_8px_currentColor]" aria-hidden="true" />
                {zone}
              </p>
            ) : null}
          </div>
        </div>
        <span className="gamecn-chip rounded-[4px] border bg-background/80 px-2 py-1 font-[family-name:var(--font-display)] text-xs font-bold tabular-nums text-muted-foreground">
          {completed}/{steps.length}
        </span>
      </div>
      <ol className="relative z-10 mt-5 space-y-2">
        {steps.map((step, index) => (
          <li
            className="gamecn-list-item flex items-start gap-3 rounded-[5px] border bg-background/65 p-3 shadow-[inset_0_1px_0_color-mix(in_oklch,var(--foreground)_7%,transparent)]"
            key={`${step.title}-${index}`}
          >
            <span
              className={cn(
                "mt-0.5 size-4 shrink-0 rounded-full border shadow-[inset_0_1px_0_color-mix(in_oklch,white_22%,transparent)]",
                step.complete
                  ? "border-primary bg-primary shadow-[0_0_10px_color-mix(in_oklch,var(--primary)_55%,transparent)]"
                  : "border-muted-foreground/50 bg-muted",
              )}
              aria-hidden="true"
            />
            <span
              className={cn(
                "text-sm leading-5",
                step.complete
                  ? "text-muted-foreground line-through"
                  : "text-foreground",
              )}
            >
              {step.title}
            </span>
          </li>
        ))}
      </ol>
      {reward ? (
        <div className="gamecn-chip relative z-10 mt-4 flex items-center gap-2 rounded-[5px] border bg-secondary p-3 text-sm shadow-[inset_0_1px_0_color-mix(in_oklch,var(--foreground)_8%,transparent)]">
          <img
            alt=""
            aria-hidden="true"
            className="size-6 object-contain drop-shadow-[0_0_10px_color-mix(in_oklch,var(--accent)_55%,transparent)]"
            src="/gamecn/icons/game-badge.png"
          />
          <span className="font-medium text-secondary-foreground">{reward}</span>
        </div>
      ) : null}
    </section>
  )
}
