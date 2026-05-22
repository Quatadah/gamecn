import * as React from "react"

import { cn } from "@/lib/utils"

export interface InventoryItem {
  name: string
  quantity?: number
  rarity?: "common" | "rare" | "epic" | "legendary"
  iconSrc?: string
  locked?: boolean
  disabled?: boolean
}

export interface InventoryGridProps extends React.HTMLAttributes<HTMLDivElement> {
  items: InventoryItem[]
  slots?: number
  columns?: number
  iconSrc?: string
  selectedIndex?: number
  emptyLabel?: string
  slotSize?: "sm" | "md" | "lg"
  showLabels?: boolean
  onSelectItem?: (item: InventoryItem, index: number) => void
}

const rarityClasses = {
  common: "[--gamecn-border:var(--gamecn-rarity-common)]",
  rare: "[--gamecn-border:var(--gamecn-rarity-rare)]",
  epic: "[--gamecn-border:var(--gamecn-rarity-epic)]",
  legendary: "[--gamecn-border:var(--gamecn-rarity-legendary)]",
}

const slotSizeClasses = {
  sm: "min-h-14 p-1.5 text-[0.6875rem] [&_img]:size-7",
  md: "min-h-16 p-2 text-xs [&_img]:size-8",
  lg: "min-h-20 p-2.5 text-sm [&_img]:size-10",
}

export function InventoryGrid({
  items,
  slots = 16,
  columns = 4,
  iconSrc = "/gamecn/icons/inventory-grid.png",
  selectedIndex,
  emptyLabel = "Empty slot",
  slotSize = "md",
  showLabels = true,
  onSelectItem,
  className,
  ...props
}: InventoryGridProps) {
  return (
    <div
      className={cn("grid gap-2", className)}
      style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
      {...props}
    >
      {Array.from({ length: slots }).map((_, index) => {
        const item = items[index]
        const unavailable = !item || item.disabled || item.locked
        const interactive = Boolean(item && !item.disabled && !item.locked)
        const selected = selectedIndex === index

        return (
          <button
            aria-label={item ? `${item.name}${selected ? ", selected" : ""}` : emptyLabel}
            className={cn(
              "gamecn-frame gamecn-slot relative grid aspect-square place-items-center overflow-hidden rounded-[6px] border bg-card text-center shadow-[0_10px_26px_color-mix(in_oklch,var(--background)_72%,black),inset_0_1px_0_color-mix(in_oklch,var(--foreground)_10%,transparent)] transition [clip-path:var(--gamecn-clip-md)] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-1/2 before:bg-white/8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              slotSizeClasses[slotSize],
              item ? rarityClasses[item.rarity ?? "common"] : "border-dashed",
              interactive && "hover:-translate-y-0.5 hover:border-primary hover:shadow-[0_14px_34px_color-mix(in_oklch,var(--primary)_18%,black)]",
              selected && "border-primary ring-2 ring-primary/35",
              item?.disabled && "opacity-45 grayscale",
              item?.locked && "opacity-70",
            )}
            disabled={unavailable}
            key={index}
            onClick={() => item && onSelectItem?.(item, index)}
            type="button"
          >
            {item ? (
              <>
                <span className="gamecn-ornament" aria-hidden="true" />
                <img
                  alt=""
                  aria-hidden="true"
                  className="relative z-10 mb-1 object-contain drop-shadow-[0_0_10px_color-mix(in_oklch,var(--primary)_42%,transparent)]"
                  src={item.iconSrc ?? iconSrc}
                />
                {showLabels ? (
                  <span className="relative z-10 line-clamp-2 font-semibold leading-tight">
                    {item.name}
                  </span>
                ) : null}
                {item.locked ? (
                  <span className="gamecn-chip absolute inset-x-1 bottom-1 z-10 rounded-[3px] border bg-background/90 px-1 text-[0.625rem] font-bold uppercase tracking-[0.12em] text-muted-foreground">
                    Locked
                  </span>
                ) : null}
                {item.quantity !== undefined ? (
                  <span className="gamecn-chip absolute bottom-1 right-1 z-10 rounded-[3px] border bg-background px-1 text-[0.625rem] font-bold tabular-nums">
                    {item.quantity}
                  </span>
                ) : null}
              </>
            ) : (
              <>
                <span className="gamecn-ornament" aria-hidden="true" />
                <span className="relative z-10 text-[0.625rem] font-semibold uppercase tracking-[0.14em] text-muted-foreground/70">
                  {showLabels ? emptyLabel : ""}
                </span>
              </>
            )}
          </button>
        )
      })}
    </div>
  )
}
