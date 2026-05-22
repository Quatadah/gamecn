import * as React from "react"

import { cn } from "@/lib/utils"

export interface EquipmentSlotProps extends React.HTMLAttributes<HTMLDivElement> {
  label: string
  item?: string
  rarity?: "common" | "rare" | "epic" | "legendary"
  iconSrc?: string
}

const rarityClasses = {
  common: "[--gamecn-border:var(--gamecn-rarity-common)]",
  rare: "[--gamecn-border:var(--gamecn-rarity-rare)]",
  epic: "[--gamecn-border:var(--gamecn-rarity-epic)]",
  legendary: "[--gamecn-border:var(--gamecn-rarity-legendary)]",
}

export function EquipmentSlot({
  label,
  item,
  rarity = "common",
  iconSrc = "/gamecn/icons/equipment-slot.png",
  className,
  ...props
}: EquipmentSlotProps) {
  return (
    <div
      className={cn(
        "gamecn-frame gamecn-slot grid min-h-28 place-items-center overflow-hidden rounded-lg border bg-card p-3 text-center shadow-[0_14px_36px_color-mix(in_oklch,var(--background)_70%,black),inset_0_1px_0_color-mix(in_oklch,var(--foreground)_10%,transparent)] [clip-path:var(--gamecn-clip-md)]",
        item ? rarityClasses[rarity] : "border-dashed border-border",
        className,
      )}
      {...props}
    >
      <span className="gamecn-ornament" aria-hidden="true" />
      <img
        alt=""
        aria-hidden="true"
        className="size-10 object-contain opacity-90 drop-shadow-[0_0_12px_color-mix(in_oklch,var(--primary)_42%,transparent)]"
        src={iconSrc}
      />
      <div>
        <p className="text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-muted-foreground">
          {label}
        </p>
        <p className="mt-1 text-sm font-semibold text-foreground">
          {item ?? "Empty"}
        </p>
      </div>
    </div>
  )
}
