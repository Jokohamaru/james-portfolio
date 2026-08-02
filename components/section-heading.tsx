import { Reveal } from '@/components/reveal'

type Props = {
  index: string
  title: string
  description?: string
}

export function SectionHeading({ index, title, description }: Props) {
  return (
    <Reveal className="mb-10 md:mb-14">
      <div className="flex items-center gap-3 font-mono text-[11px] tracking-widest text-primary uppercase">
        <span>{index}</span>
        <span className="h-px w-12 bg-primary/40" />
        <span className="text-muted-foreground">{title}</span>
      </div>
      {description ? (
        <p className="mt-4 max-w-2xl text-2xl leading-tight font-semibold tracking-tight text-balance sm:text-3xl">
          {description}
        </p>
      ) : null}
    </Reveal>
  )
}
