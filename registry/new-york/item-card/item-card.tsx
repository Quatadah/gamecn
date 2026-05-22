import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const itemCardVariants = cva(
  "gamecn-frame relative overflow-hidden rounded-lg border bg-card p-4 text-card-foreground shadow-[0_22px_60px_color-mix(in_oklch,var(--background)_68%,black),inset_0_1px_0_color-mix(in_oklch,var(--foreground)_10%,transparent)] [clip-path:var(--gamecn-clip-md)] before:pointer-events-none before:absolute before:inset-0 before:bg-[linear-gradient(135deg,color-mix(in_oklch,var(--foreground)_8%,transparent),transparent_34%)] after:pointer-events-none after:absolute after:inset-[3px] after:border after:border-foreground/8",
  {
    variants: {
      rarity: {
        common: "[--gamecn-border:var(--gamecn-rarity-common)]",
        rare: "[--gamecn-border:var(--gamecn-rarity-rare)]",
        epic: "[--gamecn-border:var(--gamecn-rarity-epic)]",
        legendary: "[--gamecn-border:var(--gamecn-rarity-legendary)]",
      },
    },
    defaultVariants: {
      rarity: "common",
    },
  },
)

export interface ItemCardProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof itemCardVariants> {
  name: string
  type?: string
  level?: number
  stats?: string[]
  iconSrc?: string
}

export function ItemCard({
  name,
  type,
  level,
  stats = [],
  iconSrc = "/gamecn/icons/item-card.png",
  rarity,
  className,
  ...props
}: ItemCardProps) {
  return (
    <article className={cn(itemCardVariants({ rarity }), className)} {...props}>
      <span className="gamecn-ornament" aria-hidden="true" />
      <div className="relative z-10 flex items-start gap-3">
        <div className="gamecn-icon-well grid size-14 place-items-center rounded-[5px] border bg-background text-primary shadow-[0_0_22px_color-mix(in_oklch,var(--primary)_18%,transparent),inset_0_1px_0_color-mix(in_oklch,var(--foreground)_10%,transparent)]">
          <img
            alt=""
            aria-hidden="true"
            className="size-12 object-contain drop-shadow-[0_0_14px_color-mix(in_oklch,var(--primary)_45%,transparent)]"
            src={iconSrc}
          />
        </div>
        <div className="min-w-0">
          <h3 className="truncate font-[family-name:var(--font-display)] text-lg font-bold">
            {name}
          </h3>
          <p className="text-sm text-muted-foreground">
            {[type, level ? `Lvl ${level}` : null].filter(Boolean).join(" • ")}
          </p>
        </div>
      </div>
      {stats.length ? (
        <ul className="relative z-10 mt-4 space-y-2 text-sm">
          {stats.map((stat) => (
            <li className="gamecn-list-item rounded-[5px] border bg-background/65 px-3 py-2 shadow-[inset_0_1px_0_color-mix(in_oklch,var(--foreground)_7%,transparent)]" key={stat}>
              {stat}
            </li>
          ))}
        </ul>
      ) : null}
    </article>
  )
}
