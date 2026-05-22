import type { Metadata } from "next"
import { RootProvider } from "fumadocs-ui/provider/next"

import { GamecnThemeRuntime, GlobalGamecnThemeSelect } from "@/components/docs/theme-controls"
import { TooltipProvider } from "@/components/ui/tooltip"

import "./globals.css"

export const metadata: Metadata = {
  title: "GameCN Registry",
  description: "A shadcn-compatible registry for gaming UI components.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" data-gamecn-theme="rpg" suppressHydrationWarning>
      <body className="flex min-h-screen flex-col">
        <RootProvider>
          <TooltipProvider>
            <GamecnThemeRuntime />
            {children}
            <GlobalGamecnThemeSelect />
          </TooltipProvider>
        </RootProvider>
      </body>
    </html>
  )
}
