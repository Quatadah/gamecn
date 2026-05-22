import * as React from "react"

import { cn } from "@/lib/utils"

type ResourcePipsTone = "focus" | "rage" | "shield" | "combo"

const toneClasses: Record<ResourcePipsTone, string> = {
  focus: "bg-[var(--gamecn-resource-focus)] shadow-[0_0_12px_color-mix(in_oklch,var(--gamecn-resource-focus)_60%,transparent)]",
  rage: "bg-[var(--gamecn-resource-rage)] shadow-[0_0_12px_color-mix(in_oklch,var(--gamecn-resource-rage)_60%,transparent)]",
  shield: "bg-[var(--gamecn-resource-shield)] shadow-[0_0_12px_color-mix(in_oklch,var(--gamecn-resource-shield)_60%,transparent)]",
  combo: "bg-[var(--gamecn-resource-combo)] shadow-[0_0_12px_color-mix(in_oklch,var(--gamecn-resource-combo)_60%,transparent)]",
}

export interface ResourcePipsProps extends React.HTMLAttributes<HTMLDivElement> {
  value: number
  max?: number
  label?: string
  tone?: ResourcePipsTone
  iconSrc?: string
}

export function ResourcePips({
  value,
  max = 5,
  label = "Resource",
  tone = "combo",
  iconSrc = "/gamecn/icons/resource-pips.png",
  className,
  ...props
}: ResourcePipsProps) {
  const safeMax = Math.max(1, max)
  const safeValue = Math.min(Math.max(value, 0), safeMax)

  return (
    <div className={cn("inline-flex items-center gap-2", className)} {...props}>
      <span className="sr-only">
        {label}: {safeValue} of {safeMax}
      </span>
      {iconSrc ? (
        <img
          alt=""
          aria-hidden="true"
          className="size-7 object-contain drop-shadow-[0_0_12px_color-mix(in_oklch,var(--primary)_45%,transparent)]"
          src={iconSrc}
        />
      ) : null}
      {Array.from({ length: safeMax }).map((_, index) => {
        const active = index < safeValue

        return (
          <span
            aria-hidden="true"
            className={cn(
              "gamecn-chip h-5 w-8 rounded-[5px] border shadow-[inset_0_1px_0_color-mix(in_oklch,white_18%,transparent),0_8px_18px_color-mix(in_oklch,var(--background)_70%,black)] transition [clip-path:var(--gamecn-clip-md)]",
              active
                ? cn("border-transparent", toneClasses[tone])
                : "border-border bg-muted",
            )}
            key={index}
          />
        )
      })}
    </div>
  )
}
