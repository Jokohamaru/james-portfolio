'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowDown, Cloud, GitBranch, ShieldCheck } from 'lucide-react'
import { TerminalWidget } from '@/components/terminal-widget'

function CloudDrift() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 grid-lines opacity-60" />
      <div className="animate-drift-slow absolute -top-24 left-[-10%] size-[46rem] rounded-full bg-primary/8 blur-3xl" />
      <div className="animate-drift-slower absolute top-1/3 right-[-15%] size-[38rem] rounded-full bg-accent/6 blur-3xl" />
      <div className="animate-drift-slow absolute bottom-[-12rem] left-1/4 size-[34rem] rounded-full bg-primary/6 blur-3xl" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background to-transparent" />
    </div>
  )
}

export function HeroSection() {
  const frameRef = useRef<HTMLDivElement>(null)
  const [offset, setOffset] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const onMove = (event: MouseEvent) => {
      const x = (event.clientX / window.innerWidth - 0.5) * 2
      const y = (event.clientY / window.innerHeight - 0.5) * 2
      setOffset({ x, y })
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  return (
    <section
      id="top"
      className="relative isolate overflow-hidden pt-28 pb-16 md:pt-36 md:pb-24"
    >
      <CloudDrift />

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
        <div>
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-3 py-1 font-mono text-[11px] tracking-widest text-primary uppercase">
            <span className="animate-pulse-dot size-1.5 rounded-full bg-primary" />
            available for cloud roles
          </p>

          <h1 className="text-4xl leading-[1.05] font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
            LEVERAGING THE
            <br />
            <span className="text-primary text-glow">POWER OF THE CLOUD</span>
          </h1>

          <p className="mt-5 max-w-lg leading-relaxed text-pretty text-muted-foreground">
            I&apos;m <span className="text-foreground">Nguyen Xuan Kien</span>, a
            Cloud Engineer designing resilient AWS infrastructure — provisioned
            as code, monitored end to end, and tuned for cost.
          </p>

          <div className="mt-7">
            <TerminalWidget />
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 font-mono text-[11px] tracking-wide text-muted-foreground uppercase">
            <span className="flex items-center gap-2">
              <Cloud className="size-3.5 text-primary" /> multi-az design
            </span>
            <span className="flex items-center gap-2">
              <GitBranch className="size-3.5 text-primary" /> gitops ci/cd
            </span>
            <span className="flex items-center gap-2">
              <ShieldCheck className="size-3.5 text-primary" /> least privilege
            </span>
          </div>
        </div>

        <div
          ref={frameRef}
          className="relative mx-auto w-full max-w-md"
          style={{ perspective: '1000px' }}
        >
          <div
            className="relative transition-transform duration-300 ease-out motion-reduce:transform-none"
            style={{
              transform: `translate3d(${offset.x * -14}px, ${offset.y * -14}px, 0) rotateY(${offset.x * 5}deg) rotateX(${offset.y * -5}deg)`,
            }}
          >
            <div
              aria-hidden="true"
              className="absolute -inset-6 rounded-2xl bg-primary/10 blur-2xl"
            />
            <div className="relative overflow-hidden rounded-xl border border-border bg-card">
              <img
                src="/images/headshot.jpg"
                alt="Portrait of Nguyen Xuan Kien, Cloud Engineer"
                className="aspect-[4/5] w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 border-t border-border bg-background/70 px-4 py-3 font-mono text-[11px] backdrop-blur-md">
                <span className="text-primary">region: ap-southeast-1</span>
                <span className="text-muted-foreground">latency 12ms</span>
              </div>
            </div>

            <div
              className="absolute -top-4 -left-4 hidden rounded-md border border-border bg-card/90 px-3 py-2 font-mono text-[10px] text-muted-foreground backdrop-blur-md sm:block"
              style={{
                transform: `translate3d(${offset.x * 22}px, ${offset.y * 22}px, 0)`,
              }}
            >
              <span className="text-primary">uptime</span> 99.99%
            </div>
            <div
              className="absolute -right-4 bottom-16 hidden rounded-md border border-border bg-card/90 px-3 py-2 font-mono text-[10px] text-muted-foreground backdrop-blur-md sm:block"
              style={{
                transform: `translate3d(${offset.x * 30}px, ${offset.y * 30}px, 0)`,
              }}
            >
              <span className="text-accent">cost</span> −38% / mo
            </div>
          </div>
        </div>
      </div>

      <a
        href="#about"
        className="mx-auto mt-14 hidden w-fit items-center gap-2 font-mono text-[11px] tracking-widest text-muted-foreground uppercase transition-colors hover:text-primary md:flex"
      >
        scroll to explore
        <ArrowDown className="size-3.5 animate-bounce" />
      </a>
    </section>
  )
}
