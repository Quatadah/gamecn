"use client"

import * as React from "react"
import { Palette } from "lucide-react"
import { usePathname } from "next/navigation"

import {
  defaultGamecnTheme,
  gamecnThemes,
  isGamecnTheme,
  type GamecnThemeId,
} from "@/lib/gamecn-themes"
import { cn } from "@/lib/utils"

const storageKey = "gamecn-theme"

export function GamecnThemeRuntime() {
  React.useEffect(() => {
    const stored = window.localStorage.getItem(storageKey)
    const theme = isGamecnTheme(stored) ? stored : defaultGamecnTheme
    document.documentElement.dataset.gamecnTheme = theme
  }, [])

  return null
}

export function GlobalGamecnThemeSelect() {
  const pathname = usePathname()
  const [theme, setTheme] = React.useState<GamecnThemeId>(defaultGamecnTheme)

  React.useEffect(() => {
    const stored = window.localStorage.getItem(storageKey)
    const nextTheme = isGamecnTheme(stored) ? stored : defaultGamecnTheme
    setTheme(nextTheme)
    document.documentElement.dataset.gamecnTheme = nextTheme
  }, [])

  function updateTheme(nextTheme: GamecnThemeId) {
    setTheme(nextTheme)
    window.localStorage.setItem(storageKey, nextTheme)
    document.documentElement.dataset.gamecnTheme = nextTheme
  }

  if (!pathname.startsWith("/docs")) {
    return null
  }

  return (
    <div className="fixed right-4 top-4 z-50 hidden min-w-0 items-center gap-2 rounded-[var(--gamecn-radius-sm)] border bg-card/95 p-2 text-card-foreground shadow-[var(--gamecn-shadow-control)] backdrop-blur md:flex">
      <Palette className="size-4 shrink-0 text-primary" aria-hidden="true" />
      <ThemeSelect
        ariaLabel="Global GameCN theme"
        className="w-44"
        value={theme}
        onValueChange={updateTheme}
      />
    </div>
  )
}

export function ThemeSelect({
  ariaLabel,
  className,
  value,
  onValueChange,
}: {
  ariaLabel: string
  className?: string
  value: GamecnThemeId
  onValueChange: (theme: GamecnThemeId) => void
}) {
  return (
    <select
      aria-label={ariaLabel}
      className={cn(
        "h-9 min-w-0 rounded-[var(--gamecn-radius-sm)] border bg-background px-2 font-[family-name:var(--font-display)] text-xs font-bold text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-ring/45",
        className,
      )}
      value={value}
      onChange={(event) => {
        const nextTheme = event.currentTarget.value
        if (isGamecnTheme(nextTheme)) {
          onValueChange(nextTheme)
        }
      }}
    >
      {gamecnThemes.map((theme) => (
        <option key={theme.id} value={theme.id}>
          {theme.name}
        </option>
      ))}
    </select>
  )
}

export function ThemeGallery() {
  return (
    <div className="not-prose grid gap-4">
      <div className="grid gap-4 lg:grid-cols-2">
        {gamecnThemes.map((theme) => (
          <section
            className="gamecn-frame gamecn-frame-lg grid min-w-0 gap-4 p-5"
            data-gamecn-theme={theme.id}
            key={theme.id}
          >
            <div className="relative z-10 flex min-w-0 items-start gap-4">
              <img
                alt=""
                aria-hidden="true"
                className="size-16 shrink-0 object-contain drop-shadow-[var(--gamecn-icon-glow)]"
                src={theme.emblem}
              />
              <div className="min-w-0">
                <h3 className="font-[family-name:var(--font-display)] text-2xl font-extrabold leading-tight">
                  {theme.name}
                </h3>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">
                  {theme.description}
                </p>
              </div>
            </div>
            <div className="relative z-10 grid gap-3 sm:grid-cols-[auto_1fr]">
              <button className="gamecn-button h-11 px-5 text-sm font-extrabold uppercase" type="button">
                Primary
              </button>
              <button className="gamecn-menu-trigger h-11 px-5 text-sm font-bold uppercase" type="button">
                Secondary
              </button>
            </div>
            <div className="relative z-10 grid gap-3 sm:grid-cols-[1fr_auto] sm:items-end">
              <div className="min-w-0">
                <p className="font-[family-name:var(--font-display)] text-sm font-bold uppercase tracking-[0.12em]">
                  HUD Treatment
                </p>
                <div className="mt-2 grid gap-2">
                  <ThemeMeter token="--gamecn-meter-health" />
                  <ThemeMeter token="--gamecn-meter-mana" />
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <span className="gamecn-slot grid size-12 place-items-center border text-xs font-bold">12</span>
                <span className="gamecn-slot grid size-12 place-items-center border text-xs font-bold">XP</span>
                <span className="gamecn-slot grid size-12 place-items-center border text-xl font-bold">+</span>
              </div>
            </div>
            <div className="gamecn-paper relative z-10 rounded-[var(--gamecn-radius-sm)] border p-3">
              <p className="font-[family-name:var(--font-display)] text-sm font-bold">
                Quest Surface
              </p>
              <p className="mt-1 text-xs leading-5 text-muted-foreground">
                Typography, paper material, borders, and list states inherit the selected component style.
              </p>
            </div>
          </section>
        ))}
      </div>
    </div>
  )
}

function ThemeMeter({ token }: { token: string }) {
  return (
    <div className="gamecn-meter-track relative h-4 overflow-hidden rounded-[var(--gamecn-radius-sm)] border bg-muted shadow-[inset_0_2px_7px_color-mix(in_oklch,var(--background)_78%,black)]">
      <div
        className="gamecn-meter-fill h-full w-3/4 shadow-[var(--gamecn-glow-primary)]"
        style={{ backgroundImage: `var(${token})` }}
      />
    </div>
  )
}
