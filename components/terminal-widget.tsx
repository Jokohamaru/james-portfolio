'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'

const COMMAND = 'aws get-info'

const OUTPUT = [
  '{',
  '  "name": "Nguyen Xuan Kien (James)",',
  '  "role": "Cloud Engineer",',
  '  "location": "Ha Noi, VN",',
  '  "focus": ["AWS", "Terraform", "Kubernetes"],',
  '  "certifications": [',
  '    "AWS Certified Cloud Practitioner",',
  '    "AWS Certified AI Practitioner"',
  '  ],',
  '  "uptime_target": "99.99%",',
  '  "status": "open_to_work"',
  '}',
]

type Line = { kind: 'cmd' | 'out' | 'sys'; text: string }

export function TerminalWidget() {
  const [input, setInput] = useState('')
  const [lines, setLines] = useState<Line[]>([
    { kind: 'sys', text: 'aws-cli/2.15.4 — session established' },
    { kind: 'sys', text: "hint: press Tab to autocomplete 'aws get-info'" },
  ])
  const [running, setRunning] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)
  const timers = useRef<ReturnType<typeof setTimeout>[]>([])

  useEffect(() => {
    return () => timers.current.forEach(clearTimeout)
  }, [])

  useEffect(() => {
    const el = scrollRef.current
    if (el) el.scrollTop = el.scrollHeight
  }, [lines])

  const run = useCallback(
    (raw: string) => {
      const command = raw.trim()
      if (!command || running) return

      setInput('')
      setLines((prev) => [...prev, { kind: 'cmd', text: command }])

      if (command !== COMMAND) {
        setLines((prev) => [
          ...prev,
          {
            kind: 'sys',
            text: `command not found: ${command} — try '${COMMAND}'`,
          },
        ])
        return
      }

      setRunning(true)
      OUTPUT.forEach((text, i) => {
        const t = setTimeout(
          () => {
            setLines((prev) => [...prev, { kind: 'out', text }])
            if (i === OUTPUT.length - 1) setRunning(false)
          },
          130 * (i + 1),
        )
        timers.current.push(t)
      })
    },
    [running],
  )

  const onKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Tab') {
      event.preventDefault()
      setInput(COMMAND)
      return
    }
    if (event.key === 'Enter') {
      if (event.nativeEvent.isComposing || event.keyCode === 229) return
      run(input)
    }
  }

  return (
    <div
      className="group/term w-full overflow-hidden rounded-lg border border-border bg-card/80 shadow-2xl shadow-primary/5 backdrop-blur-md"
      onClick={() => inputRef.current?.focus()}
    >
      <div className="flex items-center gap-2 border-b border-border bg-muted/50 px-3 py-2.5">
        <span className="size-2.5 rounded-full bg-destructive/70" />
        <span className="size-2.5 rounded-full bg-accent/80" />
        <span className="size-2.5 rounded-full bg-primary/80" />
        <span className="ml-2 font-mono text-[11px] text-muted-foreground">
          kien@cloud — ~/infra
        </span>
        <span
          className={cn(
            'ml-auto flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest',
            running ? 'text-accent' : 'text-primary',
          )}
        >
          <span
            className={cn(
              'size-1.5 rounded-full',
              running ? 'animate-pulse bg-accent' : 'bg-primary',
            )}
          />
          {running ? 'streaming' : 'ready'}
        </span>
      </div>

      <div
        ref={scrollRef}
        className="h-56 overflow-y-auto px-4 py-3 font-mono text-[12.5px] leading-relaxed sm:h-64 sm:text-[13px]"
      >
        {lines.map((line, i) => (
          <p
            key={`${i}-${line.text}`}
            className={cn(
              'whitespace-pre-wrap break-words',
              line.kind === 'cmd' && 'text-foreground',
              line.kind === 'out' && 'text-primary',
              line.kind === 'sys' && 'text-muted-foreground',
            )}
          >
            {line.kind === 'cmd' && <span className="text-accent">$ </span>}
            {line.kind === 'sys' && <span className="text-primary/40"># </span>}
            {line.text}
          </p>
        ))}

        <label className="mt-1 flex items-center gap-2">
          <span className="text-accent" aria-hidden="true">
            $
          </span>
          <span className="sr-only">Terminal command input</span>
          <span className="relative flex-1">
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={onKeyDown}
              spellCheck={false}
              autoComplete="off"
              placeholder="type a command…"
              className="w-full bg-transparent font-mono text-[12.5px] text-foreground caret-primary outline-none placeholder:text-muted-foreground/60 sm:text-[13px]"
            />
          </span>
          <span
            aria-hidden="true"
            className="animate-blink text-primary select-none"
          >
            |
          </span>
        </label>
      </div>

      <div className="flex items-center gap-2 border-t border-border px-3 py-2">
        <button
          type="button"
          onClick={() => setInput(COMMAND)}
          className="rounded-sm border border-border px-2 py-1 font-mono text-[10px] text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
        >
          Tab ⇥ autocomplete
        </button>
        <button
          type="button"
          onClick={() => run(COMMAND)}
          disabled={running}
          className="rounded-sm border border-primary/40 bg-primary/10 px-2 py-1 font-mono text-[10px] text-primary transition-colors hover:bg-primary hover:text-primary-foreground disabled:opacity-40"
        >
          Run ⏎
        </button>
      </div>
    </div>
  )
}
