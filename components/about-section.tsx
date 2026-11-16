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
                  className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-border bg-card/75 p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:bg-card/95 hover:shadow-2xl hover:shadow-primary/10 sm:p-8"
                >
                  {/* Ambient top-center glow */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute left-1/2 -top-20 size-64 -translate-x-1/2 rounded-full bg-primary/15 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
                  />

                  <div>
                    {/* Header: Status & Code */}
                    <div className="flex items-center justify-between border-b border-border/60 pb-4">
                      <span className="font-mono text-[10px] tracking-widest text-primary uppercase">
                        {cert.level} Level
                      </span>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[11px] text-muted-foreground">
                          {cert.code}
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] font-medium tracking-wider text-emerald-400 uppercase">
                          <span className="size-1.5 rounded-full bg-emerald-400" />
                          verified
                        </span>
                      </div>
                    </div>

                    {/* Centered Large Badge Showcase */}
                    <div className="relative my-7 flex flex-col items-center justify-center">
                      <div
                        aria-hidden="true"
                        className="absolute size-44 rounded-full bg-primary/20 blur-2xl transition-all duration-500 group-hover:scale-125 group-hover:bg-primary/30"
                      />
                      <div className="relative size-40 sm:size-48">
                        <Image
                          src={cert.badgeImage}
                          alt={`${cert.name} Badge`}
                          width={192}
                          height={192}
                          priority
                          className="relative size-full object-contain drop-shadow-[0_10px_30px_rgba(255,153,0,0.35)] transition-transform duration-500 ease-out group-hover:scale-110"
                        />
                      </div>
                    </div>

                    {/* Title & Description */}
                    <div className="text-center sm:text-left">
                      <h4 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                        {cert.name}
                      </h4>
                      <p className="mt-2.5 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                        {cert.summary}
                      </p>
                    </div>
                  </div>

                  {/* Footer: Skills & Credly Link */}
                  <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-border/70 pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {cert.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-md border border-border/80 bg-muted/50 px-2.5 py-1 font-mono text-[11px] text-muted-foreground transition-colors group-hover:border-primary/30 group-hover:text-foreground"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>

                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md border border-primary/30 bg-primary/10 px-3 py-1.5 font-mono text-xs font-medium text-primary transition-all duration-200 hover:border-primary hover:bg-primary hover:text-primary-foreground"
                    >
                      <span>verify on credly</span>
                      <ExternalLink className="size-3.5" />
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
