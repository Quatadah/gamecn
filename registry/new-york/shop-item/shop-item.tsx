import * as React from "react"

import { cn } from "@/lib/utils"

export interface ShopItemProps extends React.HTMLAttributes<HTMLDivElement> {
  name: string
  description?: string
  price: number | string
  currency?: string
  rarity?: "common" | "rare" | "epic" | "legendary"
  stock?: number
  owned?: boolean
  disabled?: boolean
  iconSrc?: string
  onBuy?: () => void
}

const rarityClasses = {
  common: "[--gamecn-border:var(--gamecn-rarity-common)]",
  rare: "[--gamecn-border:var(--gamecn-rarity-rare)]",
  epic: "[--gamecn-border:var(--gamecn-rarity-epic)]",
  legendary: "[--gamecn-border:var(--gamecn-rarity-legendary)]",
}

export function ShopItem({
  name,
  description,
  price,
  currency = "gold",
  rarity = "common",
  stock,
  owned = false,
  disabled = false,
  iconSrc = "/gamecn/icons/shop-item.png",
  onBuy,
  className,
  ...props
}: ShopItemProps) {
  const unavailable = disabled || owned || stock === 0

  return (
    <article
      className={cn(
        "gamecn-frame relative overflow-hidden rounded-lg border bg-card p-4 text-card-foreground shadow-[0_20px_54px_color-mix(in_oklch,var(--background)_70%,black),inset_0_1px_0_color-mix(in_oklch,var(--foreground)_10%,transparent)] [clip-path:var(--gamecn-clip-md)] before:pointer-events-none before:absolute before:inset-0 before:bg-[linear-gradient(135deg,color-mix(in_oklch,var(--foreground)_8%,transparent),transparent_34%)]",
        rarityClasses[rarity],
        unavailable && "opacity-70",
        className,
      )}
      {...props}
    >
      <span className="gamecn-ornament" aria-hidden="true" />
      <div className="relative z-10 grid gap-3 sm:grid-cols-[auto_minmax(0,1fr)] sm:items-start">
        <div className="gamecn-icon-well grid size-16 shrink-0 place-items-center rounded-[6px] border bg-background">
          <img alt="" aria-hidden="true" className="size-13 object-contain" src={iconSrc} />
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="truncate font-[family-name:var(--font-display)] text-lg font-bold">
            {name}
          </h3>
          {description ? (
            <p className="mt-1 line-clamp-2 text-sm leading-5 text-muted-foreground">
              {description}
            </p>
          ) : null}
          <div className="mt-3 grid grid-cols-[max-content_minmax(0,1fr)] items-center gap-3">
            <span className="gamecn-chip inline-flex min-h-8 items-center whitespace-nowrap rounded-[4px] border bg-background px-2.5 py-1 text-sm font-bold tabular-nums">
              {price} {currency}
            </span>
            {stock !== undefined ? (
              <span className="gamecn-chip inline-flex min-h-8 items-center justify-self-end whitespace-nowrap rounded-[4px] border bg-background/70 px-2.5 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                Stock {stock}
              </span>
            ) : null}
          </div>
        </div>
      </div>
      <button
        className="gamecn-action relative z-10 mt-4 h-10 w-full rounded-[5px] border bg-primary px-3 font-[family-name:var(--font-display)] text-sm font-extrabold uppercase tracking-[0.12em] text-primary-foreground transition hover:bg-primary/90 disabled:cursor-not-allowed disabled:bg-muted disabled:text-muted-foreground"
        disabled={unavailable}
        onClick={onBuy}
        type="button"
      >
        {owned ? "Owned" : stock === 0 ? "Sold out" : "Buy"}
      </button>
    </article>
  )
}
