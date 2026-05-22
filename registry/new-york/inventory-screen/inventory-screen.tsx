import * as React from "react"

import { CharacterStats, type CharacterStat } from "@/components/ui/character-stats"
import { EquipmentSlot } from "@/components/ui/equipment-slot"
import { InventoryGrid, type InventoryItem } from "@/components/ui/inventory-grid"
import { ItemCard } from "@/components/ui/item-card"
import { cn } from "@/lib/utils"

export interface InventoryScreenProps extends React.HTMLAttributes<HTMLDivElement> {
  characterName: string
  stats: CharacterStat[]
  items: InventoryItem[]
  selectedIndex?: number
  compact?: boolean
}

export function InventoryScreen({
  characterName,
  stats,
  items,
  selectedIndex = 0,
  compact = false,
  className,
  ...props
}: InventoryScreenProps) {
  const selectedItem = items[selectedIndex]

  return (
    <section
      className={cn(
        "gamecn-frame relative grid gap-3 overflow-hidden rounded-xl border bg-background/95 p-3 shadow-[0_28px_90px_color-mix(in_oklch,var(--background)_55%,black),inset_0_1px_0_color-mix(in_oklch,var(--foreground)_10%,transparent)] [clip-path:var(--gamecn-clip-md)] before:pointer-events-none before:absolute before:inset-0 before:bg-[radial-gradient(circle_at_100%_0,color-mix(in_oklch,var(--accent)_12%,transparent),transparent_28%),linear-gradient(135deg,color-mix(in_oklch,var(--foreground)_8%,transparent),transparent_36%)] after:pointer-events-none after:absolute after:inset-[4px] after:border after:border-foreground/8 sm:p-4 md:grid-cols-[220px_1fr] xl:grid-cols-[240px_1fr_280px]",
        compact && "max-w-5xl xl:grid-cols-[220px_1fr]",
        className,
      )}
      {...props}
    >
      <span className="gamecn-ornament" aria-hidden="true" />
      <aside className="relative z-10 space-y-3">
        <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold">
          {characterName}
        </h2>
        <EquipmentSlot label="Weapon" item="Ember Pike" rarity="legendary" />
        <EquipmentSlot label="Armor" item="Ashguard Mail" rarity="epic" />
        <EquipmentSlot label="Relic" />
      </aside>
      <div className="relative z-10">
        <InventoryGrid
          columns={compact ? 4 : 5}
          items={items}
          selectedIndex={selectedIndex}
          slotSize={compact ? "sm" : "md"}
          slots={compact ? 12 : 20}
        />
      </div>
      <aside className="relative z-10 space-y-3 md:col-span-2 xl:col-span-1">
        <CharacterStats columns={compact ? 1 : 2} density={compact ? "compact" : "default"} stats={stats} />
        {selectedItem ? (
          <ItemCard
            name={selectedItem.name}
            type="Selected"
            level={42}
            rarity={selectedItem.rarity ?? "common"}
            stats={["+18 Power", "+12 Burn", "Execute refreshes dash"]}
          />
        ) : null}
      </aside>
    </section>
  )
}
