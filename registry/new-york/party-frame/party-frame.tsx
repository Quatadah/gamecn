import * as React from "react"

import { cn } from "@/lib/utils"

export interface PartyMember {
  name: string
  role?: string
  health: number
  maxHealth?: number
  iconSrc?: string
}

export interface PartyFrameProps extends React.HTMLAttributes<HTMLDivElement> {
  members: PartyMember[]
  iconSrc?: string
}

export function PartyFrame({
  members,
  iconSrc = "/gamecn/icons/party-frame.png",
  className,
  ...props
}: PartyFrameProps) {
  return (
    <div className={cn("grid gap-2", className)} {...props}>
      {members.map((member) => {
        const max = member.maxHealth ?? 100
        const percentage = Math.round((Math.min(member.health, max) / max) * 100)

        return (
          <div
            className="gamecn-frame rounded-[6px] border bg-card p-3 shadow-[0_14px_34px_color-mix(in_oklch,var(--background)_70%,black),inset_0_1px_0_color-mix(in_oklch,var(--foreground)_10%,transparent)] [clip-path:var(--gamecn-clip-md)]"
            key={member.name}
          >
            <span className="gamecn-ornament" aria-hidden="true" />
            <div className="mb-2 flex items-center justify-between gap-3">
              <div className="flex min-w-0 items-center gap-2">
                <img
                  alt=""
                  aria-hidden="true"
                  className="size-8 shrink-0 object-contain drop-shadow-[0_0_10px_color-mix(in_oklch,var(--primary)_42%,transparent)]"
                  src={member.iconSrc ?? iconSrc}
                />
                <div className="min-w-0">
                <p className="font-[family-name:var(--font-display)] font-bold leading-none">
                  {member.name}
                </p>
                {member.role ? (
                  <p className="mt-1 text-xs text-muted-foreground">{member.role}</p>
                ) : null}
                </div>
              </div>
              <span className="gamecn-chip text-xs font-semibold tabular-nums text-muted-foreground">
                {member.health}/{max}
              </span>
            </div>
            <div className="gamecn-meter-track h-3 overflow-hidden rounded-[4px] border border-background bg-muted shadow-[inset_0_2px_8px_color-mix(in_oklch,var(--background)_75%,black)]">
              <div
                className="gamecn-meter-fill h-full bg-primary shadow-[0_0_16px_color-mix(in_oklch,var(--primary)_44%,transparent)]"
                style={{ width: `${percentage}%` }}
              />
            </div>
          </div>
        )
      })}
    </div>
  )
}
