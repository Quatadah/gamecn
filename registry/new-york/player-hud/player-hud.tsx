import * as React from "react"

import { AmmoCounter } from "@/components/ui/ammo-counter"
import { CooldownRadial } from "@/components/ui/cooldown-radial"
import { HealthBar } from "@/components/ui/health-bar"
import { ResourcePips } from "@/components/ui/resource-pips"
import { StatusEffectStack, type StatusEffect } from "@/components/ui/status-effect-stack"
import { cn } from "@/lib/utils"

export interface PlayerHudProps extends React.HTMLAttributes<HTMLDivElement> {
  health: number
  mana?: number
  ammo?: number
  reserve?: number
  combo?: number
  cooldowns?: number[]
  effects?: StatusEffect[]
  compact?: boolean
}

export function PlayerHud({
  health,
  mana = 64,
  ammo = 18,
  reserve = 72,
  combo = 3,
  cooldowns = [90, 48, 16],
  effects = [],
  compact = false,
  className,
  ...props
}: PlayerHudProps) {
  return (
    <section
      className={cn(
        "gamecn-frame gamecn-hud relative grid gap-3 overflow-hidden rounded-xl border bg-background/95 p-3 shadow-[0_28px_90px_color-mix(in_oklch,var(--background)_55%,black),inset_0_1px_0_color-mix(in_oklch,var(--foreground)_10%,transparent)] [clip-path:var(--gamecn-clip-md)] before:pointer-events-none before:absolute before:inset-0 before:bg-[radial-gradient(circle_at_0_0,color-mix(in_oklch,var(--primary)_15%,transparent),transparent_28%),linear-gradient(135deg,color-mix(in_oklch,var(--foreground)_8%,transparent),transparent_36%)] after:pointer-events-none after:absolute after:inset-[4px] after:border after:border-foreground/8 sm:p-4 md:grid-cols-[minmax(220px,1fr)_auto] lg:grid-cols-[minmax(260px,1fr)_auto_auto]",
        compact && "max-w-3xl gap-2 p-3 md:grid-cols-[1fr_auto]",
        className,
      )}
      {...props}
    >
      <span className="gamecn-ornament" aria-hidden="true" />
      <div className="relative z-10 min-w-0 space-y-2 sm:space-y-3">
        <HealthBar label="Health" value={health} />
        <HealthBar label="Mana" tone="mana" value={mana} />
        <ResourcePips label="Combo" value={combo} />
      </div>
      <div className="relative z-10 flex min-w-0 flex-wrap items-center gap-2">
        {cooldowns.map((cooldown, index) => (
          <CooldownRadial
            key={index}
            label={`S${index + 1}`}
            size={compact ? 50 : 58}
            value={cooldown}
          />
        ))}
      </div>
      <div className="relative z-10 grid gap-3 md:col-span-2 lg:col-span-1">
        <AmmoCounter current={ammo} reserve={reserve} />
        {effects.length ? <StatusEffectStack effects={effects} size={compact ? "sm" : "md"} /> : null}
      </div>
    </section>
  )
}
