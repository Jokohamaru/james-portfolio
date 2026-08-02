'use client'

import { useEffect, useState } from 'react'
import { Code2, ExternalLink, Maximize2, X } from 'lucide-react'
import {
  ArchitectureDiagram,
  type Diagram,
} from '@/components/architecture-diagram'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'

type Project = {
  id: string
  title: string
  tagline: string
  description: string
  tags: string[]
  repo: string
  demo?: string
  diagram: Diagram
}

const projects: Project[] = [
  {
    id: 'ha-web',
    title: 'Highly Available Web Platform',
    tagline: 'multi-az / terraform',
    description:
      'A three-tier stack provisioned entirely with Terraform: ALB across two availability zones, an auto scaling group of EC2 instances, and Multi-AZ RDS with automated failover. Survives an AZ loss with no manual intervention.',
    tags: ['Terraform', 'EC2', 'ALB', 'RDS', 'CloudWatch'],
    repo: 'https://github.com',
    demo: 'https://example.com',
    diagram: {
      zones: [{ label: 'vpc / private subnets', x: 196, y: 60, w: 300, h: 180 }],
      nodes: [
        { id: 'user', label: 'Users', sub: 'internet', x: 24, y: 128, w: 88 },
        { id: 'cf', label: 'CloudFront', sub: 'cdn + waf', x: 24, y: 40 },
        { id: 'alb', label: 'ALB', sub: 'public', x: 210, y: 128, w: 96 },
        { id: 'ec2a', label: 'EC2 asg-a', sub: 'az-1a', x: 356, y: 78 },
        { id: 'ec2b', label: 'EC2 asg-b', sub: 'az-1b', x: 356, y: 178 },
        { id: 'rds', label: 'RDS', sub: 'multi-az', x: 508, y: 128, accent: true },
      ],
      edges: [
        { from: 'user', to: 'alb', label: 'https' },
        { from: 'cf', to: 'alb' },
        { from: 'alb', to: 'ec2a' },
        { from: 'alb', to: 'ec2b' },
        { from: 'ec2a', to: 'rds' },
        { from: 'ec2b', to: 'rds' },
      ],
    },
  },
  {
    id: 'gitops',
    title: 'GitOps Delivery Pipeline',
    tagline: 'eks / argo cd',
    description:
      'Push-to-deploy pipeline where GitHub Actions builds and signs images into ECR, and Argo CD reconciles the desired state onto EKS. Rollbacks are a git revert; drift is detected automatically.',
    tags: ['Kubernetes', 'EKS', 'Argo CD', 'GitHub Actions', 'Helm'],
    repo: 'https://github.com',
    diagram: {
      zones: [{ label: 'eks cluster', x: 330, y: 46, w: 280, h: 200 }],
      nodes: [
        { id: 'dev', label: 'git push', sub: 'developer', x: 20, y: 128, w: 96 },
        { id: 'ci', label: 'Actions', sub: 'build + test', x: 168, y: 60 },
        { id: 'ecr', label: 'ECR', sub: 'image', x: 168, y: 190, w: 96 },
        { id: 'argo', label: 'Argo CD', sub: 'reconcile', x: 348, y: 128, accent: true },
        { id: 'svc', label: 'Deploy', sub: 'rolling', x: 496, y: 70 },
        { id: 'obs', label: 'Grafana', sub: 'metrics', x: 496, y: 186 },
      ],
      edges: [
        { from: 'dev', to: 'ci' },
        { from: 'ci', to: 'ecr', label: 'push' },
        { from: 'ecr', to: 'argo' },
        { from: 'argo', to: 'svc', label: 'sync' },
        { from: 'svc', to: 'obs' },
      ],
    },
  },
  {
    id: 'serverless-etl',
    title: 'Serverless Event ETL',
    tagline: 'lambda / sqs',
    description:
      'Event-driven ingestion pipeline: S3 uploads fan out through SQS into Lambda workers that normalise records into DynamoDB, with a dead-letter queue and alarm-backed retries for poison messages.',
    tags: ['Lambda', 'SQS', 'S3', 'DynamoDB', 'Python'],
    repo: 'https://github.com',
    diagram: {
      nodes: [
        { id: 's3', label: 'S3', sub: 'raw drop', x: 24, y: 128, w: 92 },
        { id: 'sqs', label: 'SQS', sub: 'buffer', x: 170, y: 128, w: 92 },
        { id: 'fn', label: 'Lambda', sub: 'transform', x: 314, y: 74 },
        { id: 'dlq', label: 'DLQ', sub: 'retry', x: 314, y: 190, accent: true },
        { id: 'ddb', label: 'DynamoDB', sub: 'curated', x: 470, y: 74, w: 116 },
        { id: 'sns', label: 'SNS Alert', sub: 'on-call', x: 470, y: 190, w: 116 },
      ],
      edges: [
        { from: 's3', to: 'sqs', label: 'event' },
        { from: 'sqs', to: 'fn' },
        { from: 'fn', to: 'ddb', label: 'put' },
        { from: 'sqs', to: 'dlq' },
        { from: 'dlq', to: 'sns' },
      ],
    },
  },
  {
    id: 'cost-guard',
    title: 'Cloud Cost Guardrails',
    tagline: 'observability / finops',
    description:
      'A tagging policy enforced by AWS Config plus scheduled Lambda audits that flag idle volumes, oversized instances, and untagged spend into a Slack digest. Cut a staging account bill by 38%.',
    tags: ['AWS Config', 'Cost Explorer', 'Python', 'Slack API'],
    repo: 'https://github.com',
    diagram: {
      nodes: [
        { id: 'sched', label: 'EventBridge', sub: 'cron', x: 20, y: 128, w: 116 },
        { id: 'audit', label: 'Audit fn', sub: 'lambda', x: 190, y: 60 },
        { id: 'cfg', label: 'AWS Config', sub: 'rules', x: 190, y: 190, w: 116 },
        { id: 'ce', label: 'Cost Explorer', sub: 'api', x: 350, y: 128, w: 124 },
        { id: 'slack', label: 'Slack', sub: 'digest', x: 512, y: 128, accent: true },
      ],
      edges: [
        { from: 'sched', to: 'audit' },
        { from: 'sched', to: 'cfg' },
        { from: 'audit', to: 'ce', label: 'query' },
        { from: 'cfg', to: 'ce' },
        { from: 'ce', to: 'slack', label: 'report' },
      ],
    },
  },
]

function Lightbox({
  project,
  onClose,
}: {
  project: Project
  onClose: () => void
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} architecture diagram`}
      onClick={onClose}
      className="fixed inset-0 z-100 flex items-center justify-center bg-background/90 p-4 backdrop-blur-md duration-300 animate-in fade-in"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-4xl overflow-hidden rounded-lg border border-border bg-card duration-300 animate-in zoom-in-95"
      >
        <div className="flex items-center justify-between gap-4 border-b border-border px-4 py-3">
          <p className="font-mono text-xs text-primary">
            {project.title.toLowerCase().replace(/\s+/g, '-')}.architecture
          </p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close diagram"
            className="grid size-8 place-items-center rounded-sm border border-border text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
          >
            <X className="size-4" />
          </button>
        </div>
        <div className="bg-background p-2 sm:p-4">
          <ArchitectureDiagram diagram={project.diagram} />
        </div>
      </div>
    </div>
  )
}

export function ProjectsSection() {
  const [zoomed, setZoomed] = useState<Project | null>(null)

  return (
    <section
      id="projects"
      className="relative border-t border-border py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          index="02"
          title="architecture & projects"
          description="Systems I designed, provisioned, and kept alive."
        />

        <ul className="grid gap-6 lg:grid-cols-2">
          {projects.map((project, i) => (
            <Reveal as="li" key={project.id} delay={i * 120}>
              <article className="group flex h-full flex-col overflow-hidden rounded-lg border border-border bg-card transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/40 hover:shadow-2xl hover:shadow-primary/10">
                <button
                  type="button"
                  onClick={() => setZoomed(project)}
                  aria-label={`Zoom ${project.title} architecture diagram`}
                  className="relative block w-full cursor-zoom-in border-b border-border bg-background/60"
                >
                  <ArchitectureDiagram diagram={project.diagram} />
                  <span className="absolute top-3 right-3 flex items-center gap-1.5 rounded-sm border border-border bg-card/90 px-2 py-1 font-mono text-[10px] text-muted-foreground opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
                    <Maximize2 className="size-3" />
                    zoom
                  </span>
                </button>

                <div className="flex flex-1 flex-col p-5">
                  <p className="font-mono text-[10px] tracking-widest text-accent uppercase">
                    {project.tagline}
                  </p>
                  <h3 className="mt-1.5 text-lg font-semibold tracking-tight">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                    {project.description}
                  </p>

                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-sm border border-border px-2 py-0.5 font-mono text-[10px] text-muted-foreground transition-colors group-hover:border-primary/25 group-hover:text-primary/90"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex items-center gap-4 border-t border-border pt-4 font-mono text-xs">
                    <a
                      href={project.repo}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-primary"
                    >
                      <Code2 className="size-3.5" /> source
                    </a>
                    {project.demo ? (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-primary"
                      >
                        <ExternalLink className="size-3.5" /> live
                      </a>
                    ) : null}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>

      {zoomed ? (
        <Lightbox project={zoomed} onClose={() => setZoomed(null)} />
      ) : null}
    </section>
  )
}
