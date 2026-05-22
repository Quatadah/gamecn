import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { cn } from "@/lib/utils"

const gameButtonVariants = cva(
  "gamecn-button relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-[5px] border font-[family-name:var(--font-display)] text-sm font-extrabold uppercase leading-5 tracking-[0.11em] shadow-[0_10px_24px_color-mix(in_oklch,var(--background)_68%,black),inset_0_1px_0_color-mix(in_oklch,white_16%,transparent)] transition duration-200 [clip-path:var(--gamecn-clip-md)] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-1/2 before:bg-white/12 after:pointer-events-none after:absolute after:inset-[2px] after:border after:border-foreground/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 hover:-translate-y-0.5 active:translate-y-0 [&_svg]:size-4",
  {
    variants: {
      variant: {
        primary:
          "border-primary/70 bg-primary text-primary-foreground shadow-[0_0_0_3px_color-mix(in_oklch,var(--primary)_18%,transparent),0_0_28px_color-mix(in_oklch,var(--primary)_24%,transparent)] hover:bg-primary/90",
        secondary:
          "border-border bg-secondary text-secondary-foreground hover:border-primary/70 hover:shadow-[0_0_26px_color-mix(in_oklch,var(--primary)_14%,transparent)]",
        danger:
          "border-[var(--gamecn-tone-danger)] bg-[var(--gamecn-tone-danger)] text-white shadow-[0_0_0_3px_color-mix(in_oklch,var(--gamecn-tone-danger)_16%,transparent)] hover:bg-[color-mix(in_oklch,var(--gamecn-tone-danger)_86%,white)]",
        ghost:
          "border-transparent bg-background/30 text-foreground hover:border-border hover:bg-muted",
      },
      size: {
        sm: "min-h-9 px-3.5 py-1.5 text-xs",
        md: "min-h-11 px-5 py-2",
        lg: "min-h-12 px-6 py-2.5 text-base",
        icon: "size-10 px-0",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
)

export interface GameButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof gameButtonVariants> {
  asChild?: boolean
  iconSrc?: string
}

export function GameButton({
  className,
  variant,
  size,
  asChild = false,
  iconSrc = "/gamecn/icons/game-button.png",
  children,
  ...props
}: GameButtonProps) {
  const Comp = asChild ? Slot.Root : "button"

  return (
    <Comp
      className={cn(gameButtonVariants({ variant, size }), className)}
      {...props}
    >
      {iconSrc ? (
        <img
          alt=""
          aria-hidden="true"
          className="size-5 object-contain drop-shadow-[0_0_10px_color-mix(in_oklch,var(--primary)_55%,transparent)]"
          src={iconSrc}
        />
      ) : null}
      {children}
    </Comp>
  )
}
