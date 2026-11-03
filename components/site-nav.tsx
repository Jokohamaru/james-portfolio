'use client'

import { useEffect, useState } from 'react'
import { Download, Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'

const links = [
  { href: '#about', label: 'about' },
  { href: '#projects', label: 'architecture' },
  { href: '#stack', label: 'stack' },
  { href: '#contact', label: 'contact' },
]

export function SiteNav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('#about')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = links
      .map((l) => document.querySelector(l.href))
      .filter(Boolean) as Element[]

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`)
        }
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-500',
        scrolled
          ? 'border-b border-border bg-background/80 backdrop-blur-xl'
          : 'border-b border-transparent',
      )}
    >
      <nav
        aria-label="Main"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 md:h-18"
      >
        <a
          href="#top"
          className="group flex items-center gap-2 font-mono text-sm tracking-tight"
        >
          <span className="grid size-7 place-items-center rounded-sm border border-primary/40 text-primary">
            <svg
              viewBox="0 0 24 24"
              className="size-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              aria-hidden="true"
            >
              <path d="M4 15a4 4 0 0 1 1.2-7.8A5.5 5.5 0 0 1 16 7.4 3.8 3.8 0 0 1 19.5 15H4Z" />
            </svg>
          </span>
          <span className="font-semibold">
            JAMES NGUYEN
            <span className="text-muted-foreground"> | </span>
            <span className="text-primary">CLOUD</span>
          </span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={cn(
                  'rounded-sm px-3 py-2 font-mono text-xs tracking-wide transition-colors',
                  active === link.href
                    ? 'text-primary'
                    : 'text-muted-foreground hover:text-foreground',
                )}
              >
                <span className="text-primary/50">/</span>
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href="/xuan-kien-cloud-engineer-cv.pdf"
            download
            className="group hidden items-center gap-2 rounded-sm border border-primary/50 bg-primary/10 px-4 py-2 font-mono text-xs text-primary transition-all hover:bg-primary hover:text-primary-foreground sm:inline-flex"
          >
            <Download className="size-3.5 transition-transform group-hover:translate-y-0.5" />
            Download CV
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="grid size-9 place-items-center rounded-sm border border-border text-foreground md:hidden"
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </nav>

      <div
        className={cn(
          'overflow-hidden border-t border-border bg-background/95 backdrop-blur-xl transition-[max-height] duration-400 md:hidden',
          open ? 'max-h-80' : 'max-h-0 border-t-transparent',
        )}
      >
        <ul className="flex flex-col p-4">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="block rounded-sm px-3 py-3 font-mono text-sm text-muted-foreground hover:bg-muted hover:text-foreground"
              >
                <span className="text-primary/60">/</span>
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="/xuan-kien-cloud-engineer-cv.pdf"
              download
              className="mt-2 flex items-center gap-2 rounded-sm border border-primary/50 bg-primary/10 px-3 py-3 font-mono text-sm text-primary"
            >
              <Download className="size-4" />
              Download CV
            </a>
          </li>
        </ul>
      </div>
    </header>
  )
}
