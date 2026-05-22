import * as React from "react"

import { cn } from "@/lib/utils"

export interface DialogueBoxProps extends React.HTMLAttributes<HTMLDivElement> {
  speaker: string
  portrait?: React.ReactNode
  portraitSrc?: string
  choices?: string[]
}

export function DialogueBox({
  speaker,
  portrait,
  portraitSrc = "/gamecn/icons/dialogue-box.png",
  choices = [],
  className,
  children,
  ...props
}: DialogueBoxProps) {
  return (
    <section
      className={cn(
        "gamecn-frame gamecn-paper relative overflow-hidden rounded-lg border bg-card p-4 text-card-foreground shadow-[0_24px_70px_color-mix(in_oklch,var(--background)_68%,black),inset_0_1px_0_color-mix(in_oklch,var(--foreground)_10%,transparent)] [clip-path:var(--gamecn-clip-md)] before:pointer-events-none before:absolute before:inset-0 before:bg-[radial-gradient(circle_at_0_0,color-mix(in_oklch,var(--primary)_14%,transparent),transparent_34%),linear-gradient(135deg,color-mix(in_oklch,var(--foreground)_8%,transparent),transparent_32%)] after:pointer-events-none after:absolute after:inset-[3px] after:border after:border-foreground/8",
        className,
      )}
      {...props}
    >
      <span className="gamecn-ornament" aria-hidden="true" />
      <div className="relative z-10 flex gap-4">
        <div className="gamecn-icon-well grid size-18 shrink-0 place-items-center rounded-[6px] border bg-background text-2xl font-bold shadow-[0_0_28px_color-mix(in_oklch,var(--primary)_16%,transparent),inset_0_1px_0_color-mix(in_oklch,var(--foreground)_10%,transparent)] [clip-path:var(--gamecn-clip-md)]">
          {portrait ?? (
            <img
              alt=""
              aria-hidden="true"
              className="size-15 object-contain drop-shadow-[0_0_14px_color-mix(in_oklch,var(--primary)_45%,transparent)]"
              src={portraitSrc}
            />
          )}
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="font-[family-name:var(--font-display)] text-lg font-bold">
            {speaker}
          </h3>
          <div className="mt-2 text-sm leading-6 text-muted-foreground">{children}</div>
        </div>
      </div>
      {choices.length ? (
        <div className="relative z-10 mt-4 grid gap-2">
          {choices.map((choice) => (
            <button
              className="gamecn-list-item rounded-[5px] border bg-background/70 px-3 py-2 text-left text-sm font-semibold transition hover:-translate-y-0.5 hover:border-primary hover:shadow-[0_0_22px_color-mix(in_oklch,var(--primary)_16%,transparent)]"
              key={choice}
              type="button"
            >
              {choice}
            </button>
          ))}
        </div>
      ) : null}
    </section>
  )
}
