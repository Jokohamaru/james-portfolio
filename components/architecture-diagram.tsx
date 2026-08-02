'use client'

import { cn } from '@/lib/utils'

export type DiagramNode = {
  id: string
  label: string
  sub?: string
  x: number
  y: number
  w?: number
  accent?: boolean
}

export type DiagramEdge = { from: string; to: string; label?: string }

export type Diagram = {
  nodes: DiagramNode[]
  edges: DiagramEdge[]
  zones?: { label: string; x: number; y: number; w: number; h: number }[]
}

const NODE_H = 44
const NODE_W = 108

export function ArchitectureDiagram({
  diagram,
  className,
  animated = true,
}: {
  diagram: Diagram
  className?: string
  animated?: boolean
}) {
  const byId = new Map(diagram.nodes.map((n) => [n.id, n]))

  return (
    <svg
      viewBox="0 0 640 300"
      className={cn('h-full w-full', className)}
      role="img"
      aria-label="System architecture diagram"
    >
      <defs>
        <marker
          id="arrow"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="5"
          markerHeight="5"
          orient="auto-start-reverse"
        >
          <path d="M 0 0 L 10 5 L 0 10 z" fill="currentColor" opacity="0.5" />
        </marker>
        <pattern id="dg" width="24" height="24" patternUnits="userSpaceOnUse">
          <path
            d="M 24 0 L 0 0 0 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.5"
            opacity="0.08"
          />
        </pattern>
      </defs>

      <rect width="640" height="300" fill="url(#dg)" className="text-foreground" />

      {diagram.zones?.map((zone) => (
        <g key={zone.label}>
          <rect
            x={zone.x}
            y={zone.y}
            width={zone.w}
            height={zone.h}
            rx="8"
            fill="currentColor"
            className="text-primary"
            opacity="0.04"
          />
          <rect
            x={zone.x}
            y={zone.y}
            width={zone.w}
            height={zone.h}
            rx="8"
            fill="none"
            stroke="currentColor"
            className="text-primary"
            strokeWidth="1"
            strokeDasharray="4 5"
            opacity="0.35"
          />
          <text
            x={zone.x + 10}
            y={zone.y + 16}
            className="fill-current text-primary"
            fontSize="9"
            fontFamily="var(--font-mono, monospace)"
            opacity="0.8"
          >
            {zone.label}
          </text>
        </g>
      ))}

      {diagram.edges.map((edge, i) => {
        const from = byId.get(edge.from)
        const to = byId.get(edge.to)
        if (!from || !to) return null
        const fw = from.w ?? NODE_W
        const x1 = from.x + fw / 2
        const y1 = from.y + NODE_H / 2
        const x2 = to.x + (to.w ?? NODE_W) / 2
        const y2 = to.y + NODE_H / 2
        const mx = (x1 + x2) / 2

        const path =
          Math.abs(y1 - y2) < 4
            ? `M ${x1} ${y1} L ${x2} ${y2}`
            : `M ${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}`

        return (
          <g key={`${edge.from}-${edge.to}`} className="text-foreground">
            <path
              d={path}
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              opacity="0.22"
              markerEnd="url(#arrow)"
            />
            <path
              d={path}
              fill="none"
              strokeWidth="1.5"
              className={cn('text-primary', animated && 'flow-line')}
              stroke="currentColor"
              opacity="0.9"
              style={{ animationDelay: `${i * 0.24}s` }}
            />
            {edge.label ? (
              <text
                x={mx}
                y={(y1 + y2) / 2 - 6}
                textAnchor="middle"
                fontSize="8"
                fontFamily="var(--font-mono, monospace)"
                className="fill-current text-muted-foreground"
              >
                {edge.label}
              </text>
            ) : null}
          </g>
        )
      })}

      {diagram.nodes.map((node) => (
        <g key={node.id}>
          <rect
            x={node.x}
            y={node.y}
            width={node.w ?? NODE_W}
            height={NODE_H}
            rx="6"
            fill="currentColor"
            className="text-card"
          />
          <rect
            x={node.x}
            y={node.y}
            width={node.w ?? NODE_W}
            height={NODE_H}
            rx="6"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            className={node.accent ? 'text-accent' : 'text-primary'}
            opacity={node.accent ? 0.7 : 0.45}
          />
          <text
            x={node.x + (node.w ?? NODE_W) / 2}
            y={node.y + (node.sub ? 19 : 26)}
            textAnchor="middle"
            fontSize="10.5"
            fontWeight="600"
            fontFamily="var(--font-mono, monospace)"
            className="fill-current text-foreground"
          >
            {node.label}
          </text>
          {node.sub ? (
            <text
              x={node.x + (node.w ?? NODE_W) / 2}
              y={node.y + 32}
              textAnchor="middle"
              fontSize="8"
              fontFamily="var(--font-mono, monospace)"
              className="fill-current text-muted-foreground"
            >
              {node.sub}
            </text>
          ) : null}
        </g>
      ))}
    </svg>
  )
}
