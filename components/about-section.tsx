import Image from 'next/image'
import {
  Activity,
  Coins,
  ExternalLink,
  FileCode2,
  Layers,
} from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { TiltCard } from '@/components/tilt-card'

const values = [
  {
    icon: Activity,
    title: 'Observability & SRE',
    meta: 'zero blind spots',
    body: 'Full-stack telemetry with Prometheus, Grafana, and CloudWatch alarms. Automated runbooks so incidents resolve before users notice.',
  },
  {
    icon: FileCode2,
    title: 'Infrastructure as Code',
    meta: 'terraform + ansible',
    body: 'Nothing gets clicked in the console. Every VPC, subnet, and security group lives in version control with a reviewable plan.',
  },
  {
    icon: Layers,
    title: 'High Availability',
    meta: '99.99% uptime',
    body: 'Multi-AZ by default, health-checked auto scaling groups, and blue/green rollouts so a bad deploy never becomes an outage.',
  },
  {
    icon: Coins,
    title: 'Cost Optimization',
    meta: 'right-sizing',
    body: 'Tag-driven cost allocation, spot for stateless workloads, lifecycle policies on S3 — measurable savings without losing resilience.',
  },
]

const stats = [
  { value: '3+', label: 'yrs with linux' },
  { value: '20+', label: 'stacks shipped' },
  { value: '38%', label: 'avg cost cut' },
]

type Certification = {
  name: string
  code: string
  level: string
  badgeImage: string
  verifyUrl: string
  summary: string
  skills: string[]
}

const certifications: Certification[] = [
  {
    name: 'AWS Certified Cloud Practitioner',
    code: 'CLF-C02',
    level: 'Foundational',
    badgeImage: '/images/certifications/aws-certified-cloud-practitioner.png',
    verifyUrl: 'https://www.credly.com/users/nguyen-kien.cloud',
    summary:
      'Validates overall understanding of AWS Cloud platform, global infrastructure, security & compliance, and cloud financial management.',
    skills: [
      'AWS Core Services',
      'Cloud Architecture',
      'Security & Compliance',
      'Cost Management',
    ],
  },
  {
    name: 'AWS Certified AI Practitioner',
    code: 'AIF-C01',
    level: 'Foundational',
    badgeImage: '/images/certifications/aws-certified-ai-practitioner.png',
    verifyUrl: 'https://www.credly.com/users/nguyen-kien.cloud',
    summary:
      'Validates foundational knowledge of artificial intelligence, machine learning concepts, foundation models, and AWS generative AI services.',
    skills: [
      'Generative AI',
      'Foundation Models',
      'Amazon Bedrock',
      'Responsible AI',
    ],
  },
]

export function AboutSection() {
  return (
    <section id="about" className="relative border-t border-border py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          index="01"
          title="about me"
          description="I build the invisible layer that keeps products online."
        />

        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <div className="space-y-5 leading-relaxed text-muted-foreground">
              <p>
                My path into the cloud started with a single overloaded VPS and a
                site that kept falling over. Debugging that taught me the thing I
                still care most about:{' '}
                <span className="text-foreground">
                  systems fail, so design for it
                </span>
                .
              </p>
              <p>
                Today I work across AWS — compute, networking, and observability —
                turning fragile manual setups into declarative, repeatable
                infrastructure. I like the problems that sit between developers
                and production: slow pipelines, noisy alerts, surprise bills.
              </p>
              <p>
                I read runbooks for fun, write postmortems without blame, and
                believe the best infrastructure is the kind nobody has to think
                about.
              </p>
            </div>

            <dl className="mt-8 grid grid-cols-3 gap-4 border-t border-border pt-6">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="font-mono text-[10px] tracking-widest text-muted-foreground uppercase">
                    {stat.label}
                  </dt>
                  <dd className="mt-1 text-2xl font-semibold text-primary">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <ul className="grid gap-5 sm:grid-cols-2">
            {values.map((value, i) => (
              <Reveal as="li" key={value.title} delay={i * 110}>
                <TiltCard className="h-full">
                  <value.icon className="size-5 text-primary" aria-hidden="true" />
                  <p className="mt-4 font-mono text-[10px] tracking-widest text-accent uppercase">
                    {value.meta}
                  </p>
                  <h3 className="mt-1.5 text-base font-semibold tracking-tight">
                    {value.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                    {value.body}
                  </p>
                </TiltCard>
              </Reveal>
            ))}
          </ul>
        </div>

        {/* AWS Certifications Showcase */}
        <Reveal className="mt-16 md:mt-20">
          <div className="border-t border-border pt-12">
            <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono text-[10px] tracking-widest text-primary uppercase">
                  validated credentials
                </p>
                <h3 className="mt-1.5 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                  AWS Certifications
                </h3>
              </div>
              <p className="font-mono text-xs text-muted-foreground">
                Foundational Track — Officially Issued by Amazon Web Services
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {certifications.map((cert) => (
                <div
                  key={cert.code}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-xl border border-border bg-card/70 p-6 backdrop-blur-sm transition-all duration-300 hover:border-primary/50 hover:bg-card/90 hover:shadow-xl hover:shadow-primary/5 sm:p-7"
                >
                  {/* Ambient subtle glow */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-16 -top-16 size-48 rounded-full bg-primary/10 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
                  />

                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div className="relative flex size-20 shrink-0 items-center justify-center sm:size-24">
                        <div
                          aria-hidden="true"
                          className="absolute inset-1 rounded-full bg-primary/15 blur-lg transition-transform duration-300 group-hover:scale-125"
                        />
                        <Image
                          src={cert.badgeImage}
                          alt={`${cert.name} Badge`}
                          width={96}
                          height={96}
                          className="relative size-full object-contain drop-shadow-[0_4px_20px_rgba(255,153,0,0.2)] transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>

                      <div className="flex flex-col items-end gap-1.5 text-right">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] font-medium tracking-wider text-emerald-400 uppercase">
                          <span className="size-1.5 rounded-full bg-emerald-400" />
                          verified
                        </span>
                        <span className="font-mono text-[11px] text-muted-foreground">
                          {cert.code}
                        </span>
                      </div>
                    </div>

                    <div className="mt-5">
                      <span className="font-mono text-[10px] tracking-widest text-primary uppercase">
                        {cert.level} Level
                      </span>
                      <h4 className="mt-1 text-lg font-semibold tracking-tight text-foreground sm:text-xl">
                        {cert.name}
                      </h4>
                      <p className="mt-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                        {cert.summary}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border/70 pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {cert.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-sm border border-border/80 bg-muted/40 px-2 py-0.5 font-mono text-[10px] text-muted-foreground"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>

                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-[11px] text-muted-foreground transition-colors hover:text-primary"
                    >
                      <span>credly</span>
                      <ExternalLink className="size-3" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
