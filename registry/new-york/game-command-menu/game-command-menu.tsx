import * as React from "react"

import { cn } from "@/lib/utils"

export interface GameCommandItem {
  label: string
  description?: string
  shortcut?: string
  active?: boolean
  disabled?: boolean
  iconSrc?: string
  onSelect?: () => void
}

export interface GameCommandMenuProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string
  placeholder?: string
  value?: string
  items: GameCommandItem[]
  iconSrc?: string
}

export function GameCommandMenu({
  title = "Command Relay",
  placeholder = "Search commands...",
  value = "",
  items,
  iconSrc = "/gamecn/icons/game-command-menu.png",
  className,
  ...props
}: GameCommandMenuProps) {
  return (
    <div
      className={cn(
        "gamecn-frame relative w-full max-w-xl overflow-hidden rounded-lg border bg-card text-card-foreground shadow-[0_24px_70px_color-mix(in_oklch,var(--background)_68%,black),inset_0_1px_0_color-mix(in_oklch,var(--foreground)_10%,transparent)] [clip-path:var(--gamecn-clip-md)] before:pointer-events-none before:absolute before:inset-0 before:bg-[radial-gradient(circle_at_100%_0,color-mix(in_oklch,var(--primary)_16%,transparent),transparent_34%)]",
        className,
      )}
      {...props}
    >
      <span className="gamecn-ornament" aria-hidden="true" />
      <header className="gamecn-header relative z-10 flex items-center gap-3 border-b bg-background/55 px-5 py-4">
        <img alt="" aria-hidden="true" className="size-10 object-contain" src={iconSrc} />
        <div className="min-w-0">
          <h3 className="font-[family-name:var(--font-display)] text-lg font-extrabold">{title}</h3>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">Quick actions</p>
        </div>
      </header>
      <label className="relative z-10 block border-b p-4">
        <span className="sr-only">{placeholder}</span>
        <input
          className="gamecn-menu-trigger min-h-11 w-full rounded-[5px] border bg-background px-4 py-2 text-sm leading-5 outline-none transition placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-ring/35"
          defaultValue={value}
          placeholder={placeholder}
          type="search"
        />
      </label>
      <div className="relative z-10 grid gap-1.5 p-4">
        {items.map((item) => (
          <button
            className={cn(
              "gamecn-menu-item grid min-h-14 grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-[5px] border border-transparent px-4 py-3 text-left transition hover:border-border hover:bg-background/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-45",
              item.active && "border-primary/45 bg-primary/12",
            )}
            disabled={item.disabled}
            key={item.label}
            onClick={item.onSelect}
            type="button"
          >
            {item.iconSrc ? (
              <img alt="" aria-hidden="true" className="size-7 object-contain" src={item.iconSrc} />
            ) : (
              <span aria-hidden="true" className="size-2 rounded-full bg-primary" />
            )}
            <span className="min-w-0">
              <span className="block truncate text-sm font-bold">{item.label}</span>
              {item.description ? (
                <span className="block truncate text-xs text-muted-foreground">{item.description}</span>
              ) : null}
            </span>
            {item.shortcut ? (
              <span className="gamecn-chip rounded-[4px] border bg-background px-2 py-1 font-mono text-[0.68rem] text-muted-foreground">
                {item.shortcut}
              </span>
            ) : null}
          </button>
        ))}
      </div>
    </div>
  )
}
