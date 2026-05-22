# GameCN

GameCN is a shadcn-compatible registry for copy-owned gaming UI components.

## Development

```bash
npm install
npm run docs:generate
npm run registry:build
npm run dev
```

The registry index is served from `/registry.json`. Built item payloads are served from `/r/[name].json`.
The documentation site is served from `/docs`.

## Core 20

- Foundations: `gamecn-theme`, `game-button`, `game-badge`, `game-panel`
- HUD: `health-bar`, `resource-pips`, `cooldown-radial`, `ammo-counter`, `status-effect-stack`
- Gameplay cards: `ability-card`, `item-card`, `quest-log`
- Character and inventory: `inventory-grid`, `equipment-slot`, `character-stats`
- World and party: `dialogue-box`, `minimap-frame`, `party-frame`
- Blocks: `player-hud`, `inventory-screen`

## Install Components

After the dev server is running:

```bash
npx shadcn@latest add http://localhost:3000/r/health-bar.json
npx shadcn@latest add http://localhost:3000/r/ability-card.json
npx shadcn@latest add http://localhost:3000/r/quest-log.json
npx shadcn@latest add http://localhost:3000/r/player-hud.json
npx shadcn@latest add http://localhost:3000/r/gamecn-theme.json
```

When deployed, replace `http://localhost:3000` with your public registry URL.

## Namespace Usage

Consumers can add GameCN as a namespaced registry in their `components.json`:

```json
{
  "registries": {
    "@gamecn": "https://your-domain.com/r/{name}.json"
  }
}
```

Then they can install items with the same namespace flow as other shadcn registries:

```bash
npx shadcn@latest add @gamecn/health-bar
npx shadcn@latest add @gamecn/ability-card
npx shadcn@latest add @gamecn/quest-log
npx shadcn@latest add @gamecn/player-hud
npx shadcn@latest add @gamecn/gamecn-theme
```

If the registry is accepted into the official shadcn registry index, users can run the `@gamecn/*` commands without manually adding the namespace first.
