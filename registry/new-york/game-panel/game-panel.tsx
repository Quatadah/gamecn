import * as React from "react"

import { cn } from "@/lib/utils"

export interface GamePanelProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string
  description?: string
  actions?: React.ReactNode
  iconSrc?: string
}

export function GamePanel({
  title,
  description,
  actions,
  iconSrc = "/gamecn/icons/game-panel.png",
  className,
  children,
  ...props
}: GamePanelProps) {
  return (
    <section
      className={cn(
        "gamecn-frame relative overflow-hidden rounded-lg border bg-card text-card-foreground shadow-[0_24px_70px_color-mix(in_oklch,var(--background)_66%,black),inset_0_1px_0_color-mix(in_oklch,var(--foreground)_10%,transparent)] [clip-path:var(--gamecn-clip-md)] before:pointer-events-none before:absolute before:inset-0 before:bg-[linear-gradient(135deg,color-mix(in_oklch,var(--foreground)_8%,transparent),transparent_34%),radial-gradient(circle_at_85%_0,color-mix(in_oklch,var(--primary)_12%,transparent),transparent_30%)] after:pointer-events-none after:absolute after:inset-[3px] after:border after:border-foreground/8",
        className,
      )}
      {...props}
    >
      <span className="gamecn-ornament" aria-hidden="true" />
      {(title || description || actions) && (
        <header className="gamecn-header relative z-10 flex items-start justify-between gap-4 border-b bg-background/55 px-4 py-3">
          <div className="flex min-w-0 items-start gap-3">
            {iconSrc ? (
              <img
                alt=""
                aria-hidden="true"
                className="mt-0.5 size-9 shrink-0 object-contain drop-shadow-[0_0_14px_color-mix(in_oklch,var(--primary)_42%,transparent)]"
                src={iconSrc}
              />
            ) : null}
            <div className="min-w-0">
            {title ? (
              <h3 className="truncate font-[family-name:var(--font-display)] text-lg font-bold">
                {title}
              </h3>
            ) : null}
            {description ? (
              <p className="mt-1 text-sm text-muted-foreground">{description}</p>
            ) : null}
            </div>
          </div>
          {actions ? <div className="gamecn-chip shrink-0">{actions}</div> : null}
        </header>
      )}
      <div className="relative z-10 p-4">{children}</div>
    </section>
  )
}
