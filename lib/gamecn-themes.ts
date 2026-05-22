export const gamecnThemes = [
  {
    id: "rpg",
    name: "RPG Fantasy",
    description: "Ornate high-fantasy MMO styling with gold filigree, gemstone ornaments, carved frames, and premium quest controls.",
    emblem: "/gamecn/themes/rpg/emblem.png",
    texture: "/gamecn/themes/rpg/texture.png",
  },
  {
    id: "cyberpunk",
    name: "Cyberpunk",
    description: "Neon glitch interface with black chrome, magenta and cyan cuts, scanlines, dense labels, and high-contrast HUD treatments.",
    emblem: "/gamecn/themes/cyberpunk/emblem.png",
    texture: "/gamecn/themes/cyberpunk/texture.png",
  },
  {
    id: "horror",
    name: "Post-Apocalyptic",
    description: "Rugged survival UI with rusted metal, hazard-strip controls, torn paper, distressed borders, and utility-first hierarchy.",
    emblem: "/gamecn/themes/horror/emblem.png",
    texture: "/gamecn/themes/horror/texture.png",
  },
  {
    id: "sci-fi",
    name: "Sci-Fi",
    description: "Clean command interface with thin blue rails, holographic panels, precise tabs, luminous cyan strokes, and compact telemetry.",
    emblem: "/gamecn/themes/sci-fi/emblem.png",
    texture: "/gamecn/themes/sci-fi/texture.png",
  },
  {
    id: "fantasy-parchment",
    name: "Medieval",
    description: "Worn medieval UI with parchment surfaces, heraldic shields, leather panels, riveted iron trim, and grounded adventure controls.",
    emblem: "/gamecn/themes/fantasy-parchment/emblem.png",
    texture: "/gamecn/themes/fantasy-parchment/texture.png",
  },
] as const

export type GamecnThemeId = (typeof gamecnThemes)[number]["id"]

export const defaultGamecnTheme: GamecnThemeId = "rpg"

export function isGamecnTheme(value: string | null | undefined): value is GamecnThemeId {
  return gamecnThemes.some((theme) => theme.id === value)
}
