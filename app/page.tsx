import { ArrowUpRight, BookOpen, Code2 } from "lucide-react"

import { AbilityCard } from "@/registry/new-york/ability-card/ability-card"
import { HealthBar } from "@/registry/new-york/health-bar/health-bar"
import { QuestLog } from "@/registry/new-york/quest-log/quest-log"
import { CodeFrame, CommandFrame } from "@/components/docs/code-frame"

const installCommands = [
  { runner: "npm", command: "npx shadcn@latest add @gamecn/health-bar" },
  { runner: "pnpm", command: "pnpm dlx shadcn@latest add @gamecn/health-bar" },
  { runner: "pnpx", command: "pnpx shadcn@latest add @gamecn/health-bar" },
  { runner: "bun", command: "bunx shadcn@latest add @gamecn/health-bar" },
  { runner: "yarn", command: "yarn dlx shadcn@latest add @gamecn/health-bar" },
]

const registryItems = [
  {
    name: "Foundations",
    href: "/docs/components/game-button",
    description: "Theme, command buttons, badges, and panel primitives.",
  },
  {
    name: "HUD",
    href: "/docs/components/health-bar",
    description: "Meters, pips, cooldowns, ammo, and status effects.",
  },
  {
    name: "Cards",
    href: "/docs/components/ability-card",
    description: "Ability cards, item cards, and quest progress panels.",
  },
  {
    name: "Inventory",
    href: "/docs/components/inventory-grid",
    description: "Inventory grids, equipment slots, and character stats.",
  },
  {
    name: "World",
    href: "/docs/components/dialogue-box",
    description: "Dialogue boxes, minimap frames, and party frames.",
  },
  {
    name: "Blocks",
    href: "/docs/blocks",
    description: "Composed player HUD and inventory screen layouts.",
  },
]

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-7xl flex-col gap-12 px-5 py-6 sm:px-8 lg:px-10">
      <header className="flex flex-wrap items-center justify-between gap-4 border-b pb-5">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-md border bg-card shadow-[0_0_24px_color-mix(in_oklch,var(--primary)_20%,transparent)]">
            <img
              alt=""
              aria-hidden="true"
              className="h-11 w-11 object-contain drop-shadow-[0_0_12px_color-mix(in_oklch,var(--primary)_55%,transparent)]"
              src="/gamecn/icons/gamecn-logo.png"
            />
          </div>
          <div>
            <p className="font-[family-name:var(--font-display)] text-lg font-bold uppercase tracking-[0.18em]">
              GameCN
            </p>
            <p className="text-sm text-muted-foreground">
              shadcn registry for game interfaces
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <a
            className="inline-flex h-10 items-center gap-2 rounded-md border bg-card px-3 text-sm font-semibold text-card-foreground transition hover:border-primary"
            href="/docs"
          >
            Docs
            <BookOpen className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            className="inline-flex h-10 items-center gap-2 rounded-md border bg-card px-3 text-sm font-semibold text-card-foreground transition hover:border-primary"
            href="/registry.json"
          >
            Registry JSON
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </header>

      <section className="grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(420px,1.1fr)] lg:items-end">
        <div className="max-w-2xl space-y-7">
          <div className="inline-flex items-center gap-2 rounded-md border bg-card px-3 py-2 text-sm font-semibold text-muted-foreground">
            <img
              alt=""
              aria-hidden="true"
              className="h-5 w-5 object-contain drop-shadow-[0_0_8px_color-mix(in_oklch,var(--primary)_45%,transparent)]"
              src="/gamecn/icons/gamecn-logo.png"
            />
            Copy-owned components for game UI
          </div>
          <div className="space-y-4">
            <h1 className="font-[family-name:var(--font-display)] text-5xl font-extrabold leading-[0.95] sm:text-6xl lg:text-7xl">
              Install game-ready UI with the shadcn CLI.
            </h1>
            <p className="max-w-xl text-lg leading-8 text-muted-foreground">
              GameCN ships 20 registry items for HUDs, cards, inventory,
              world UI, blocks, and themed primitives. Consumers add a URL or
              namespace and own the code in their app.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {registryItems.map((item) => (
              <a
                className="group rounded-lg border bg-card p-4 transition hover:-translate-y-0.5 hover:border-primary"
                href={item.href}
                key={item.name}
              >
                <div className="flex items-center justify-between gap-3">
                  <h2 className="font-[family-name:var(--font-display)] text-lg font-bold">
                    {item.name}
                  </h2>
                  <ArrowUpRight
                    className="h-4 w-4 text-muted-foreground transition group-hover:text-primary"
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {item.description}
                </p>
              </a>
            ))}
          </div>
        </div>

        <div className="grid gap-4">
          <AbilityCard
            cooldown="18s"
            cost={45}
            description="Mark a target, dash through the frontline, and refund stamina on execute."
            name="Rift Lunge"
            range="9m"
            rarity="legendary"
          />
          <div className="grid gap-4 sm:grid-cols-[0.9fr_1.1fr]">
            <div className="rounded-lg border bg-card p-4">
              <HealthBar label="Health" value={82} />
              <HealthBar
                className="mt-4"
                label="Mana"
                tone="mana"
                value={64}
              />
              <HealthBar
                className="mt-4"
                label="Threat"
                max={120}
                tone="threat"
                value={96}
              />
            </div>
            <QuestLog
              reward="Reward: 780 XP + Ember Cache"
              steps={[
                { title: "Recover the broken signal beacon", complete: true },
                { title: "Clear the bridge sentries", complete: true },
                { title: "Extract before the storm lock" },
              ]}
              title="Signal Lost"
              zone="Ashline Bridge"
            />
          </div>
        </div>
      </section>

      <section className="grid gap-5 border-t pt-8 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <div className="flex h-10 w-10 items-center justify-center rounded-md border bg-card text-primary">
            <Code2 className="h-5 w-5" aria-hidden="true" />
          </div>
          <h2 className="mt-4 font-[family-name:var(--font-display)] text-3xl font-bold">
            Same install flow as other shadcn registries.
          </h2>
          <p className="mt-3 max-w-lg leading-7 text-muted-foreground">
            Each component and block has a Fumadocs page with install commands,
            live previews, variants, props, accessibility notes, customization
            guidance, dependencies, and generated shadcn registry metadata.
          </p>
          <a
            className="mt-5 inline-flex h-10 items-center gap-2 rounded-md border bg-primary px-4 text-sm font-bold text-primary-foreground transition hover:bg-primary/90"
            href="/docs"
          >
            Open documentation
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <CodeFrame
            className="mt-5"
            language="json"
            title="Registry Namespace"
            value={`{
  "registries": {
    "@gamecn": "https://your-domain.com/r/{name}.json"
  }
}`}
          />
        </div>
        <div className="overflow-hidden rounded-lg border bg-card">
          <div className="border-b px-4 py-3 font-[family-name:var(--font-display)] text-sm font-bold uppercase tracking-[0.16em] text-muted-foreground">
            Install
          </div>
          <div className="grid gap-2 p-4">
            {installCommands.map((command) => (
              <CommandFrame
                compact
                key={command.runner}
                value={command.command}
              />
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
