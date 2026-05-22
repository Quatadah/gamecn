"use client"

import * as React from "react"
import hljs from "highlight.js/lib/core"
import bash from "highlight.js/lib/languages/bash"
import css from "highlight.js/lib/languages/css"
import json from "highlight.js/lib/languages/json"
import typescript from "highlight.js/lib/languages/typescript"
import xml from "highlight.js/lib/languages/xml"
import type { LanguageFn } from "highlight.js"
import { Check, Clipboard, Palette, TerminalSquare } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { cn } from "@/lib/utils"

function safeRegisterLanguage(name: string, language: LanguageFn) {
  if (!hljs.getLanguage(name)) {
    hljs.registerLanguage(name, language)
  }
}

safeRegisterLanguage("bash", bash)
safeRegisterLanguage("shell", bash)
safeRegisterLanguage("sh", bash)
safeRegisterLanguage("css", css)
safeRegisterLanguage("json", json)
safeRegisterLanguage("ts", typescript)
safeRegisterLanguage("tsx", typescript)
safeRegisterLanguage("typescript", typescript)
safeRegisterLanguage("xml", xml)
safeRegisterLanguage("jsx", xml)

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;")
}

function normalizeLanguage(language?: string) {
  if (!language) return "tsx"
  if (language === "terminal") return "bash"
  return language
}

function highlightShell(value: string) {
  return value
    .split("\n")
    .map((line) => {
      let firstToken = true

      return line
        .split(/(\s+)/)
        .map((part) => {
          if (!part) return ""
          if (/^\s+$/.test(part)) return escapeHtml(part)
          if (part.startsWith("#")) return `<span class="hljs-comment">${escapeHtml(part)}</span>`

          const escaped = escapeHtml(part)
          const className = firstToken
            ? "hljs-built_in"
            : ["add", "dlx", "run", "install", "dev", "build"].includes(part)
              ? "hljs-keyword"
              : part.startsWith("@gamecn/") || part.startsWith("/") || part.startsWith("\"/")
                ? "hljs-string"
                : part.startsWith("--")
                  ? "hljs-attr"
                  : part.includes("@")
                    ? "hljs-title"
                    : "hljs-variable"

          firstToken = false

          return `<span class="${className}">${escaped}</span>`
        })
        .join("")
    })
    .join("\n")
}

function useHighlightedCode(value: string, language?: string) {
  return React.useMemo(() => {
    const normalized = normalizeLanguage(language)

    if (normalized === "bash" || normalized === "shell" || normalized === "sh") {
      return highlightShell(value)
    }

    if (normalized && hljs.getLanguage(normalized)) {
      return hljs.highlight(value, { language: normalized }).value
    }

    return escapeHtml(value)
  }, [language, value])
}

function CopyButton({
  label = "Copy to clipboard",
  value,
}: {
  label?: string
  value: string
}) {
  const [copied, setCopied] = React.useState(false)

  async function copyValue() {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1400)
    } catch {
      setCopied(false)
    }
  }

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          aria-label={label}
          className="shrink-0"
          onClick={copyValue}
          size="icon-sm"
          type="button"
          variant="outline"
        >
          {copied ? (
            <Check className="size-4" aria-hidden="true" />
          ) : (
            <Clipboard className="size-4" aria-hidden="true" />
          )}
        </Button>
      </TooltipTrigger>
      <TooltipContent>{copied ? "Copied" : label}</TooltipContent>
    </Tooltip>
  )
}

export function GameFrameAdapter({
  children,
  className,
  compact = false,
}: {
  children: React.ReactNode
  className?: string
  compact?: boolean
}) {
  return (
    <div
      className={cn(
        "gamecn-frame relative min-w-0 text-card-foreground",
        compact ? "rounded-[6px] p-2" : "rounded-lg p-3",
        className,
      )}
    >
      <div className="relative z-10 min-w-0">{children}</div>
    </div>
  )
}

export function CodeFrame({
  className,
  compact = false,
  language = "tsx",
  title = "Code",
  value,
}: {
  className?: string
  compact?: boolean
  language?: string
  title?: string
  value: string
}) {
  const highlighted = useHighlightedCode(value, language)
  const normalizedLanguage = normalizeLanguage(language)

  return (
    <div
      className={cn(
        "relative min-w-0 text-card-foreground",
        compact ? "rounded-md" : "rounded-lg border bg-card/35 p-3 shadow-sm",
        className,
      )}
    >
      {!compact ? (
        <div className="mb-3 flex min-w-0 items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2 text-sm font-semibold">
            <TerminalSquare className="size-4 shrink-0 text-primary" aria-hidden="true" />
            <span className="truncate">{title}</span>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <span className="rounded-[4px] border bg-background px-2 py-1 font-mono text-[0.68rem] font-semibold uppercase text-muted-foreground">
              {normalizedLanguage}
            </span>
            <CopyButton value={value} />
          </div>
        </div>
      ) : null}
      <div
        className={cn(
          "flex min-w-0 items-start gap-2 rounded-md border bg-background/80 p-2",
          compact && "bg-transparent",
        )}
      >
        <pre
          className={cn(
            "gamecn-code min-w-0 flex-1 whitespace-pre-wrap break-words bg-transparent p-2 text-left font-mono text-sm leading-6 text-foreground",
            compact && "text-xs leading-6",
          )}
        >
          <code
            className="block min-w-0 [overflow-wrap:anywhere]"
            dangerouslySetInnerHTML={{ __html: highlighted }}
          />
        </pre>
        {compact ? <CopyButton value={value} /> : null}
      </div>
    </div>
  )
}

export function CommandFrame({
  className,
  compact = false,
  title = "Command",
  value,
}: {
  className?: string
  compact?: boolean
  title?: string
  value: string
}) {
  return (
    <CodeFrame
      className={className}
      compact={compact}
      language="bash"
      title={title}
      value={value}
    />
  )
}

interface ColorToken {
  label: string
  token: string
  usage: string
}

const colorTokens: ColorToken[] = [
  { label: "Background", token: "--background", usage: "bg-background" },
  { label: "Foreground", token: "--foreground", usage: "text-foreground" },
  { label: "Card", token: "--card", usage: "bg-card" },
  { label: "Primary", token: "--primary", usage: "bg-primary" },
  { label: "Secondary", token: "--secondary", usage: "bg-secondary" },
  { label: "Accent", token: "--accent", usage: "bg-accent" },
  { label: "Destructive", token: "--destructive", usage: "bg-destructive" },
  { label: "Border", token: "--border", usage: "border-border" },
  { label: "Frame Border", token: "--gamecn-border", usage: "gamecn-frame" },
  { label: "Legendary", token: "--gamecn-rarity-legendary", usage: "rarity=legendary" },
  { label: "Danger Tone", token: "--gamecn-tone-danger", usage: "critical states" },
]

function useComputedColorTokens(tokens: ColorToken[]) {
  const [values, setValues] = React.useState<Record<string, string>>({})

  React.useEffect(() => {
    function readTokens() {
      const styles = window.getComputedStyle(document.documentElement)
      setValues(
        Object.fromEntries(
          tokens.map((token) => [token.token, styles.getPropertyValue(token.token).trim()]),
        ),
      )
    }

    readTokens()

    const observer = new MutationObserver(readTokens)
    observer.observe(document.documentElement, {
      attributeFilter: ["class", "style", "data-gamecn-theme"],
      attributes: true,
    })

    return () => observer.disconnect()
  }, [tokens])

  return values
}

export function ColorTokenGrid({
  className,
  tokens = colorTokens,
}: {
  className?: string
  tokens?: ColorToken[]
}) {
  const values = useComputedColorTokens(tokens)

  return (
    <GameFrameAdapter className={cn("p-4", className)}>
      <div className="mb-4 flex items-center gap-2">
        <Palette className="size-4 text-primary" aria-hidden="true" />
        <div>
          <h3 className="font-[family-name:var(--font-display)] text-base font-bold">
            Theme Tokens
          </h3>
          <p className="text-sm text-muted-foreground">
            Runtime CSS variables with copyable color code.
          </p>
        </div>
      </div>
      <div className="grid gap-3">
        {tokens.map((token) => {
          const value = values[token.token] || "var pending"
          const declaration = `${token.token}: ${value};`

          return (
            <div
              className="grid min-w-0 gap-3 rounded-md border bg-background/78 p-3 md:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)]"
              key={token.token}
            >
              <div className="flex min-w-0 items-center gap-3">
                <div
                  aria-hidden="true"
                  className="size-10 shrink-0 rounded-[4px] border shadow-[inset_0_1px_0_color-mix(in_oklch,var(--foreground)_18%,transparent)]"
                  style={{ background: `var(${token.token})` }}
                />
                <div className="min-w-0">
                  <p className="font-[family-name:var(--font-display)] text-sm font-bold">
                    {token.label}
                  </p>
                  <p className="break-words font-mono text-xs text-muted-foreground">
                    {token.usage}
                  </p>
                </div>
              </div>
              <CodeFrame compact language="css" value={declaration} />
            </div>
          )
        })}
      </div>
    </GameFrameAdapter>
  )
}
