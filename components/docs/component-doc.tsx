"use client"

import * as React from "react"
import {
  ArrowUpRight,
  FileCode2,
  Search,
  Settings2,
} from "lucide-react"

import { AbilityCard } from "@/registry/new-york/ability-card/ability-card"
import { AchievementToast } from "@/registry/new-york/achievement-toast/achievement-toast"
import { AmmoCounter } from "@/registry/new-york/ammo-counter/ammo-counter"
import { CharacterStats } from "@/registry/new-york/character-stats/character-stats"
import { CooldownRadial } from "@/registry/new-york/cooldown-radial/cooldown-radial"
import { CraftingQueue } from "@/registry/new-york/crafting-queue/crafting-queue"
import { DialogueBox } from "@/registry/new-york/dialogue-box/dialogue-box"
import { EquipmentSlot } from "@/registry/new-york/equipment-slot/equipment-slot"
import { GameAccordion } from "@/registry/new-york/game-accordion/game-accordion"
import { GameAlertDialog } from "@/registry/new-york/game-alert-dialog/game-alert-dialog"
import { GameBadge } from "@/registry/new-york/game-badge/game-badge"
import { GameButton } from "@/registry/new-york/game-button/game-button"
import { GameCommandMenu } from "@/registry/new-york/game-command-menu/game-command-menu"
import { GameContextMenu } from "@/registry/new-york/game-context-menu/game-context-menu"
import { GameDrawer } from "@/registry/new-york/game-drawer/game-drawer"
import { GameDropdown } from "@/registry/new-york/game-dropdown/game-dropdown"
import { GameMenuBar } from "@/registry/new-york/game-menu-bar/game-menu-bar"
import { GameModal } from "@/registry/new-york/game-modal/game-modal"
import { GamePanel } from "@/registry/new-york/game-panel/game-panel"
import { GamePopover } from "@/registry/new-york/game-popover/game-popover"
import { GameSidebar } from "@/registry/new-york/game-sidebar/game-sidebar"
import { GameTabs } from "@/registry/new-york/game-tabs/game-tabs"
import { GameTooltip } from "@/registry/new-york/game-tooltip/game-tooltip"
import { HealthBar } from "@/registry/new-york/health-bar/health-bar"
import { InventoryGrid } from "@/registry/new-york/inventory-grid/inventory-grid"
import { InventoryScreen } from "@/registry/new-york/inventory-screen/inventory-screen"
import { ItemCard } from "@/registry/new-york/item-card/item-card"
import { MinimapFrame } from "@/registry/new-york/minimap-frame/minimap-frame"
import { PartyFrame } from "@/registry/new-york/party-frame/party-frame"
import { PlayerHud } from "@/registry/new-york/player-hud/player-hud"
import { QuestLog } from "@/registry/new-york/quest-log/quest-log"
import { ResourcePips } from "@/registry/new-york/resource-pips/resource-pips"
import { Scoreboard } from "@/registry/new-york/scoreboard/scoreboard"
import { ShopItem } from "@/registry/new-york/shop-item/shop-item"
import { SkillTree } from "@/registry/new-york/skill-tree/skill-tree"
import { StatusEffectStack } from "@/registry/new-york/status-effect-stack/status-effect-stack"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CodeFrame, ColorTokenGrid, CommandFrame } from "@/components/docs/code-frame"
import { gamecnThemes } from "@/lib/gamecn-themes"
import { cn } from "@/lib/utils"

type RegistryType = "component" | "block" | "theme"

interface PropRow {
  name: string
  type: string
  default?: string
  description: string
}

interface CatalogItem {
  name: string
  title: string
  description: string
  category: string
  status: "Ready" | "Beta"
  type: RegistryType
  dependencies: string[]
  registryDependencies: string[]
  source: string
  target: string
  preview: React.ReactNode
  usage: string
  variants: string[]
  props: PropRow[]
  accessibility: string
  customization: string
  composition?: string[]
  dataShape?: string
  responsive?: string
}

const commonItems = [
  { name: "Ember Pike", quantity: 1, rarity: "legendary" as const },
  { name: "Ash Key", quantity: 2, rarity: "rare" as const },
  { name: "Signal Dust", quantity: 12 },
  { name: "Rift Flask", quantity: 4, rarity: "epic" as const },
  { name: "Iron Shard", quantity: 18 },
  { name: "Sealed Cache", rarity: "rare" as const, locked: true },
  { name: "Cracked Cell", quantity: 0, disabled: true },
]

const statRows = [
  { label: "Power", value: 78, max: 100, delta: 6, tone: "positive" as const },
  { label: "Guard", value: 54, max: 100 },
  { label: "Speed", value: 31, max: 60, delta: -2, tone: "danger" as const },
  { label: "Focus", value: 44, max: 80, delta: 3, tone: "arcane" as const },
]

const skillNodes = [
  { id: "dash", label: "Rift Dash", x: 50, y: 12, rank: 1, maxRank: 3, state: "active" as const },
  { id: "guard", label: "Crystal Guard", x: 28, y: 38, rank: 2, maxRank: 3, state: "mastered" as const },
  { id: "burn", label: "Ash Brand", x: 72, y: 38, rank: 0, maxRank: 3, state: "available" as const },
  { id: "echo", label: "Echo Step", x: 50, y: 66, rank: 0, maxRank: 1, state: "locked" as const },
]

const skillEdges = [
  { from: "dash", to: "guard" },
  { from: "dash", to: "burn" },
  { from: "guard", to: "echo" },
  { from: "burn", to: "echo" },
]

const craftJobs = [
  { id: "pike", name: "Ember Pike", progress: 72, timeLeft: "1m 18s", status: "crafting" as const },
  { id: "ward", name: "Ward Plate", progress: 100, timeLeft: "Ready", status: "ready" as const },
  { id: "rune", name: "Rift Rune", progress: 0, timeLeft: "Blocked", status: "blocked" as const },
]

const scoreRows = [
  { name: "Ivara", rank: 1, score: 1840, defeats: 12, assists: 7, status: "up" as const },
  { name: "Tarin", rank: 2, score: 1670, defeats: 9, assists: 11, status: "tied" as const },
  { name: "Moro", rank: 3, score: 1515, defeats: 6, assists: 16, status: "down" as const },
]

const sidebarSections = [
  {
    title: "Campaign",
    items: [
      { label: "War Table", meta: "3", active: true },
      { label: "Inventory", meta: "42" },
      { label: "Codex", meta: "new" },
    ],
  },
  {
    title: "Squad",
    items: [
      { label: "Ivara", meta: "lv 18" },
      { label: "Tarin", meta: "lv 17" },
    ],
  },
]

const overlayActions = [
  { label: "Equip", shortcut: "E" },
  { label: "Compare", shortcut: "C" },
  { label: "Mark junk", shortcut: "J" },
  { label: "Dismantle", shortcut: "Del", danger: true },
]

const commandActions = [
  { label: "Open Inventory", description: "Inspect loadout and crafting materials.", shortcut: "I", active: true },
  { label: "Track Quest", description: "Pin Ashline Bridge objective.", shortcut: "Q" },
  { label: "Summon Mount", description: "Call the rift runner.", shortcut: "M" },
]

const gameTabs = [
  { value: "quests", label: "Quests", meta: "3", content: "Track Ashline Bridge, recover the signal prism, and extract before storm lock." },
  { value: "loadout", label: "Loadout", meta: "new", content: "Swap relics, compare gear, and confirm consumables before the next encounter." },
  { value: "party", label: "Party", content: "Review squad health, buffs, and revive charges." },
]

const accordionItems = [
  { value: "briefing", title: "Mission Briefing", description: "Ashline Bridge", content: "A signal prism is broadcasting from the collapsed transit deck." },
  { value: "rewards", title: "Rewards", description: "Epic cache", content: "Complete the optional arena route to unlock one relic cache and 320 gold." },
  { value: "risks", title: "Risks", description: "Storm lock", content: "Extraction closes after the third encounter or when party threat reaches maximum." },
]

const menuGroups = [
  { label: "Game", items: [{ label: "Resume", shortcut: "Esc" }, { label: "Save", shortcut: "S" }, { label: "Exit Raid", danger: true }] },
  { label: "Social", items: [{ label: "Party Chat", shortcut: "P" }, { label: "Invite Player" }, { label: "Mute Squad" }] },
  { label: "Debug", items: [{ label: "Toggle HUD", shortcut: "H" }, { label: "Reload Scene", shortcut: "R" }] },
]

export const catalog: CatalogItem[] = [
  {
    name: "gamecn-theme",
    title: "GameCN Theme",
    description: "Installable runtime style bundle for fantasy, medieval, sci-fi, cyberpunk, and post-apocalyptic game UI.",
    category: "Foundation",
    status: "Ready",
    type: "theme",
    dependencies: [],
    registryDependencies: [],
    source: "registry.json",
    target: "app/globals.css",
    preview: <ColorTokenGrid />,
    usage: "<html data-gamecn-theme=\"rpg\">\n  <body>{children}</body>\n</html>",
    variants: ["rpg fantasy", "medieval", "sci-fi", "cyberpunk", "post-apocalyptic"],
    props: [],
    accessibility: "Keeps shadcn light/dark variables compatible while GameCN surfaces inherit high-contrast runtime tokens.",
    customization: "Set data-gamecn-theme on html, a route, or an individual preview. Override anatomy variables such as --gamecn-frame-*, --gamecn-control-*, --gamecn-meter-*, and --gamecn-slot-* after installation.",
  },
  {
    name: "game-button",
    title: "Game Button",
    description: "A command button for actions, menus, and combat controls.",
    category: "Foundation",
    status: "Ready",
    type: "component",
    dependencies: ["class-variance-authority", "radix-ui"],
    registryDependencies: ["@gamecn/gamecn-theme", "utils"],
    source: "registry/new-york/game-button/game-button.tsx",
    target: "components/ui/game-button.tsx",
    preview: (
      <div className="flex flex-wrap gap-3">
        <GameButton>Start Raid</GameButton>
        <GameButton variant="secondary">Inventory</GameButton>
        <GameButton variant="danger">Abort</GameButton>
        <GameButton variant="ghost">Inspect</GameButton>
      </div>
    ),
    usage: "import { GameButton } from '@/components/ui/game-button'",
    variants: ["primary", "secondary", "danger", "ghost", "sm", "md", "lg", "icon"],
    props: [
      { name: "variant", type: "primary | secondary | danger | ghost", default: "primary", description: "Visual intent." },
      { name: "size", type: "sm | md | lg | icon", default: "md", description: "Button height and padding." },
      { name: "asChild", type: "boolean", default: "false", description: "Render through Radix Slot." },
      { name: "iconSrc", type: "string", default: "\"/gamecn/icons/game-button.png\"", description: "Command icon asset." },
    ],
    accessibility: "Keeps native button semantics unless asChild is used.",
    customization: "Tune variants in the cva map to match your game faction or rarity colors.",
  },
  {
    name: "game-badge",
    title: "Game Badge",
    description: "Compact metadata badges for rarity, role, threat, and buff state.",
    category: "Foundation",
    status: "Ready",
    type: "component",
    dependencies: ["class-variance-authority"],
    registryDependencies: ["@gamecn/gamecn-theme", "utils"],
    source: "registry/new-york/game-badge/game-badge.tsx",
    target: "components/ui/game-badge.tsx",
    preview: (
      <div className="flex flex-wrap gap-2">
        <GameBadge>Neutral</GameBadge>
        <GameBadge tone="success">Buff</GameBadge>
        <GameBadge tone="warning">Rare</GameBadge>
        <GameBadge tone="danger">Threat</GameBadge>
        <GameBadge tone="arcane">Arcane</GameBadge>
      </div>
    ),
    usage: "import { GameBadge } from '@/components/ui/game-badge'",
    variants: ["neutral", "success", "warning", "danger", "arcane"],
    props: [
      { name: "tone", type: "neutral | success | warning | danger | arcane", default: "neutral", description: "Semantic color treatment." },
      { name: "iconSrc", type: "string", default: "\"/gamecn/icons/game-badge.png\"", description: "Badge icon asset." },
    ],
    accessibility: "Text remains visible and does not rely on color alone.",
    customization: "Add rarity-specific tones such as mythic, cursed, or faction names.",
  },
  {
    name: "game-panel",
    title: "Game Panel",
    description: "A framed panel primitive for overlays, HUD clusters, and menu modules.",
    category: "Foundation",
    status: "Ready",
    type: "component",
    dependencies: [],
    registryDependencies: ["@gamecn/gamecn-theme", "utils"],
    source: "registry/new-york/game-panel/game-panel.tsx",
    target: "components/ui/game-panel.tsx",
    preview: (
      <GamePanel title="Mission Board" description="Ashline Bridge">
        <p className="text-sm text-muted-foreground">Three encounters detected. Extract before the storm lock closes.</p>
      </GamePanel>
    ),
    usage: "import { GamePanel } from '@/components/ui/game-panel'",
    variants: ["title", "description", "actions", "children"],
    props: [
      { name: "title", type: "string", description: "Panel heading." },
      { name: "description", type: "string", description: "Secondary context." },
      { name: "actions", type: "ReactNode", description: "Header action slot." },
      { name: "iconSrc", type: "string", default: "\"/gamecn/icons/game-panel.png\"", description: "Panel emblem asset." },
    ],
    accessibility: "Uses a section wrapper with visible hierarchy.",
    customization: "Use it as the shell for game-specific menus instead of generic cards.",
  },
  {
    name: "game-sidebar",
    title: "Game Sidebar",
    description: "A game-styled navigation rail for menus, campaign screens, and inventory shells.",
    category: "Navigation",
    status: "Beta",
    type: "component",
    dependencies: [],
    registryDependencies: ["@gamecn/gamecn-theme", "utils"],
    source: "registry/new-york/game-sidebar/game-sidebar.tsx",
    target: "components/ui/game-sidebar.tsx",
    preview: <GameSidebar sections={sidebarSections} footer="Storm lock closes in 08:24" />,
    usage: "import { GameSidebar } from '@/components/ui/game-sidebar'",
    variants: ["sections", "active item", "meta badges", "compact", "footer"],
    props: [
      { name: "sections", type: "GameSidebarSection[]", description: "Grouped navigation items." },
      { name: "title", type: "string", default: "\"War Table\"", description: "Sidebar title." },
      { name: "compact", type: "boolean", default: "false", description: "Reduced width and spacing." },
      { name: "footer", type: "ReactNode", description: "Footer slot for status or account details." },
    ],
    accessibility: "Uses nav semantics and native buttons/links for menu entries.",
    customization: "Use section labels, item meta, and icons to map campaign, squad, inventory, or settings menus.",
  },
  {
    name: "game-modal",
    title: "Game Modal",
    description: "A framed modal dialog for confirmations, quests, rewards, and system overlays.",
    category: "Overlay",
    status: "Beta",
    type: "component",
    dependencies: ["radix-ui"],
    registryDependencies: ["@gamecn/gamecn-theme", "utils"],
    source: "registry/new-york/game-modal/game-modal.tsx",
    target: "components/ui/game-modal.tsx",
    preview: (
      <GameModal title="Extract Squad" description="Confirm before leaving Ashline Bridge.">
        <p className="text-muted-foreground">You will keep gathered relics, but the optional arena chest will be abandoned.</p>
      </GameModal>
    ),
    usage: "import { GameModal } from '@/components/ui/game-modal'",
    variants: ["trigger", "title", "description", "footer", "controlled open"],
    props: [
      { name: "title", type: "string", description: "Dialog title." },
      { name: "trigger", type: "ReactNode", description: "Element that opens the modal." },
      { name: "footer", type: "ReactNode", description: "Action footer slot." },
      { name: "open", type: "boolean", description: "Radix controlled open state." },
    ],
    accessibility: "Built on Radix Dialog for focus trapping, escape close, and labelled content.",
    customization: "Use it for quest hand-ins, critical confirmations, reward reveals, and pause overlays.",
  },
  {
    name: "game-drawer",
    title: "Game Drawer",
    description: "A slide-in panel for inventory, quest logs, maps, and mobile menu shells.",
    category: "Overlay",
    status: "Beta",
    type: "component",
    dependencies: ["radix-ui"],
    registryDependencies: ["@gamecn/gamecn-theme", "utils"],
    source: "registry/new-york/game-drawer/game-drawer.tsx",
    target: "components/ui/game-drawer.tsx",
    preview: (
      <GameDrawer title="Quest Drawer" description="Pinned objectives">
        <div className="grid gap-2 text-muted-foreground">
          <p>Recover the signal prism.</p>
          <p>Optional: clear the arena cache before extraction.</p>
        </div>
      </GameDrawer>
    ),
    usage: "import { GameDrawer } from '@/components/ui/game-drawer'",
    variants: ["left", "right", "bottom", "footer", "controlled open"],
    props: [
      { name: "title", type: "string", description: "Drawer title." },
      { name: "side", type: "left | right | bottom", default: "right", description: "Drawer edge." },
      { name: "trigger", type: "ReactNode", description: "Element that opens the drawer." },
      { name: "footer", type: "ReactNode", description: "Sticky footer slot." },
    ],
    accessibility: "Built on Radix Dialog for focus trapping, escape close, and labelled drawer content.",
    customization: "Use it for mobile navigation, inventory inspectors, quest logs, or map filters.",
  },
  {
    name: "game-dropdown",
    title: "Game Dropdown",
    description: "A compact action menu for inventory, loadout, and account controls.",
    category: "Overlay",
    status: "Beta",
    type: "component",
    dependencies: ["radix-ui"],
    registryDependencies: ["@gamecn/gamecn-theme", "utils"],
    source: "registry/new-york/game-dropdown/game-dropdown.tsx",
    target: "components/ui/game-dropdown.tsx",
    preview: <GameDropdown items={overlayActions} title="Item Actions" />,
    usage: "import { GameDropdown } from '@/components/ui/game-dropdown'",
    variants: ["start", "center", "end", "shortcut", "disabled", "danger"],
    props: [
      { name: "items", type: "GameDropdownItem[]", description: "Menu actions." },
      { name: "triggerLabel", type: "string", default: "\"Loadout\"", description: "Button label." },
      { name: "align", type: "start | center | end", default: "start", description: "Menu alignment." },
    ],
    accessibility: "Built on Radix DropdownMenu for keyboard navigation and roving focus.",
    customization: "Use danger and shortcut metadata for inventory operations or account menus.",
  },
  {
    name: "game-menu-bar",
    title: "Game Menu Bar",
    description: "A desktop-style game menu bar for pause screens, editors, and debug surfaces.",
    category: "Navigation",
    status: "Beta",
    type: "component",
    dependencies: ["radix-ui"],
    registryDependencies: ["@gamecn/gamecn-theme", "utils"],
    source: "registry/new-york/game-menu-bar/game-menu-bar.tsx",
    target: "components/ui/game-menu-bar.tsx",
    preview: <GameMenuBar groups={menuGroups} />,
    usage: "import { GameMenuBar } from '@/components/ui/game-menu-bar'",
    variants: ["groups", "shortcuts", "disabled", "danger"],
    props: [
      { name: "groups", type: "GameMenuBarGroup[]", description: "Top-level menus and actions." },
      { name: "iconSrc", type: "string", default: "\"/gamecn/icons/game-menu-bar.png\"", description: "Menu trigger icon." },
    ],
    accessibility: "Built on Radix Menubar for arrow-key navigation and menu semantics.",
    customization: "Use for PC pause menus, level editors, dev tools, or strategy-style command bars.",
  },
  {
    name: "game-popover",
    title: "Game Popover",
    description: "A detail popover for tooltips that need stats, copy, and inspectable content.",
    category: "Overlay",
    status: "Beta",
    type: "component",
    dependencies: ["radix-ui"],
    registryDependencies: ["@gamecn/gamecn-theme", "utils"],
    source: "registry/new-york/game-popover/game-popover.tsx",
    target: "components/ui/game-popover.tsx",
    preview: <GamePopover title="Rift Flask" description="Clears one minor debuff." stats={[{ label: "Rarity", value: "Epic" }, { label: "Cooldown", value: "45s" }]} />,
    usage: "import { GamePopover } from '@/components/ui/game-popover'",
    variants: ["stats", "description", "children", "controlled open"],
    props: [
      { name: "title", type: "string", description: "Popover heading." },
      { name: "stats", type: "GamePopoverStat[]", default: "[]", description: "Small metadata tiles." },
      { name: "triggerLabel", type: "string", default: "\"Inspect\"", description: "Trigger label." },
    ],
    accessibility: "Built on Radix Popover and keeps rich details outside hover-only behavior.",
    customization: "Use it for item inspect panels, map markers, skill details, or party status.",
  },
  {
    name: "game-tooltip",
    title: "Game Tooltip",
    description: "A compact hover/focus intel card for abilities, resources, and status effects.",
    category: "Overlay",
    status: "Beta",
    type: "component",
    dependencies: ["radix-ui"],
    registryDependencies: ["@gamecn/gamecn-theme", "utils"],
    source: "registry/new-york/game-tooltip/game-tooltip.tsx",
    target: "components/ui/game-tooltip.tsx",
    preview: <GameTooltip title="Rift Burn" description="Deals arcane damage over 6 seconds and reveals hidden targets." />,
    usage: "import { GameTooltip } from '@/components/ui/game-tooltip'",
    variants: ["top", "right", "bottom", "left", "custom trigger"],
    props: [
      { name: "description", type: "string", description: "Tooltip body copy." },
      { name: "title", type: "string", default: "\"Inspect\"", description: "Tooltip heading." },
      { name: "side", type: "top | right | bottom | left", default: "top", description: "Preferred side." },
    ],
    accessibility: "Built on Radix Tooltip and opens for keyboard focus as well as hover.",
    customization: "Use for ability hints, status explanations, stat labels, and map marker intel.",
  },
  {
    name: "game-command-menu",
    title: "Game Command Menu",
    description: "A command palette surface for quick actions, menus, and debug shortcuts.",
    category: "Navigation",
    status: "Beta",
    type: "component",
    dependencies: [],
    registryDependencies: ["@gamecn/gamecn-theme", "utils"],
    source: "registry/new-york/game-command-menu/game-command-menu.tsx",
    target: "components/ui/game-command-menu.tsx",
    preview: <GameCommandMenu items={commandActions} />,
    usage: "import { GameCommandMenu } from '@/components/ui/game-command-menu'",
    variants: ["active", "disabled", "shortcut", "search value"],
    props: [
      { name: "items", type: "GameCommandItem[]", description: "Visible command rows." },
      { name: "placeholder", type: "string", default: "\"Search commands...\"", description: "Search input placeholder." },
      { name: "value", type: "string", default: "\"\"", description: "Initial search value." },
    ],
    accessibility: "Uses a labelled search input and native action buttons.",
    customization: "Wire filtering, shortcut handlers, and command execution after installation.",
  },
  {
    name: "game-tabs",
    title: "Game Tabs",
    description: "A framed tab system for loadout panels, quest panes, and settings screens.",
    category: "Navigation",
    status: "Beta",
    type: "component",
    dependencies: ["radix-ui"],
    registryDependencies: ["@gamecn/gamecn-theme", "utils"],
    source: "registry/new-york/game-tabs/game-tabs.tsx",
    target: "components/ui/game-tabs.tsx",
    preview: <GameTabs tabs={gameTabs} />,
    usage: "import { GameTabs } from '@/components/ui/game-tabs'",
    variants: ["meta", "overflow", "controlled value", "default value"],
    props: [
      { name: "tabs", type: "GameTabItem[]", description: "Tab labels and panels." },
      { name: "defaultValue", type: "string", description: "Initial active tab." },
      { name: "listLabel", type: "string", default: "\"Game tabs\"", description: "Accessible label for the tab list." },
    ],
    accessibility: "Built on Radix Tabs for keyboard navigation and tab/panel semantics.",
    customization: "Use for loadout slots, settings categories, quest journals, or multiplayer lobbies.",
  },
  {
    name: "game-accordion",
    title: "Game Accordion",
    description: "A collapsible section stack for quest details, settings groups, and codex entries.",
    category: "Navigation",
    status: "Beta",
    type: "component",
    dependencies: ["radix-ui"],
    registryDependencies: ["@gamecn/gamecn-theme", "utils"],
    source: "registry/new-york/game-accordion/game-accordion.tsx",
    target: "components/ui/game-accordion.tsx",
    preview: <GameAccordion items={accordionItems} defaultValue="briefing" />,
    usage: "import { GameAccordion } from '@/components/ui/game-accordion'",
    variants: ["single", "collapsible", "disabled", "custom icons"],
    props: [
      { name: "items", type: "GameAccordionItem[]", description: "Accordion sections." },
      { name: "defaultValue", type: "string", description: "Initially open section." },
      { name: "collapsible", type: "boolean", default: "true", description: "Allow closing the active item." },
    ],
    accessibility: "Built on Radix Accordion for proper heading, trigger, and region behavior.",
    customization: "Use for codex lore, mission objectives, settings groups, or crafting recipes.",
  },
  {
    name: "game-alert-dialog",
    title: "Game Alert Dialog",
    description: "A critical confirmation dialog for destructive, irreversible, or high-cost actions.",
    category: "Overlay",
    status: "Beta",
    type: "component",
    dependencies: ["radix-ui"],
    registryDependencies: ["@gamecn/gamecn-theme", "utils"],
    source: "registry/new-york/game-alert-dialog/game-alert-dialog.tsx",
    target: "components/ui/game-alert-dialog.tsx",
    preview: <GameAlertDialog title="Abandon Raid?" description="You will lose unbanked arena progress and return to the last safe camp." tone="danger" confirmLabel="Abandon" />,
    usage: "import { GameAlertDialog } from '@/components/ui/game-alert-dialog'",
    variants: ["warning", "danger", "custom labels", "controlled open"],
    props: [
      { name: "title", type: "string", description: "Alert title." },
      { name: "description", type: "string", description: "Consequence copy." },
      { name: "tone", type: "warning | danger", default: "warning", description: "Visual severity." },
      { name: "onConfirm", type: "() => void", description: "Confirm action callback." },
    ],
    accessibility: "Uses dialog semantics with alertdialog role and explicit cancel/confirm actions.",
    customization: "Use for deleting saves, abandoning raids, spending premium currency, or irreversible crafting.",
  },
  {
    name: "game-context-menu",
    title: "Game Context Menu",
    description: "A right-click action menu for inventory slots, maps, skill nodes, and party rows.",
    category: "Overlay",
    status: "Beta",
    type: "component",
    dependencies: ["radix-ui"],
    registryDependencies: ["@gamecn/gamecn-theme", "utils"],
    source: "registry/new-york/game-context-menu/game-context-menu.tsx",
    target: "components/ui/game-context-menu.tsx",
    preview: (
      <GameContextMenu items={overlayActions} title="Relic Actions">
        <div className="grid min-h-32 place-items-center rounded-lg border border-dashed bg-card p-4 text-center text-sm text-muted-foreground">
          Right-click relic socket
        </div>
      </GameContextMenu>
    ),
    usage: "import { GameContextMenu } from '@/components/ui/game-context-menu'",
    variants: ["children trigger", "shortcut", "disabled", "danger"],
    props: [
      { name: "items", type: "GameContextMenuItem[]", description: "Context actions." },
      { name: "children", type: "ReactNode", description: "Right-click target." },
      { name: "title", type: "string", default: "\"Context\"", description: "Menu header label." },
    ],
    accessibility: "Built on Radix ContextMenu for keyboard access and context-menu semantics.",
    customization: "Attach to equipment slots, minimap pins, scoreboard rows, or skill tree nodes.",
  },
  {
    name: "health-bar",
    title: "Health Bar",
    description: "Accessible meter for health, mana, stamina, and threat values.",
    category: "HUD",
    status: "Ready",
    type: "component",
    dependencies: [],
    registryDependencies: ["@gamecn/gamecn-theme", "utils"],
    source: "registry/new-york/health-bar/health-bar.tsx",
    target: "components/ui/health-bar.tsx",
    preview: (
      <div className="grid gap-4">
        <HealthBar label="Health" value={82} />
        <HealthBar label="Mana" tone="mana" value={64} />
        <HealthBar label="Threat" max={120} tone="threat" value={96} />
      </div>
    ),
    usage: "import { HealthBar } from '@/components/ui/health-bar'",
    variants: ["health", "mana", "stamina", "threat"],
    props: [
      { name: "value", type: "number", description: "Current meter value." },
      { name: "max", type: "number", default: "100", description: "Maximum meter value." },
      { name: "tone", type: "health | mana | stamina | threat", default: "health", description: "Color treatment." },
      { name: "showValue", type: "boolean", default: "true", description: "Show numeric value." },
      { name: "iconSrc", type: "string", description: "Optional meter icon override." },
    ],
    accessibility: "Renders as role='meter' with aria-valuemin, aria-valuemax, and aria-valuenow.",
    customization: "Adjust tone gradients or segment overlays for your genre.",
  },
  {
    name: "resource-pips",
    title: "Resource Pips",
    description: "Discrete resource indicators for combo points, focus, rage, and shields.",
    category: "HUD",
    status: "Ready",
    type: "component",
    dependencies: [],
    registryDependencies: ["@gamecn/gamecn-theme", "utils"],
    source: "registry/new-york/resource-pips/resource-pips.tsx",
    target: "components/ui/resource-pips.tsx",
    preview: (
      <div className="grid gap-3">
        <ResourcePips label="Combo" value={4} />
        <ResourcePips label="Rage" tone="rage" value={3} max={6} />
      </div>
    ),
    usage: "import { ResourcePips } from '@/components/ui/resource-pips'",
    variants: ["focus", "rage", "shield", "combo"],
    props: [
      { name: "value", type: "number", description: "Filled pip count." },
      { name: "max", type: "number", default: "5", description: "Total pip count." },
      { name: "tone", type: "focus | rage | shield | combo", default: "combo", description: "Resource color." },
      { name: "iconSrc", type: "string", default: "\"/gamecn/icons/resource-pips.png\"", description: "Resource icon asset." },
    ],
    accessibility: "Includes an sr-only text label with current and maximum values.",
    customization: "Change pip shape for gems, cards, rune slots, or weapon charges.",
  },
  {
    name: "cooldown-radial",
    title: "Cooldown Radial",
    description: "A circular cooldown indicator for skills and consumables.",
    category: "HUD",
    status: "Ready",
    type: "component",
    dependencies: [],
    registryDependencies: ["@gamecn/gamecn-theme", "utils"],
    source: "registry/new-york/cooldown-radial/cooldown-radial.tsx",
    target: "components/ui/cooldown-radial.tsx",
    preview: (
      <div className="flex gap-3">
        <CooldownRadial value={92} label="Dash" />
        <CooldownRadial value={48} label="Ult" />
        <CooldownRadial value={12} label="Trap" />
      </div>
    ),
    usage: "import { CooldownRadial } from '@/components/ui/cooldown-radial'",
    variants: ["value", "label", "size", "children"],
    props: [
      { name: "value", type: "number", description: "Cooldown progress from 0 to 100." },
      { name: "size", type: "number", default: "72", description: "Pixel size." },
      { name: "children", type: "ReactNode", description: "Custom center content." },
      { name: "iconSrc", type: "string", default: "\"/gamecn/icons/cooldown-radial.png\"", description: "Default center icon asset." },
    ],
    accessibility: "Text labels remain visible inside the indicator by default.",
    customization: "Swap center content for icons from your ability system.",
  },
  {
    name: "ammo-counter",
    title: "Ammo Counter",
    description: "High-readability ammo and reserve counter with critical styling.",
    category: "HUD",
    status: "Ready",
    type: "component",
    dependencies: [],
    registryDependencies: ["@gamecn/gamecn-theme", "utils"],
    source: "registry/new-york/ammo-counter/ammo-counter.tsx",
    target: "components/ui/ammo-counter.tsx",
    preview: (
      <div className="flex flex-wrap gap-3">
        <AmmoCounter current={18} reserve={72} />
        <AmmoCounter current={3} reserve={21} />
      </div>
    ),
    usage: "import { AmmoCounter } from '@/components/ui/ammo-counter'",
    variants: ["normal", "critical", "reserve"],
    props: [
      { name: "current", type: "number", description: "Current ammo." },
      { name: "reserve", type: "number", description: "Reserve ammo." },
      { name: "criticalAt", type: "number", default: "5", description: "Critical threshold." },
      { name: "iconSrc", type: "string", default: "\"/gamecn/icons/ammo-counter.png\"", description: "Ammo icon asset." },
    ],
    accessibility: "Large tabular numbers improve quick scanning.",
    customization: "Rename label for arrows, charges, magazines, or energy cells.",
  },
  {
    name: "status-effect-stack",
    title: "Status Effect Stack",
    description: "Buff and debuff icons with optional stacks and countdown timers.",
    category: "HUD",
    status: "Ready",
    type: "component",
    dependencies: [],
    registryDependencies: ["@gamecn/gamecn-theme", "utils"],
    source: "registry/new-york/status-effect-stack/status-effect-stack.tsx",
    target: "components/ui/status-effect-stack.tsx",
    preview: (
      <StatusEffectStack
        showLabels
        effects={[
          { name: "Guard", description: "Armor raised", tone: "buff", stacks: 2 },
          { name: "Burn", description: "Damage over time", tone: "debuff", seconds: 8, maxSeconds: 12 },
          { name: "Rift", description: "Unstable magic", tone: "arcane", seconds: 14, maxSeconds: 20 },
        ]}
      />
    ),
    usage: "import { StatusEffectStack } from '@/components/ui/status-effect-stack'",
    variants: ["buff", "debuff", "neutral", "arcane", "stacks", "seconds", "duration bar", "compact", "labels"],
    props: [
      { name: "effects", type: "StatusEffect[]", description: "Visible status effects." },
      { name: "size", type: "sm | md | lg", default: "md", description: "Icon slot size." },
      { name: "showLabels", type: "boolean", default: "false", description: "Show effect names and descriptions next to icons." },
      { name: "effect.maxSeconds", type: "number", description: "Optional duration denominator for the countdown bar." },
      { name: "effect.expired", type: "boolean", description: "Dim and desaturate completed effects." },
      { name: "effect.iconSrc", type: "string", description: "Optional per-effect icon override." },
    ],
    accessibility: "Each effect includes hidden text and a title attribute.",
    customization: "Pass iconSrc per effect to swap in your own buff and debuff art.",
  },
  {
    name: "ability-card",
    title: "Ability Card",
    description: "A compact ability card with rarity, cost, cooldown, and range metadata.",
    category: "Cards",
    status: "Ready",
    type: "component",
    dependencies: ["class-variance-authority"],
    registryDependencies: ["@gamecn/gamecn-theme", "utils"],
    source: "registry/new-york/ability-card/ability-card.tsx",
    target: "components/ui/ability-card.tsx",
    preview: <AbilityCard name="Rift Lunge" rarity="legendary" cost={45} cooldown="18s" range="9m" description="Dash through the frontline and refund stamina on execute." />,
    usage: "import { AbilityCard } from '@/components/ui/ability-card'",
    variants: ["common", "rare", "epic", "legendary"],
    props: [
      { name: "name", type: "string", description: "Ability name." },
      { name: "description", type: "string", description: "Short ability summary." },
      { name: "rarity", type: "common | rare | epic | legendary", default: "common", description: "Border and label style." },
      { name: "iconSrc", type: "string", default: "\"/gamecn/icons/ability-card.png\"", description: "Ability artwork path." },
    ],
    accessibility: "Uses semantic heading and description text.",
    customization: "Swap the default icon or add resource-specific cost styling.",
  },
  {
    name: "item-card",
    title: "Item Card",
    description: "A loot item card with rarity, level, type, and stat lines.",
    category: "Cards",
    status: "Ready",
    type: "component",
    dependencies: ["class-variance-authority"],
    registryDependencies: ["@gamecn/gamecn-theme", "utils"],
    source: "registry/new-york/item-card/item-card.tsx",
    target: "components/ui/item-card.tsx",
    preview: <ItemCard name="Ember Pike" type="Polearm" level={42} rarity="legendary" stats={["+18 Power", "+12 Burn", "Execute refreshes dash"]} />,
    usage: "import { ItemCard } from '@/components/ui/item-card'",
    variants: ["common", "rare", "epic", "legendary"],
    props: [
      { name: "name", type: "string", description: "Item name." },
      { name: "stats", type: "string[]", default: "[]", description: "Item stat lines." },
      { name: "rarity", type: "common | rare | epic | legendary", default: "common", description: "Rarity treatment." },
      { name: "iconSrc", type: "string", default: "\"/gamecn/icons/item-card.png\"", description: "Item artwork path." },
    ],
    accessibility: "Uses readable text stats rather than icon-only bonuses.",
    customization: "Pass iconSrc to replace the included item artwork with your loot art.",
  },
  {
    name: "quest-log",
    title: "Quest Log",
    description: "Quest progress panel with steps, location, completion state, and rewards.",
    category: "Cards",
    status: "Ready",
    type: "component",
    dependencies: [],
    registryDependencies: ["@gamecn/gamecn-theme", "utils"],
    source: "registry/new-york/quest-log/quest-log.tsx",
    target: "components/ui/quest-log.tsx",
    preview: <QuestLog title="Signal Lost" zone="Ashline Bridge" reward="Reward: 780 XP + Ember Cache" steps={[{ title: "Recover the broken signal beacon", complete: true }, { title: "Clear bridge sentries", complete: true }, { title: "Extract before storm lock" }]} />,
    usage: "import { QuestLog } from '@/components/ui/quest-log'",
    variants: ["complete step", "incomplete step", "reward", "zone"],
    props: [
      { name: "title", type: "string", description: "Quest title." },
      { name: "steps", type: "QuestStep[]", description: "Objective list." },
      { name: "reward", type: "string", description: "Optional reward label." },
    ],
    accessibility: "Uses an ordered list for objective sequence.",
    customization: "Add quest difficulty badges or faction icons in the header.",
  },
  {
    name: "inventory-grid",
    title: "Inventory Grid",
    description: "A fixed-slot inventory grid with quantity and rarity states.",
    category: "Inventory",
    status: "Ready",
    type: "component",
    dependencies: [],
    registryDependencies: ["@gamecn/gamecn-theme", "utils"],
    source: "registry/new-york/inventory-grid/inventory-grid.tsx",
    target: "components/ui/inventory-grid.tsx",
    preview: <InventoryGrid items={commonItems} slots={12} columns={4} selectedIndex={0} />,
    usage: "import { InventoryGrid } from '@/components/ui/inventory-grid'",
    variants: ["empty slot", "quantity", "rarity", "selected", "locked", "disabled", "compact", "labels"],
    props: [
      { name: "items", type: "InventoryItem[]", description: "Items in slot order." },
      { name: "slots", type: "number", default: "16", description: "Total rendered slots." },
      { name: "columns", type: "number", default: "4", description: "Grid column count." },
      { name: "iconSrc", type: "string", default: "\"/gamecn/icons/inventory-grid.png\"", description: "Fallback item icon asset." },
      { name: "selectedIndex", type: "number", description: "Highlighted slot index." },
      { name: "slotSize", type: "sm | md | lg", default: "md", description: "Slot density." },
      { name: "showLabels", type: "boolean", default: "true", description: "Show item and empty slot labels." },
      { name: "onSelectItem", type: "(item, index) => void", description: "Selection callback for available occupied slots." },
    ],
    accessibility: "Occupied slots are labeled buttons, locked and empty slots are disabled, and selected state is announced in the label.",
    customization: "Attach drag-and-drop behavior or wire selectedIndex to your inventory state after installation.",
  },
  {
    name: "equipment-slot",
    title: "Equipment Slot",
    description: "An equipment slot display for character loadouts and gear panels.",
    category: "Inventory",
    status: "Ready",
    type: "component",
    dependencies: [],
    registryDependencies: ["@gamecn/gamecn-theme", "utils"],
    source: "registry/new-york/equipment-slot/equipment-slot.tsx",
    target: "components/ui/equipment-slot.tsx",
    preview: (
      <div className="grid gap-3 sm:grid-cols-3">
        <EquipmentSlot label="Weapon" item="Ember Pike" rarity="legendary" />
        <EquipmentSlot label="Armor" item="Ashguard Mail" rarity="epic" />
        <EquipmentSlot label="Relic" />
      </div>
    ),
    usage: "import { EquipmentSlot } from '@/components/ui/equipment-slot'",
    variants: ["empty", "common", "rare", "epic", "legendary"],
    props: [
      { name: "label", type: "string", description: "Slot label." },
      { name: "item", type: "string", description: "Equipped item name." },
      { name: "rarity", type: "common | rare | epic | legendary", default: "common", description: "Slot border style." },
      { name: "iconSrc", type: "string", default: "\"/gamecn/icons/equipment-slot.png\"", description: "Equipment icon asset." },
    ],
    accessibility: "Empty state is written as text rather than only visual styling.",
    customization: "Replace the fallback icon with equipment category icons.",
  },
  {
    name: "character-stats",
    title: "Character Stats",
    description: "A stat list for RPG attributes with optional deltas.",
    category: "Character",
    status: "Ready",
    type: "component",
    dependencies: [],
    registryDependencies: ["@gamecn/gamecn-theme", "utils"],
    source: "registry/new-york/character-stats/character-stats.tsx",
    target: "components/ui/character-stats.tsx",
    preview: <CharacterStats stats={statRows} />,
    usage: "import { CharacterStats } from '@/components/ui/character-stats'",
    variants: ["positive delta", "negative delta", "progress bars", "compact density", "tone", "columns"],
    props: [
      { name: "stats", type: "CharacterStat[]", description: "Rows of label, value, and optional delta." },
      { name: "iconSrc", type: "string", default: "\"/gamecn/icons/character-stats.png\"", description: "Fallback stat icon asset." },
      { name: "columns", type: "number", default: "2", description: "Rendered stat columns." },
      { name: "density", type: "default | compact", default: "default", description: "Card spacing and value size." },
      { name: "showBars", type: "boolean", default: "true", description: "Show progress bars when stat.max is present." },
      { name: "stat.max", type: "number", description: "Maximum value for progress visualization." },
      { name: "stat.tone", type: "neutral | positive | warning | danger | arcane", default: "neutral", description: "Border and bar treatment." },
    ],
    accessibility: "Uses a definition list for stat labels and values; deltas are written as text rather than color-only indicators.",
    customization: "Use tone and iconSrc to group offense, defense, utility, or class tree stats.",
  },
  {
    name: "dialogue-box",
    title: "Dialogue Box",
    description: "A conversation panel with speaker, portrait, body text, and response choices.",
    category: "World",
    status: "Ready",
    type: "component",
    dependencies: [],
    registryDependencies: ["@gamecn/gamecn-theme", "utils"],
    source: "registry/new-york/dialogue-box/dialogue-box.tsx",
    target: "components/ui/dialogue-box.tsx",
    preview: <DialogueBox speaker="Marshal Ivara" choices={["Tell me about the bridge.", "Open the mission board."]}>The beacon went dark before the second bell. If you cross now, keep your signal close.</DialogueBox>,
    usage: "import { DialogueBox } from '@/components/ui/dialogue-box'",
    variants: ["portrait", "choices", "speaker", "children"],
    props: [
      { name: "speaker", type: "string", description: "Character speaking." },
      { name: "choices", type: "string[]", default: "[]", description: "Optional response choices." },
      { name: "portrait", type: "ReactNode", description: "Portrait or avatar slot." },
      { name: "portraitSrc", type: "string", default: "\"/gamecn/icons/dialogue-box.png\"", description: "Default portrait asset." },
    ],
    accessibility: "Choices are native buttons by default.",
    customization: "Wire choices into your dialogue state machine after installation.",
  },
  {
    name: "minimap-frame",
    title: "Minimap Frame",
    description: "A stylized minimap shell with zone label and positioned markers.",
    category: "World",
    status: "Ready",
    type: "component",
    dependencies: [],
    registryDependencies: ["@gamecn/gamecn-theme", "utils"],
    source: "registry/new-york/minimap-frame/minimap-frame.tsx",
    target: "components/ui/minimap-frame.tsx",
    preview: <MinimapFrame zone="Ashline Bridge" markers={[{ x: 48, y: 62, tone: "player", label: "Player" }, { x: 72, y: 28, tone: "objective", label: "Beacon" }, { x: 24, y: 46, tone: "danger", label: "Patrol" }]} />,
    usage: "import { MinimapFrame } from '@/components/ui/minimap-frame'",
    variants: ["player marker", "objective marker", "danger marker", "zone"],
    props: [
      { name: "zone", type: "string", default: "Unknown Zone", description: "Zone label." },
      { name: "markers", type: "MinimapMarker[]", default: "[]", description: "Percentage-positioned markers." },
      { name: "iconSrc", type: "string", default: "\"/gamecn/icons/minimap-frame.png\"", description: "Map compass icon asset." },
    ],
    accessibility: "Marker title text provides basic label context.",
    customization: "Replace the grid background with a real map image or canvas layer.",
  },
  {
    name: "party-frame",
    title: "Party Frame",
    description: "A compact party member list with roles and health state.",
    category: "Party",
    status: "Ready",
    type: "component",
    dependencies: [],
    registryDependencies: ["@gamecn/gamecn-theme", "utils"],
    source: "registry/new-york/party-frame/party-frame.tsx",
    target: "components/ui/party-frame.tsx",
    preview: <PartyFrame members={[{ name: "Ivara", role: "Tank", health: 92 }, { name: "Tarin", role: "Scout", health: 58 }, { name: "Moro", role: "Medic", health: 76 }]} />,
    usage: "import { PartyFrame } from '@/components/ui/party-frame'",
    variants: ["member role", "health", "maxHealth"],
    props: [
      { name: "members", type: "PartyMember[]", description: "Party member rows." },
      { name: "iconSrc", type: "string", default: "\"/gamecn/icons/party-frame.png\"", description: "Fallback party member icon asset." },
    ],
    accessibility: "Health numbers are shown in text alongside the meter.",
    customization: "Add class icons, voice indicators, or aggro markers.",
  },
  {
    name: "skill-tree",
    title: "Skill Tree",
    description: "A branching progression tree with locked, available, active, and mastered nodes.",
    category: "Progression",
    status: "Beta",
    type: "component",
    dependencies: [],
    registryDependencies: ["@gamecn/gamecn-theme", "utils"],
    source: "registry/new-york/skill-tree/skill-tree.tsx",
    target: "components/ui/skill-tree.tsx",
    preview: <SkillTree nodes={skillNodes} edges={skillEdges} selectedId="dash" />,
    usage: "import { SkillTree } from '@/components/ui/skill-tree'",
    variants: ["locked", "available", "active", "mastered", "compact", "selected"],
    props: [
      { name: "nodes", type: "SkillNode[]", description: "Positioned skill nodes in percentage coordinates." },
      { name: "edges", type: "SkillEdge[]", default: "[]", description: "Connections between nodes." },
      { name: "selectedId", type: "string", description: "Currently inspected node." },
      { name: "compact", type: "boolean", default: "false", description: "Reduced spacing and node size." },
      { name: "onSelectNode", type: "(node) => void", description: "Selection callback for unlocked nodes." },
    ],
    accessibility: "Unlocked nodes are keyboard-focusable buttons; locked nodes are disabled.",
    customization: "Use iconSrc per node to show class-specific abilities or faction art.",
  },
  {
    name: "achievement-toast",
    title: "Achievement Toast",
    description: "A game achievement notification with rarity, points, and optional progress.",
    category: "Feedback",
    status: "Beta",
    type: "component",
    dependencies: [],
    registryDependencies: ["@gamecn/gamecn-theme", "utils"],
    source: "registry/new-york/achievement-toast/achievement-toast.tsx",
    target: "components/ui/achievement-toast.tsx",
    preview: <AchievementToast title="Bridgebreaker" description="Clear Ashline Bridge without losing a party member." points={50} progress={100} rarity="mythic" />,
    usage: "import { AchievementToast } from '@/components/ui/achievement-toast'",
    variants: ["bronze", "silver", "gold", "mythic", "compact", "progress"],
    props: [
      { name: "title", type: "string", description: "Achievement title." },
      { name: "description", type: "string", description: "Achievement condition or reward copy." },
      { name: "points", type: "number", description: "Optional score or XP reward." },
      { name: "rarity", type: "bronze | silver | gold | mythic", default: "gold", description: "Border treatment." },
      { name: "progress", type: "number", description: "Optional 0-100 progress bar." },
    ],
    accessibility: "Uses role='status' so unlocks can be announced without stealing focus.",
    customization: "Swap iconSrc for your achievement category art.",
  },
  {
    name: "shop-item",
    title: "Shop Item",
    description: "A merchant item card with price, stock, owned, and sold-out states.",
    category: "Economy",
    status: "Beta",
    type: "component",
    dependencies: [],
    registryDependencies: ["@gamecn/gamecn-theme", "utils"],
    source: "registry/new-york/shop-item/shop-item.tsx",
    target: "components/ui/shop-item.tsx",
    preview: <ShopItem name="Rift Flask" description="Restores mana and clears one minor debuff." price={320} stock={4} rarity="epic" />,
    usage: "import { ShopItem } from '@/components/ui/shop-item'",
    variants: ["common", "rare", "epic", "legendary", "owned", "sold out"],
    props: [
      { name: "name", type: "string", description: "Item name." },
      { name: "price", type: "number | string", description: "Price shown to the player." },
      { name: "stock", type: "number", description: "Remaining vendor quantity." },
      { name: "owned", type: "boolean", default: "false", description: "Disables purchase and shows Owned." },
      { name: "onBuy", type: "() => void", description: "Purchase action." },
    ],
    accessibility: "The buy action is a native button and unavailable states are disabled.",
    customization: "Use currency and iconSrc to match your economy system.",
  },
  {
    name: "crafting-queue",
    title: "Crafting Queue",
    description: "A crafting job list with queued, crafting, ready, blocked, and empty states.",
    category: "Crafting",
    status: "Beta",
    type: "component",
    dependencies: [],
    registryDependencies: ["@gamecn/gamecn-theme", "utils"],
    source: "registry/new-york/crafting-queue/crafting-queue.tsx",
    target: "components/ui/crafting-queue.tsx",
    preview: <CraftingQueue jobs={craftJobs} />,
    usage: "import { CraftingQueue } from '@/components/ui/crafting-queue'",
    variants: ["queued", "crafting", "ready", "blocked", "empty", "compact"],
    props: [
      { name: "jobs", type: "CraftingJob[]", description: "Crafting jobs in display order." },
      { name: "emptyText", type: "string", default: "No crafting jobs queued", description: "Empty state copy." },
      { name: "compact", type: "boolean", default: "false", description: "Reduced padding." },
    ],
    accessibility: "Job names, status text, and remaining time are text-visible.",
    customization: "Attach controls such as cancel, boost, or collect after installation.",
  },
  {
    name: "scoreboard",
    title: "Scoreboard",
    description: "A match scoreboard with ranks, scores, assists, defeats, and movement states.",
    category: "Competitive",
    status: "Beta",
    type: "component",
    dependencies: [],
    registryDependencies: ["@gamecn/gamecn-theme", "utils"],
    source: "registry/new-york/scoreboard/scoreboard.tsx",
    target: "components/ui/scoreboard.tsx",
    preview: <Scoreboard rows={scoreRows} title="Ashline Arena" />,
    usage: "import { Scoreboard } from '@/components/ui/scoreboard'",
    variants: ["rank", "up", "down", "tied", "compact"],
    props: [
      { name: "rows", type: "ScoreboardRow[]", description: "Rows of player or team scores." },
      { name: "title", type: "string", default: "Scoreboard", description: "Panel title." },
      { name: "compact", type: "boolean", default: "false", description: "Hide secondary row stats." },
    ],
    accessibility: "Ranks, names, and scores are all rendered as readable text.",
    customization: "Use rows for teams, players, guilds, or match rounds.",
  },
  {
    name: "player-hud",
    title: "Player HUD",
    description: "A composed combat HUD with meters, cooldowns, ammo, combo pips, and effects.",
    category: "Blocks",
    status: "Beta",
    type: "block",
    dependencies: [],
    registryDependencies: ["@gamecn/gamecn-theme", "utils"],
    source: "registry/new-york/player-hud/player-hud.tsx",
    target: "components/blocks/player-hud.tsx",
    preview: <PlayerHud compact health={82} effects={[{ name: "Guard", tone: "buff", stacks: 2 }, { name: "Burn", tone: "debuff", seconds: 8 }]} />,
    usage: "import { PlayerHud } from '@/components/blocks/player-hud'",
    variants: ["health", "mana", "combo", "cooldowns", "ammo", "effects"],
    props: [
      { name: "health", type: "number", description: "Current health." },
      { name: "cooldowns", type: "number[]", description: "Cooldown progress values." },
      { name: "effects", type: "StatusEffect[]", description: "Visible status effects." },
    ],
    accessibility: "Composed from accessible child components with visible values.",
    customization: "Use this as the player HUD starting point, then connect it to live game state.",
    composition: ["health-bar", "resource-pips", "cooldown-radial", "ammo-counter", "status-effect-stack"],
    dataShape: "{ health: number; mana?: number; ammo?: number; combo?: number; cooldowns?: number[]; effects?: StatusEffect[] }",
    responsive: "Stacks into a single column on narrow screens and switches to a compact HUD row on medium screens.",
  },
  {
    name: "inventory-screen",
    title: "Inventory Screen",
    description: "A composed RPG inventory layout with equipment, item grid, stats, and item detail.",
    category: "Blocks",
    status: "Beta",
    type: "block",
    dependencies: ["class-variance-authority"],
    registryDependencies: ["@gamecn/gamecn-theme", "utils"],
    source: "registry/new-york/inventory-screen/inventory-screen.tsx",
    target: "components/blocks/inventory-screen.tsx",
    preview: <InventoryScreen compact characterName="Ivara" stats={statRows} items={commonItems} />,
    usage: "import { InventoryScreen } from '@/components/blocks/inventory-screen'",
    variants: ["equipment", "inventory grid", "stats", "selected item"],
    props: [
      { name: "characterName", type: "string", description: "Displayed character name." },
      { name: "stats", type: "CharacterStat[]", description: "Character stats." },
      { name: "items", type: "InventoryItem[]", description: "Inventory contents." },
    ],
    accessibility: "Composed from readable text-based item, stat, and equipment sections.",
    customization: "Connect grid selection and item detail state after installation.",
    composition: ["equipment-slot", "inventory-grid", "character-stats", "item-card"],
    dataShape: "{ characterName: string; stats: CharacterStat[]; items: InventoryItem[] }",
    responsive: "Three-column desktop layout collapses into a single-column inventory flow on smaller screens.",
  },
]

const itemMap = new Map(catalog.map((item) => [item.name, item]))

function registryIconPath(name: string) {
  return `/gamecn/icons/${name}.png`
}

export function ComponentDoc({ name }: { name: string }) {
  const item = itemMap.get(name)

  if (!item) {
    return <MissingItem name={name} />
  }

  return <RegistryDoc item={item} />
}

export function BlockDoc({ name }: { name: string }) {
  const item = itemMap.get(name)

  if (!item) {
    return <MissingItem name={name} />
  }

  return <RegistryDoc item={item} block />
}

function RegistryDoc({ item, block = false }: { item: CatalogItem; block?: boolean }) {
  const [scale, setScale] = React.useState([100])
  const [framed, setFramed] = React.useState(true)

  return (
    <div className="not-prose grid gap-6">
      <header className="gamecn-frame gamecn-frame-lg grid gap-4 p-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex min-w-0 items-center gap-4">
            <img
              alt=""
              aria-hidden="true"
              className="size-16 shrink-0 object-contain drop-shadow-[0_0_18px_color-mix(in_oklch,var(--primary)_45%,transparent)]"
              src={registryIconPath(item.name)}
            />
            <div className="min-w-0">
              <h1 className="font-[family-name:var(--font-display)] text-3xl font-extrabold leading-tight">
                {item.title}
              </h1>
              <p className="mt-1 text-sm text-muted-foreground">{item.name}</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="outline">{item.category}</Badge>
            <Badge>{item.status}</Badge>
            <Badge variant="secondary">{item.type}</Badge>
          </div>
        </div>
        <p className="max-w-2xl text-sm leading-6 text-muted-foreground">
          {item.description}
        </p>
        <InstallCommand name={item.name} />
      </header>

      <Tabs defaultValue="preview">
        <TabsList className="max-w-full">
          <TabsTrigger value="preview">Preview</TabsTrigger>
          <TabsTrigger value="styles">Styles</TabsTrigger>
          <TabsTrigger value="usage">Usage</TabsTrigger>
          <TabsTrigger value="api">API</TabsTrigger>
          <TabsTrigger value="notes">Notes</TabsTrigger>
        </TabsList>
        <TabsContent value="preview" className="mt-4">
          <Card>
            <CardHeader className="gap-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <CardTitle>Live Preview</CardTitle>
                  <CardDescription>
                    Rendered with the component style selected in the top-right selector.
                  </CardDescription>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-xs text-muted-foreground">Frame</span>
                  <Switch checked={framed} onCheckedChange={setFramed} />
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs text-muted-foreground">Scale</span>
                <Slider
                  aria-label="Preview scale"
                  className="max-w-48"
                  min={80}
                  max={100}
                  step={5}
                  value={scale}
                  onValueChange={setScale}
                />
                <span className="w-10 text-xs tabular-nums text-muted-foreground">
                  {scale[0]}%
                </span>
              </div>
            </CardHeader>
            <CardContent>
              <div
                className={cn(
                  "min-w-0 overflow-hidden rounded-[var(--gamecn-radius)] p-5",
                  framed &&
                    "gamecn-frame gamecn-frame-lg bg-[var(--gamecn-panel-bg)] shadow-[var(--gamecn-shadow-panel)]",
                )}
              >
                <div
                  className="min-w-0"
                  style={{
                    transform: `scale(${scale[0] / 100})`,
                    transformOrigin: "top left",
                  }}
                >
                  {item.preview}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="styles" className="mt-4">
          <ThemeStyleGrid item={item} block={block} />
        </TabsContent>
        <TabsContent value="usage" className="mt-4">
          <div className="grid gap-4">
            <CodeBlock value={item.usage} />
            <div className="grid gap-3 sm:grid-cols-2">
              <InfoCard title="Source" value={item.source} />
              <InfoCard title="Target" value={item.target} />
            </div>
          </div>
        </TabsContent>
        <TabsContent value="api" className="mt-4">
          <div className="grid gap-4">
            <VariantGrid variants={item.variants} />
            <PropsTable rows={item.props} />
          </div>
        </TabsContent>
        <TabsContent value="notes" className="mt-4">
          <Accordion type="single" collapsible defaultValue="accessibility">
            <AccordionItem value="accessibility">
              <AccordionTrigger>Accessibility</AccordionTrigger>
              <AccordionContent>{item.accessibility}</AccordionContent>
            </AccordionItem>
            <AccordionItem value="customization">
              <AccordionTrigger>Customization</AccordionTrigger>
              <AccordionContent>{item.customization}</AccordionContent>
            </AccordionItem>
            <AccordionItem value="dependencies">
              <AccordionTrigger>Dependencies</AccordionTrigger>
              <AccordionContent>
                <DependencyList item={item} />
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </TabsContent>
      </Tabs>

      <ExampleGallery item={item} />

      {block ? <BlockDetails item={item} /> : null}
    </div>
  )
}

function ThemeStyleGrid({ item, block = false }: { item: CatalogItem; block?: boolean }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Component Styles</CardTitle>
        <CardDescription>
          The docs surface stays neutral; only the component anatomy changes per style.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div
          className={cn(
            "grid min-w-0 gap-4",
            block ? "grid-cols-1" : "xl:grid-cols-2",
          )}
        >
          {gamecnThemes.map((theme) => (
            <section
              className="min-w-0 rounded-lg border bg-card p-4 shadow-sm"
              key={theme.id}
            >
              <header className="mb-4 flex min-w-0 items-center gap-3">
                <img
                  alt=""
                  aria-hidden="true"
                  className="size-10 shrink-0 object-contain"
                  src={theme.emblem}
                />
                <div className="min-w-0">
                  <h3 className="font-[family-name:var(--font-display)] text-lg font-extrabold leading-tight text-foreground">
                    {theme.name}
                  </h3>
                  <p className="truncate text-xs text-muted-foreground">
                    {theme.id}
                  </p>
                </div>
              </header>
              <div
                data-gamecn-theme={theme.id}
                className={cn(
                  "min-w-0 overflow-hidden rounded-md border bg-background p-4",
                  block && "p-2 sm:p-4",
                )}
              >
                <div className="min-w-0 [&>*]:max-w-full">{item.preview}</div>
              </div>
            </section>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

export function ComponentIndex({ kind }: { kind?: RegistryType }) {
  const [query, setQuery] = React.useState("")
  const [category, setCategory] = React.useState("all")
  const [readyOnly, setReadyOnly] = React.useState(false)
  const categories = Array.from(new Set(catalog.map((item) => item.category))).sort()
  const items = catalog.filter((item) => {
    const matchesKind = kind ? item.type === kind : true
    const matchesQuery = `${item.name} ${item.title} ${item.description}`.toLowerCase().includes(query.toLowerCase())
    const matchesCategory = category === "all" || item.category === category
    const matchesStatus = !readyOnly || item.status === "Ready"

    return matchesKind && matchesQuery && matchesCategory && matchesStatus
  })

  return (
    <div className="not-prose grid gap-5">
      <div className="grid gap-3 rounded-lg border bg-card p-4 lg:grid-cols-[1fr_220px_auto]">
        <label className="relative">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
          <Input
            className="pl-9"
            placeholder="Search GameCN components..."
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>
        <Select value={category} onValueChange={setCategory}>
          <SelectTrigger>
            <SelectValue placeholder="Category" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All categories</SelectItem>
            {categories.map((current) => (
              <SelectItem key={current} value={current}>
                {current}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <label className="flex items-center gap-2 text-sm text-muted-foreground">
          <Switch checked={readyOnly} onCheckedChange={setReadyOnly} />
          Ready only
        </label>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {items.map((item) => (
          <a
            className="group relative overflow-hidden rounded-lg border bg-card p-4 text-card-foreground shadow-[0_16px_40px_color-mix(in_oklch,var(--background)_72%,black),inset_0_1px_0_color-mix(in_oklch,var(--foreground)_9%,transparent)] transition [clip-path:polygon(10px_0,100%_0,100%_calc(100%-10px),calc(100%-10px)_100%,0_100%,0_10px)] before:pointer-events-none before:absolute before:inset-0 before:bg-[linear-gradient(135deg,color-mix(in_oklch,var(--foreground)_7%,transparent),transparent_34%)] hover:-translate-y-1 hover:border-primary hover:shadow-[0_22px_54px_color-mix(in_oklch,var(--primary)_16%,black)]"
            href={`/docs/${item.type === "block" ? "blocks" : item.type === "theme" ? "theming" : "components"}/${item.name}`}
            key={item.name}
          >
            <div className="relative z-10 flex items-start justify-between gap-3">
              <div className="flex min-w-0 items-start gap-3">
                <img
                  alt=""
                  aria-hidden="true"
                  className="size-11 shrink-0 object-contain drop-shadow-[0_0_14px_color-mix(in_oklch,var(--primary)_38%,transparent)]"
                  src={registryIconPath(item.name)}
                />
                <div className="min-w-0">
                <h3 className="font-[family-name:var(--font-display)] text-lg font-bold">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs text-muted-foreground">{item.name}</p>
                </div>
              </div>
              <ArrowUpRight className="size-4 text-muted-foreground transition group-hover:text-primary" aria-hidden="true" />
            </div>
            <p className="relative z-10 mt-3 text-sm leading-6 text-muted-foreground">
              {item.description}
            </p>
          </a>
        ))}
      </div>
    </div>
  )
}

const commandRunners = [
  {
    id: "npm",
    label: "npm",
    command: (target: string) => `npx shadcn@latest add ${target}`,
  },
  {
    id: "pnpm",
    label: "pnpm",
    command: (target: string) => `pnpm dlx shadcn@latest add ${target}`,
  },
  {
    id: "pnpx",
    label: "pnpx",
    command: (target: string) => `pnpx shadcn@latest add ${target}`,
  },
  {
    id: "bun",
    label: "bun",
    command: (target: string) => `bunx shadcn@latest add ${target}`,
  },
  {
    id: "yarn",
    label: "yarn",
    command: (target: string) => `yarn dlx shadcn@latest add ${target}`,
  },
] as const

export function InstallCommand({
  name,
  target,
}: {
  name?: string
  target?: string
}) {
  const [runner, setRunner] = React.useState<(typeof commandRunners)[number]["id"]>("npm")
  const commandTarget = target ?? `@gamecn/${name}`
  const selectedRunner =
    commandRunners.find((current) => current.id === runner) ?? commandRunners[0]
  const command = selectedRunner.command(commandTarget)

  return (
    <div className="grid gap-2">
      <div className="flex flex-wrap gap-1.5">
        {commandRunners.map((current) => (
          <button
            className={cn(
              "h-8 rounded-[4px] border bg-transparent px-2.5 text-xs font-semibold text-muted-foreground transition hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40",
              current.id === runner &&
                "border-primary/45 bg-primary/10 text-foreground",
            )}
            key={current.id}
            onClick={() => setRunner(current.id)}
            type="button"
          >
            {current.label}
          </button>
        ))}
      </div>
      <CommandFrame compact title="Install" value={command} />
    </div>
  )
}

function ExampleGallery({ item }: { item: CatalogItem }) {
  const componentName = item.title.replaceAll(" ", "")
  const installTarget = `@gamecn/${item.name}`
  const usageLanguage = item.type === "theme" ? "css" : "tsx"
  const examples = [
    {
      title: "Basic",
      description: `Install ${item.title} and render it with the default GameCN treatment.`,
      snippets: [
        { language: "bash", value: `npx shadcn@latest add ${installTarget}` },
        { language: usageLanguage, value: item.usage },
      ],
    },
    {
      title: "Advanced",
      description: `Use ${item.title} with richer game-state data such as variants, empty states, compact density, or critical states.`,
      snippets: [
        {
          language: "tsx",
          value:
            item.type === "block"
              ? `<${componentName}\n  compact\n/>`
              : `<${componentName}\n  className="max-w-md"\n/>`,
        },
      ],
    },
    {
      title: "Customization",
      description: `Swap artwork, tune tokens, and wire the installed copy to your live game state.`,
      snippets: [
        {
          language: usageLanguage,
          value:
            item.type === "theme"
              ? "@theme inline {\n  --font-display: \"Saira\", ui-sans-serif, system-ui, sans-serif;\n}"
              : item.type === "block"
                ? `<${componentName}\n  className="max-w-5xl"\n/>`
                : `<${componentName}\n  iconSrc="/game-assets/${item.name}.png"\n/>`,
        },
      ],
    },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle>Examples</CardTitle>
        <CardDescription>Basic setup, game-state usage, and customization paths.</CardDescription>
      </CardHeader>
      <CardContent className="grid min-w-0 gap-3 xl:grid-cols-3">
        {examples.map((example) => (
          <div className="min-w-0 rounded-lg border bg-background p-4" key={example.title}>
            <h3 className="font-[family-name:var(--font-display)] text-base font-bold">
              {example.title}
            </h3>
            <p className="mt-2 text-sm leading-6 text-muted-foreground xl:min-h-24 2xl:min-h-12">
              {example.description}
            </p>
            <div className="mt-3 grid gap-2">
              {example.snippets.map((snippet) =>
                snippet.language === "bash" ? (
                  <CommandFrame compact key={`${example.title}-${snippet.language}-${snippet.value}`} value={snippet.value} />
                ) : (
                  <CodeFrame
                    compact
                    key={`${example.title}-${snippet.language}-${snippet.value}`}
                    language={snippet.language}
                    value={snippet.value}
                  />
                ),
              )}
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}

function VariantGrid({ variants }: { variants: string[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Variants</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-wrap gap-2">
        {variants.map((variant) => (
          <Badge variant="outline" key={variant}>
            {variant}
          </Badge>
        ))}
      </CardContent>
    </Card>
  )
}

function PropsTable({ rows }: { rows: PropRow[] }) {
  if (!rows.length) {
    return <InfoCard title="API" value="This registry item installs design tokens rather than component props." />
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Props</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Default</TableHead>
              <TableHead>Description</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((row) => (
              <TableRow key={row.name}>
                <TableCell className="font-mono text-xs">{row.name}</TableCell>
                <TableCell className="font-mono text-xs">{row.type}</TableCell>
                <TableCell className="font-mono text-xs">{row.default ?? "-"}</TableCell>
                <TableCell>{row.description}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}

function DependencyList({ item }: { item: CatalogItem }) {
  return (
    <div className="grid gap-3">
      <InfoCard title="NPM dependencies" value={item.dependencies.length ? item.dependencies.join(", ") : "None"} />
      <InfoCard title="Registry dependencies" value={item.registryDependencies.length ? item.registryDependencies.join(", ") : "None"} />
    </div>
  )
}

function BlockDetails({ item }: { item: CatalogItem }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Block Composition</CardTitle>
        <CardDescription>Blocks install the composed screen and the UI pieces they need.</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">
        <div className="flex flex-wrap gap-2">
          {item.composition?.map((part) => (
            <Badge variant="secondary" key={part}>
              <img
                alt=""
                aria-hidden="true"
                className="size-4 object-contain"
                src={registryIconPath(part)}
              />
              {part}
            </Badge>
          ))}
        </div>
        <Separator />
        <div className="grid gap-3 md:grid-cols-2">
          <InfoCard title="Data shape" value={item.dataShape ?? "See props table."} />
          <InfoCard title="Responsive behavior" value={item.responsive ?? "Responsive behavior follows the installed component CSS."} />
        </div>
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline">
              <Settings2 className="size-4" aria-hidden="true" />
              Inspect composition
            </Button>
          </SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>{item.title}</SheetTitle>
              <SheetDescription>{item.description}</SheetDescription>
            </SheetHeader>
            <ScrollArea className="mt-5 h-[70vh]">
              <CodeFrame
                language="json"
                title="Composition"
                value={JSON.stringify({ target: item.target, composition: item.composition, dataShape: item.dataShape }, null, 2)}
              />
            </ScrollArea>
          </SheetContent>
        </Sheet>
      </CardContent>
    </Card>
  )
}

function SourceLink({ item }: { item: CatalogItem }) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">
          <FileCode2 className="size-4" aria-hidden="true" />
          Source details
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{item.title}</DialogTitle>
          <DialogDescription>Registry source and install target.</DialogDescription>
        </DialogHeader>
        <div className="grid gap-3">
          <InfoCard title="Source" value={item.source} />
          <InfoCard title="Target" value={item.target} />
        </div>
      </DialogContent>
    </Dialog>
  )
}

function InfoCard({ title, value }: { title: string; value: string }) {
  return (
    <div className="rounded-lg border bg-card p-4">
      <p className="text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground">
        {title}
      </p>
      <p className="mt-2 break-words text-sm leading-6 text-card-foreground">{value}</p>
    </div>
  )
}

function CodeBlock({ value }: { value: string }) {
  return (
    <CodeFrame
      language={value.includes("@theme") || value.includes("--") ? "css" : "tsx"}
      title="Usage"
      value={value}
    />
  )
}

function MissingItem({ name }: { name: string }) {
  return (
    <div className="not-prose rounded-lg border bg-card p-4">
      Missing catalog item: <code>{name}</code>
    </div>
  )
}

export function SourceDetails({ name }: { name: string }) {
  const item = itemMap.get(name)

  if (!item) return null

  return <SourceLink item={item} />
}
