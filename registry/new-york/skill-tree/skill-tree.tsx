import * as React from "react"

import { cn } from "@/lib/utils"

export interface SkillNode {
  id: string
  label: string
  x: number
  y: number
  rank?: number
  maxRank?: number
  state?: "locked" | "available" | "active" | "mastered"
  iconSrc?: string
}

export interface SkillEdge {
  from: string
  to: string
}

export interface SkillTreeProps extends React.HTMLAttributes<HTMLDivElement> {
  nodes: SkillNode[]
  edges?: SkillEdge[]
  selectedId?: string
  compact?: boolean
  iconSrc?: string
  onSelectNode?: (node: SkillNode) => void
}

const nodeClasses = {
  locked: "border-border bg-muted text-muted-foreground opacity-55 grayscale",
  available: "border-[var(--gamecn-tone-warning)] bg-[color-mix(in_oklch,var(--gamecn-tone-warning)_16%,transparent)] text-[var(--gamecn-tone-warning)]",
  active: "border-primary/70 bg-primary/18 text-primary",
  mastered: "border-[var(--gamecn-tone-success)] bg-[color-mix(in_oklch,var(--gamecn-tone-success)_18%,transparent)] text-[var(--gamecn-tone-success)]",
}

export function SkillTree({
  nodes,
  edges = [],
  selectedId,
  compact = false,
  iconSrc = "/gamecn/icons/skill-tree.png",
  onSelectNode,
  className,
  ...props
}: SkillTreeProps) {
  const nodeMap = new Map(nodes.map((node) => [node.id, node]))

  return (
    <div
      className={cn(
        "gamecn-frame relative aspect-[4/3] min-h-72 overflow-hidden rounded-xl border bg-card p-4 shadow-[0_24px_70px_color-mix(in_oklch,var(--background)_68%,black),inset_0_1px_0_color-mix(in_oklch,var(--foreground)_10%,transparent)] [clip-path:var(--gamecn-clip-md)]",
        compact && "min-h-56 p-3",
        className,
      )}
      {...props}
    >
      <span className="gamecn-ornament" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_12%,color-mix(in_oklch,var(--primary)_18%,transparent),transparent_34%),linear-gradient(135deg,color-mix(in_oklch,var(--foreground)_8%,transparent),transparent_36%)]" />
      <svg className="absolute inset-0 h-full w-full" aria-hidden="true">
        {edges.map((edge) => {
          const from = nodeMap.get(edge.from)
          const to = nodeMap.get(edge.to)

          if (!from || !to) return null

          return (
            <line
              className="stroke-border"
              key={`${edge.from}-${edge.to}`}
              strokeLinecap="round"
              strokeWidth="2"
              x1={`${from.x}%`}
              x2={`${to.x}%`}
              y1={`${from.y}%`}
              y2={`${to.y}%`}
            />
          )
        })}
      </svg>
      {nodes.map((node) => {
        const state = node.state ?? "locked"
        const selected = selectedId === node.id
        const disabled = state === "locked"

        return (
          <button
            aria-pressed={selected}
            className={cn(
              "absolute z-10 grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-[7px] border shadow-[0_16px_34px_color-mix(in_oklch,var(--background)_72%,black),inset_0_1px_0_color-mix(in_oklch,white_16%,transparent)] transition [clip-path:var(--gamecn-clip-md)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              "gamecn-action gamecn-slot",
              compact ? "size-14" : "size-17",
              nodeClasses[state],
              !disabled && "hover:-translate-y-[calc(50%+2px)] hover:scale-105",
              selected && "ring-2 ring-primary/45",
            )}
            disabled={disabled}
            key={node.id}
            onClick={() => onSelectNode?.(node)}
            style={{ left: `${node.x}%`, top: `${node.y}%` }}
            title={node.label}
            type="button"
          >
            <img
              alt=""
              aria-hidden="true"
              className={cn("object-contain drop-shadow-[0_0_10px_currentColor]", compact ? "size-7" : "size-9")}
              src={node.iconSrc ?? iconSrc}
            />
            <span className="sr-only">{node.label}</span>
            {node.rank !== undefined ? (
              <span className="gamecn-chip absolute -bottom-1 rounded-[3px] border bg-background px-1 text-[0.625rem] font-bold tabular-nums text-foreground">
                {node.rank}/{node.maxRank ?? 1}
              </span>
            ) : null}
          </button>
        )
      })}
    </div>
  )
}
