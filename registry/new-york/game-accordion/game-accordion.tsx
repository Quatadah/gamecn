"use client"

import * as React from "react"
import { Accordion as AccordionPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"

export interface GameAccordionItem {
  value: string
  title: string
  description?: string
  content: React.ReactNode
  iconSrc?: string
  disabled?: boolean
}

export interface GameAccordionProps {
  items: GameAccordionItem[]
  iconSrc?: string
  className?: string
  id?: string
  style?: React.CSSProperties
  defaultValue?: string
  value?: string
  onValueChange?: (value: string) => void
  collapsible?: boolean
}

export function GameAccordion({
  items,
  iconSrc = "/gamecn/icons/game-accordion.png",
  className,
  collapsible = true,
  defaultValue,
  value,
  onValueChange,
  id,
  style,
}: GameAccordionProps) {
  return (
    <AccordionPrimitive.Root
      className={cn("grid w-full gap-2", className)}
      collapsible={collapsible}
      defaultValue={defaultValue}
      id={id}
      onValueChange={onValueChange}
      style={style}
      type="single"
      value={value}
    >
      {items.map((item) => (
        <AccordionPrimitive.Item
          className="gamecn-frame overflow-hidden rounded-lg border bg-card text-card-foreground shadow-[inset_0_1px_0_color-mix(in_oklch,var(--foreground)_8%,transparent)]"
          disabled={item.disabled}
          key={item.value}
          value={item.value}
        >
          <AccordionPrimitive.Header>
            <AccordionPrimitive.Trigger className="gamecn-header group flex w-full items-center justify-between gap-3 bg-background/45 px-5 py-4 text-left outline-none transition hover:bg-background/70 focus-visible:ring-2 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50">
              <span className="flex min-w-0 items-center gap-3">
                <img alt="" aria-hidden="true" className="size-8 shrink-0 object-contain" src={item.iconSrc ?? iconSrc} />
                <span className="min-w-0">
                  <span className="block truncate font-[family-name:var(--font-display)] text-base font-extrabold">
                    {item.title}
                  </span>
                  {item.description ? (
                    <span className="block truncate text-xs text-muted-foreground">{item.description}</span>
                  ) : null}
                </span>
              </span>
              <span className="gamecn-chip rounded-[4px] border bg-background px-2 py-1 text-lg font-bold leading-none text-muted-foreground transition group-data-[state=open]:rotate-45">+</span>
            </AccordionPrimitive.Trigger>
          </AccordionPrimitive.Header>
          <AccordionPrimitive.Content className="overflow-hidden text-sm leading-6 data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
            <div className="border-t p-5 text-muted-foreground">{item.content}</div>
          </AccordionPrimitive.Content>
        </AccordionPrimitive.Item>
      ))}
    </AccordionPrimitive.Root>
  )
}
