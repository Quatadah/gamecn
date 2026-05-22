import * as React from "react"

import { cn } from "@/lib/utils"

export interface GameSidebarItem {
  label: string
  meta?: string
  active?: boolean
  disabled?: boolean
  href?: string
  iconSrc?: string
  onSelect?: () => void
}

export interface GameSidebarSection {
  title: string
  items: GameSidebarItem[]
}

export interface GameSidebarProps extends React.HTMLAttributes<HTMLElement> {
  title?: string
  subtitle?: string
  sections: GameSidebarSection[]
  footer?: React.ReactNode
  iconSrc?: string
  compact?: boolean
}

export function GameSidebar({
  title = "War Table",
  subtitle = "Squad menu",
  sections,
  footer,
  iconSrc = "/gamecn/icons/game-sidebar.png",
  compact = false,
  className,
  ...props
}: GameSidebarProps) {
  return (
    <aside
      className={cn(
        "gamecn-frame relative overflow-hidden rounded-lg border bg-card text-card-foreground shadow-[0_24px_70px_color-mix(in_oklch,var(--background)_70%,black),inset_0_1px_0_color-mix(in_oklch,var(--foreground)_10%,transparent)] [clip-path:var(--gamecn-clip-md)] before:pointer-events-none before:absolute before:inset-0 before:bg-[radial-gradient(circle_at_0_0,color-mix(in_oklch,var(--primary)_18%,transparent),transparent_34%),linear-gradient(135deg,color-mix(in_oklch,var(--foreground)_7%,transparent),transparent_42%)]",
        compact ? "w-full max-w-64" : "w-full max-w-72",
        className,
      )}
      {...props}
    >
      <span className="gamecn-ornament" aria-hidden="true" />
      <header className="gamecn-header relative z-10 flex items-center gap-3 border-b bg-background/55 px-4 py-3">
        <img
          alt=""
          aria-hidden="true"
          className="size-10 shrink-0 object-contain drop-shadow-[0_0_16px_color-mix(in_oklch,var(--primary)_44%,transparent)]"
          src={iconSrc}
        />
        <div className="min-w-0">
          <h3 className="truncate font-[family-name:var(--font-display)] text-lg font-extrabold">
            {title}
          </h3>
          <p className="truncate text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
            {subtitle}
          </p>
        </div>
      </header>
      <nav className={cn("relative z-10 grid gap-4 p-4", compact && "gap-3 p-3")}>
        {sections.map((section) => (
          <div className="grid gap-2" key={section.title}>
            <p className="px-2 text-[0.6875rem] font-bold uppercase tracking-[0.16em] text-muted-foreground">
              {section.title}
            </p>
            <div className="grid gap-1">
              {section.items.map((item) => {
                const content = (
                  <>
                    {item.iconSrc ? (
                      <img alt="" aria-hidden="true" className="size-6 shrink-0 object-contain" src={item.iconSrc} />
                    ) : (
                      <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-primary" />
                    )}
                    <span className="min-w-0 flex-1 truncate text-left">{item.label}</span>
                    {item.meta ? (
                      <span className="gamecn-chip shrink-0 rounded-[4px] border bg-background px-1.5 py-0.5 text-[0.65rem] font-bold text-muted-foreground">
                        {item.meta}
                      </span>
                    ) : null}
                  </>
                )

                const className = cn(
                  "gamecn-list-item flex min-h-10 w-full items-center gap-2 rounded-[5px] border border-transparent px-2.5 text-sm font-semibold text-muted-foreground transition hover:border-border hover:bg-background/70 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50",
                  item.active &&
                    "border-primary/45 bg-primary/12 text-foreground shadow-[inset_0_1px_0_color-mix(in_oklch,var(--foreground)_9%,transparent)]",
                )

                return item.href ? (
                  <a className={className} href={item.href} key={item.label} aria-disabled={item.disabled}>
                    {content}
                  </a>
                ) : (
                  <button
                    className={className}
                    disabled={item.disabled}
                    key={item.label}
                    onClick={item.onSelect}
                    type="button"
                  >
                    {content}
                  </button>
                )
              })}
            </div>
          </div>
        ))}
      </nav>
      {footer ? (
        <footer className="gamecn-footer relative z-10 border-t bg-background/45 px-4 py-3 text-sm text-muted-foreground">
          {footer}
        </footer>
      ) : null}
    </aside>
  )
}
