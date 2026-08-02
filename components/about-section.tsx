import { Award, Coins, FileCode2, Layers } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { TiltCard } from '@/components/tilt-card'

const values = [
  {
    icon: Award,
    title: 'AWS Certified — SAA-C03',
    meta: 'target: Q3',
    body: 'Studying the Solutions Architect Associate track: VPC design, IAM boundaries, RDS failover, and the shared responsibility model.',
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
      </div>
    </section>
  )
}
