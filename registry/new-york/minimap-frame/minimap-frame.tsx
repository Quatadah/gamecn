import * as React from "react"

import { cn } from "@/lib/utils"

export interface MinimapMarker {
  x: number
  y: number
  label?: string
  tone?: "player" | "objective" | "danger"
}

export interface MinimapFrameProps extends React.HTMLAttributes<HTMLDivElement> {
  zone?: string
  markers?: MinimapMarker[]
  iconSrc?: string
}

const markerClasses = {
  player: "bg-primary",
  objective: "bg-[var(--gamecn-tone-warning)]",
  danger: "bg-[var(--gamecn-tone-danger)]",
}

export function MinimapFrame({
  zone = "Unknown Zone",
  markers = [],
  iconSrc = "/gamecn/icons/minimap-frame.png",
  className,
  ...props
}: MinimapFrameProps) {
  return (
    <section
      className={cn(
        "gamecn-frame overflow-hidden rounded-lg border bg-card text-card-foreground shadow-[0_24px_70px_color-mix(in_oklch,var(--background)_68%,black),inset_0_1px_0_color-mix(in_oklch,var(--foreground)_10%,transparent)] [clip-path:var(--gamecn-clip-md)]",
        className,
      )}
      {...props}
    >
      <span className="gamecn-ornament" aria-hidden="true" />
      <div className="relative aspect-square min-h-52 bg-[radial-gradient(circle_at_65%_35%,color-mix(in_oklch,var(--primary)_18%,transparent),transparent_18%),linear-gradient(90deg,color-mix(in_oklch,var(--border)_55%,transparent)_1px,transparent_1px),linear-gradient(color-mix(in_oklch,var(--border)_55%,transparent)_1px,transparent_1px)] bg-[size:auto,28px_28px,28px_28px] shadow-[inset_0_0_40px_color-mix(in_oklch,var(--background)_72%,black)]">
        <img
          alt=""
          aria-hidden="true"
          className="absolute left-3 top-3 size-9 object-contain drop-shadow-[0_0_14px_color-mix(in_oklch,var(--primary)_50%,transparent)]"
          src={iconSrc}
        />
        {markers.map((marker, index) => (
          <span
            className={cn(
              "absolute size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-background shadow-[0_0_14px_currentColor]",
              markerClasses[marker.tone ?? "objective"],
            )}
            key={`${marker.x}-${marker.y}-${index}`}
            style={{ left: `${marker.x}%`, top: `${marker.y}%` }}
            title={marker.label}
          />
        ))}
      </div>
      <div className="gamecn-footer border-t bg-background/60 px-3 py-2 font-[family-name:var(--font-display)] text-xs font-bold uppercase tracking-[0.16em] text-muted-foreground">
        {zone}
      </div>
    </section>
  )
}
