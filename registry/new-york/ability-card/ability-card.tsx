import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const abilityCardVariants = cva(
  "gamecn-frame group relative grid min-h-48 overflow-hidden rounded-lg border bg-card p-4 text-card-foreground shadow-[0_22px_60px_color-mix(in_oklch,var(--background)_66%,black),inset_0_1px_0_color-mix(in_oklch,var(--foreground)_12%,transparent)] transition duration-200 [clip-path:var(--gamecn-clip-md)] before:pointer-events-none before:absolute before:inset-0 before:bg-[radial-gradient(circle_at_20%_0,color-mix(in_oklch,var(--primary)_18%,transparent),transparent_38%),linear-gradient(135deg,color-mix(in_oklch,var(--foreground)_8%,transparent),transparent_32%)] after:pointer-events-none after:absolute after:inset-[3px] after:border after:border-foreground/8 hover:-translate-y-1 hover:border-primary/70 hover:shadow-[0_28px_70px_color-mix(in_oklch,var(--primary)_18%,black)]",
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

const rarityLabel: Record<NonNullable<AbilityCardProps["rarity"]>, string> = {
  common: "Common",
  rare: "Rare",
  epic: "Epic",
  legendary: "Legendary",
}

export interface AbilityCardProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof abilityCardVariants> {
  name: string
  description: string
  cost?: number
  cooldown?: string
  range?: string
  iconSrc?: string
}

export function AbilityCard({
  name,
  description,
  cost,
  cooldown,
  range,
  iconSrc = "/gamecn/icons/ability-card.png",
  rarity,
  className,
  ...props
}: AbilityCardProps) {
  const resolvedRarity = rarity ?? "common"

  return (
    <div className={cn(abilityCardVariants({ rarity }), className)} {...props}>
      <span className="gamecn-ornament" aria-hidden="true" />
      <div className="gamecn-badge absolute right-3 top-3 z-10 rounded-[4px] border bg-background/80 px-2 py-1 font-[family-name:var(--font-display)] text-[0.6875rem] font-bold uppercase tracking-[0.16em] text-muted-foreground shadow-[inset_0_1px_0_color-mix(in_oklch,var(--foreground)_10%,transparent)]">
        {rarityLabel[resolvedRarity]}
      </div>
      <div className="gamecn-icon-well relative z-10 flex h-12 w-12 items-center justify-center rounded-[5px] border border-primary/40 bg-primary text-primary-foreground shadow-[0_0_0_4px_color-mix(in_oklch,var(--primary)_16%,transparent),0_0_24px_color-mix(in_oklch,var(--primary)_30%,transparent),inset_0_1px_0_color-mix(in_oklch,white_38%,transparent)]">
        <img
          alt=""
          aria-hidden="true"
          className="size-10 object-contain drop-shadow-[0_0_12px_color-mix(in_oklch,var(--primary-foreground)_70%,transparent)]"
          src={iconSrc}
        />
      </div>
      <div className="relative z-10 mt-5 space-y-2">
        <h3 className="font-[family-name:var(--font-display)] text-2xl font-extrabold leading-tight">
          {name}
        </h3>
        <p className="max-w-[34ch] text-sm leading-6 text-muted-foreground">
          {description}
        </p>
      </div>
      <dl className="relative z-10 mt-5 grid grid-cols-3 gap-2 text-xs">
        <Stat iconSrc="/gamecn/icons/resource-pips.png" label="Cost" value={cost ?? "-"} />
        <Stat iconSrc="/gamecn/icons/cooldown-radial.png" label="CD" value={cooldown ?? "-"} />
        <Stat iconSrc="/gamecn/icons/minimap-frame.png" label="Range" value={range ?? "-"} />
      </dl>
    </div>
  )
}

function Stat({
  iconSrc,
  label,
  value,
}: {
  iconSrc: string
  label: string
  value: React.ReactNode
}) {
  return (
    <div className="gamecn-chip rounded-[5px] border bg-background/70 p-2 shadow-[inset_0_1px_0_color-mix(in_oklch,var(--foreground)_8%,transparent)]">
      <dt className="flex items-center gap-1.5 text-muted-foreground">
        <img alt="" aria-hidden="true" className="size-4 object-contain" src={iconSrc} />
        {label}
      </dt>
      <dd className="mt-1 font-semibold tabular-nums text-foreground">{value}</dd>
    </div>
  )
}
