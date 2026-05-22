import { spawn } from "node:child_process"
import { mkdir, rm } from "node:fs/promises"
import path from "node:path"
import { fileURLToPath } from "node:url"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const outDir = path.join(root, "screenshots", "docs")
const baseUrl = process.env.GAMECN_BASE_URL ?? "http://localhost:3010"
const pages = [
  "/docs",
  "/docs/theming",
  "/docs/theming/themes",
  "/docs/components/game-button",
  "/docs/components/health-bar",
  "/docs/components/shop-item",
  "/docs/components/game-modal",
  "/docs/blocks/player-hud",
  "/docs/blocks/inventory-screen",
]
const viewports = [
  { name: "mobile", width: 390, height: 844 },
  { name: "desktop", width: 1280, height: 900 },
]
const colorModes = ["light", "dark"]
const gameThemes = ["rpg", "cyberpunk", "horror", "sci-fi", "fantasy-parchment"]

function slugFor(page) {
  return page.replace(/^\/docs\/?/, "").replaceAll("/", "-") || "home"
}

async function main() {
  const { chromium } = await import("playwright").catch(() => {
    throw new Error(
      "Missing playwright. Run `npm install` and `npx playwright install chromium` before capturing screenshots.",
    )
  })

  await rm(outDir, { force: true, recursive: true })
  await mkdir(outDir, { recursive: true })

  const browser = await chromium.launch()
  try {
    for (const viewport of viewports) {
      const page = await browser.newPage({ viewport })

      for (const colorMode of colorModes) {
        for (const gameTheme of gameThemes) {
          for (const route of pages) {
            await page.goto(`${baseUrl}${route}`, { waitUntil: "networkidle" })
            await page.evaluate(({ nextColorMode, nextGameTheme }) => {
              document.documentElement.classList.remove("light", "dark")
              document.documentElement.classList.add(nextColorMode)
              document.documentElement.dataset.gamecnTheme = nextGameTheme
              window.localStorage.setItem("gamecn-theme", nextGameTheme)
            }, { nextColorMode: colorMode, nextGameTheme: gameTheme })
            await page.screenshot({
              fullPage: true,
              path: path.join(outDir, `${slugFor(route)}-${gameTheme}-${colorMode}-${viewport.name}.png`),
            })
          }
        }
      }

      await page.close()
    }
  } finally {
    await browser.close()
  }

  console.log(`Captured ${pages.length * viewports.length * colorModes.length * gameThemes.length} screenshots in ${outDir}`)
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
