'use client'

import { useRef, useState } from 'react'
import { cn } from '@/lib/utils'

export function TiltCard({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const [hovering, setHovering] = useState(false)
  const [glow, setGlow] = useState({ x: 50, y: 50 })

  const onMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const node = ref.current
    if (!node) return
    const rect = node.getBoundingClientRect()
    const px = (event.clientX - rect.left) / rect.width
    const py = (event.clientY - rect.top) / rect.height
    setTilt({ x: (py - 0.5) * -10, y: (px - 0.5) * 12 })
    setGlow({ x: px * 100, y: py * 100 })
  }

  const reset = () => {
    setHovering(false)
    setTilt({ x: 0, y: 0 })
  }

  return (
    <div style={{ perspective: '900px' }}>
      <div
        ref={ref}
        onMouseMove={onMouseMove}
        onMouseEnter={() => setHovering(true)}
        onMouseLeave={reset}
        style={{
          transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) translateY(${hovering ? -8 : 0}px)`,
        }}
        className={cn(
          'group relative overflow-hidden rounded-lg border border-border bg-card p-5 transition-[transform,box-shadow,border-color] duration-300 ease-out will-change-transform hover:border-primary/40 hover:shadow-2xl hover:shadow-primary/10 motion-reduce:transform-none',
          className,
        )}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: `radial-gradient(320px circle at ${glow.x}% ${glow.y}%, oklch(0.78 0.17 158 / 12%), transparent 70%)`,
          }}
        />
        <div className="relative">{children}</div>
      </div>
    </div>
  )
}
