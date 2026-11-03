'use client'

import { useRef, useState } from 'react'
import { Mail, Send } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { cn } from '@/lib/utils'

const socials = [
  { label: 'GitHub', href: 'https://github.com/Jokohamaru', slug: 'github/mono' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/kien-nguyen-0b9393298/', slug: 'linkedin/default' },
  { label: 'X', href: 'https://x.com', slug: 'x/mono' },
  { label: 'Email', href: 'mailto:jamesnguyenworkspace@gmail.com', slug: null },
]

function MagneticLink({
  href,
  label,
  slug,
}: {
  href: string
  label: string
  slug: string | null
}) {
  const ref = useRef<HTMLAnchorElement>(null)
  const [pos, setPos] = useState({ x: 0, y: 0 })

  const onMove = (event: React.MouseEvent<HTMLAnchorElement>) => {
    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return
    const x = event.clientX - (rect.left + rect.width / 2)
    const y = event.clientY - (rect.top + rect.height / 2)
    setPos({ x: x * 0.45, y: y * 0.45 })
  }

  return (
    <a
      ref={ref}
      href={href}
      target={href.startsWith('http') ? '_blank' : undefined}
      rel="noreferrer"
      aria-label={label}
      onMouseMove={onMove}
      onMouseLeave={() => setPos({ x: 0, y: 0 })}
      style={{ transform: `translate3d(${pos.x}px, ${pos.y}px, 0)` }}
      className="grid size-12 place-items-center rounded-md border border-border bg-card text-muted-foreground transition-[transform,color,border-color,background-color] duration-200 ease-out hover:border-primary/50 hover:bg-primary/10 hover:text-primary motion-reduce:transform-none"
    >
      {slug ? (
        <span
          aria-hidden="true"
          className="inline-block size-5 bg-current"
          style={{
            maskImage: `url(https://thesvg.org/icons/${slug}.svg)`,
            WebkitMaskImage: `url(https://thesvg.org/icons/${slug}.svg)`,
            maskRepeat: 'no-repeat',
            WebkitMaskRepeat: 'no-repeat',
            maskPosition: 'center',
            WebkitMaskPosition: 'center',
            maskSize: 'contain',
            WebkitMaskSize: 'contain',
          }}
        />
      ) : (
        <Mail className="size-5" />
      )}
    </a>
  )
}

type Status = 'idle' | 'sending' | 'done'

export function ContactFooter() {
  const [status, setStatus] = useState<Status>('idle')
  const [log, setLog] = useState<string[]>([])

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (status === 'sending') return
    const data = new FormData(event.currentTarget)
    const name = String(data.get('name') || 'anonymous')

    setStatus('sending')
    setLog([`$ send --to kien --from "${name}"`, 'Sending packet...'])

    const steps: [string, number][] = [
      ['resolving mail.xuankien.cloud → 10.0.2.14', 500],
      ['tls handshake ok (tls1.3)', 950],
      ['payload 1.2kb transmitted', 1400],
    ]
    steps.forEach(([text, delay]) =>
      setTimeout(() => setLog((prev) => [...prev, text]), delay),
    )
    setTimeout(() => {
      setLog((prev) => [...prev, 'SUCCESS — message delivered in 218ms'])
      setStatus('done')
    }, 1900)
    event.currentTarget.reset()
  }

  return (
    <footer
      id="contact"
      className="relative overflow-hidden border-t border-border pt-20 md:pt-28"
    >
      <div
        aria-hidden="true"
        className="animate-drift-slower pointer-events-none absolute -top-40 left-1/3 size-[40rem] rounded-full bg-primary/6 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-5">
        <SectionHeading
          index="04"
          title="contact"
          description="Got infrastructure that needs a caretaker?"
        />

        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <Reveal>
            <div className="overflow-hidden rounded-lg border border-border bg-card">
              <div className="flex items-center gap-2 border-b border-border bg-muted/50 px-3 py-2.5">
                <span className="size-2.5 rounded-full bg-destructive/70" />
                <span className="size-2.5 rounded-full bg-accent/80" />
                <span className="size-2.5 rounded-full bg-primary/80" />
                <span className="ml-2 font-mono text-[11px] text-muted-foreground">
                  new-message.sh
                </span>
              </div>

              <form onSubmit={onSubmit} className="space-y-4 p-5 font-mono">
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="text-[10px] tracking-widest text-primary uppercase">
                      --name
                    </span>
                    <input
                      name="name"
                      required
                      placeholder="your name"
                      className="mt-1.5 w-full rounded-sm border border-input bg-background px-3 py-2.5 text-sm text-foreground caret-primary outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-primary/60"
                    />
                  </label>
                  <label className="block">
                    <span className="text-[10px] tracking-widest text-primary uppercase">
                      --email
                    </span>
                    <input
                      name="email"
                      type="email"
                      required
                      placeholder="you@company.com"
                      className="mt-1.5 w-full rounded-sm border border-input bg-background px-3 py-2.5 text-sm text-foreground caret-primary outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-primary/60"
                    />
                  </label>
                </div>

                <label className="block">
                  <span className="text-[10px] tracking-widest text-primary uppercase">
                    --message
                  </span>
                  <textarea
                    name="message"
                    required
                    rows={4}
                    placeholder="tell me about the stack…"
                    className="mt-1.5 w-full resize-none rounded-sm border border-input bg-background px-3 py-2.5 text-sm text-foreground caret-primary outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-primary/60"
                  />
                </label>

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="inline-flex items-center gap-2 rounded-sm border border-primary/50 bg-primary/10 px-4 py-2.5 text-xs text-primary transition-colors hover:bg-primary hover:text-primary-foreground disabled:opacity-50"
                >
                  <Send className="size-3.5" />
                  {status === 'sending' ? 'sending…' : 'execute send'}
                </button>

                {log.length > 0 ? (
                  <div className="mt-2 rounded-sm border border-border bg-background p-3 text-[12px] leading-relaxed">
                    {log.map((line, i) => (
                      <p
                        key={`${i}-${line}`}
                        className={cn(
                          'animate-in fade-in slide-in-from-left-2 duration-300',
                          line.startsWith('SUCCESS')
                            ? 'mt-1 font-semibold text-primary'
                            : line.startsWith('$')
                              ? 'text-foreground'
                              : 'text-muted-foreground',
                        )}
                      >
                        {line}
                      </p>
                    ))}
                    {status === 'sending' ? (
                      <span className="animate-blink text-primary">|</span>
                    ) : null}
                  </div>
                ) : null}
              </form>
            </div>
          </Reveal>

          <Reveal delay={140} className="flex flex-col justify-between gap-8">
            <div>
              <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
                direct channels
              </p>
              <a
                href="mailto:jamesnguyenworkspace@gmail.com"
                className="mt-3 block text-xl font-semibold tracking-tight transition-colors hover:text-primary sm:text-2xl"
              >
                jamesnguyenworkspace@gmail.com
              </a>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
                Open to Cloud / DevOps / SRE roles and freelance infrastructure
                audits. Usually replies within a day — faster if there&apos;s an
                incident.
              </p>

              <dl className="mt-6 space-y-2 font-mono text-xs">
                <div className="flex justify-between border-b border-border py-2">
                  <dt className="text-muted-foreground">location</dt>
                  <dd>Ha Noi, Vietnam (GMT+7)</dd>
                </div>
                <div className="flex justify-between border-b border-border py-2">
                  <dt className="text-muted-foreground">status</dt>
                  <dd className="flex items-center gap-2 text-primary">
                    <span className="animate-pulse-dot size-1.5 rounded-full bg-primary" />
                    open to work
                  </dd>
                </div>
              </dl>
            </div>

            <div>
              <p className="mb-3 font-mono text-xs tracking-widest text-muted-foreground uppercase">
                elsewhere
              </p>
              <div className="flex gap-3">
                {socials.map((social) => (
                  <MagneticLink key={social.label} {...social} />
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-3 border-t border-border py-6 font-mono text-[11px] text-muted-foreground sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Nguyen Xuan Kien — built & deployed by hand</p>
          <p className="flex items-center gap-2">
            <span className="animate-pulse-dot size-1.5 rounded-full bg-primary" />
            all systems operational
          </p>
        </div>
      </div>
    </footer>
  )
}
