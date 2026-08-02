'use client'

import type { LucideIcon } from 'lucide-react'
import {
  Boxes,
  Database,
  Globe,
  HardDrive,
  KeyRound,
  Network,
  Route,
  Server,
  Zap,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { cn } from '@/lib/utils'

type Category = 'cloud' | 'devops' | 'code'

type Skill = {
  name: string
  category: Category
  /** theSVG slug + variant, rendered as a monochrome CSS mask */
  mark?: string
  /** fallback glyph for AWS services (their brand icons ship with a colored plate) */
  icon?: LucideIcon
}

const skills: Skill[] = [
  { name: 'AWS', category: 'cloud', mark: 'amazon-web-services/light' },
  { name: 'EC2', category: 'cloud', icon: Server },
  { name: 'S3', category: 'cloud', icon: HardDrive },
  { name: 'Lambda', category: 'cloud', icon: Zap },
  { name: 'RDS', category: 'cloud', icon: Database },
  { name: 'VPC', category: 'cloud', icon: Network },
  { name: 'CloudFront', category: 'cloud', icon: Globe },
  { name: 'Route 53', category: 'cloud', icon: Route },
  { name: 'IAM', category: 'cloud', icon: KeyRound },
  { name: 'EKS', category: 'cloud', icon: Boxes },
  { name: 'Terraform', category: 'devops', mark: 'terraform/mono' },
  { name: 'Docker', category: 'devops', mark: 'docker/mono' },
  { name: 'Kubernetes', category: 'devops', mark: 'kubernetes/mono' },
  { name: 'Helm', category: 'devops', mark: 'helm/mono' },
  { name: 'Argo CD', category: 'devops', mark: 'argocd/mono' },
  { name: 'Ansible', category: 'devops', mark: 'ansible/mono' },
  { name: 'GitHub Actions', category: 'devops', mark: 'github-actions/mono' },
  { name: 'Jenkins', category: 'devops', mark: 'jenkins/mono' },
  { name: 'Prometheus', category: 'devops', mark: 'prometheus/mono' },
  { name: 'Grafana', category: 'devops', mark: 'grafana/mono' },
  { name: 'Nginx', category: 'devops', mark: 'nginx/mono' },
  { name: 'Linux', category: 'devops', mark: 'linux/mono' },
  { name: 'Python', category: 'code', mark: 'python/mono' },
  { name: 'Bash', category: 'code', mark: 'gnu-bash/mono' },
  { name: 'Git', category: 'code', mark: 'git/mono' },
  { name: 'PostgreSQL', category: 'code', mark: 'postgresql/mono' },
  { name: 'MySQL', category: 'code', mark: 'mysql/mono' },
  { name: 'Redis', category: 'code', mark: 'redis/mono' },
  { name: 'Pandas', category: 'code', mark: 'pandas/mono' },
  { name: 'Elasticsearch', category: 'code', mark: 'elasticsearch/mono' },
]

const filters: { id: Category | 'all'; label: string }[] = [
  { id: 'all', label: 'all' },
  { id: 'cloud', label: 'cloud services' },
  { id: 'devops', label: 'devops / infra' },
  { id: 'code', label: 'scripting / data' },
]

function SkillMark({ skill }: { skill: Skill }) {
  if (skill.icon) {
    const Icon = skill.icon
    return <Icon className="size-7" strokeWidth={1.5} aria-hidden="true" />
  }

  const url = `https://thesvg.org/icons/${skill.mark}.svg`

  return (
    <span
      aria-hidden="true"
      className="inline-block size-7 bg-current"
      style={{
        maskImage: `url(${url})`,
        WebkitMaskImage: `url(${url})`,
        maskRepeat: 'no-repeat',
        WebkitMaskRepeat: 'no-repeat',
        maskPosition: 'center',
        WebkitMaskPosition: 'center',
        maskSize: 'contain',
        WebkitMaskSize: 'contain',
      }}
    />
  )
}

export function TechStackSection() {
  const [active, setActive] = useState<Category | 'all'>('all')

  const visible = useMemo(
    () =>
      active === 'all' ? skills : skills.filter((s) => s.category === active),
    [active],
  )

  return (
    <section id="stack" className="relative border-t border-border py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          index="03"
          title="tech stack & tools"
          description="The toolchain I reach for every day."
        />

        <Reveal>
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="mb-8 flex flex-wrap gap-2"
          >
            {filters.map((filter) => (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={active === filter.id}
                onClick={() => setActive(filter.id)}
                className={cn(
                  'rounded-sm border px-3 py-1.5 font-mono text-[11px] tracking-wide transition-all duration-300',
                  active === filter.id
                    ? 'border-primary/60 bg-primary/15 text-primary'
                    : 'border-border text-muted-foreground hover:border-primary/30 hover:text-foreground',
                )}
              >
                {filter.label}
                <span className="ml-1.5 text-muted-foreground/60">
                  {filter.id === 'all'
                    ? skills.length
                    : skills.filter((s) => s.category === filter.id).length}
                </span>
              </button>
            ))}
          </div>
        </Reveal>

        <ul
          key={active}
          className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6"
        >
          {visible.map((skill, i) => (
            <li
              key={skill.name}
              style={{ animationDelay: `${Math.min(i * 35, 420)}ms` }}
              className="animate-in fade-in zoom-in-95 fill-mode-backwards duration-500"
            >
              <div className="group flex h-full flex-col items-center justify-center gap-2.5 rounded-lg border border-border bg-card px-2 py-5 text-muted-foreground transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:bg-primary/5 hover:text-primary">
                <span className="transition-transform duration-300 group-hover:scale-110 motion-reduce:transform-none">
                  <SkillMark skill={skill} />
                </span>
                <span className="text-center font-mono text-[10.5px] leading-tight transition-colors group-hover:text-foreground">
                  {skill.name}
                </span>
              </div>
            </li>
          ))}
        </ul>

        <Reveal delay={120}>
          <p className="mt-8 font-mono text-[11px] text-muted-foreground">
            <span className="text-primary/60"># </span>
            brand marks via theSVG.org — trademarks belong to their respective
            owners
          </p>
        </Reveal>
      </div>
    </section>
  )
}
