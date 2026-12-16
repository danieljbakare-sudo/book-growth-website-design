import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { SERVICES } from '@/lib/site'
import { ButtonLink } from '@/components/button-link'
import { SectionHeading } from '@/components/sections'

export function ServicesPreview() {
  const trailers = SERVICES.find((s) => s.slug === 'cinematic-book-trailers')!
  const others = SERVICES.filter((s) => s.slug !== trailers.slug)

  return (
    <section className="bg-secondary px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto flex max-w-7xl flex-col gap-14">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="What we do"
            title="Thoughtful Marketing. Meaningful Growth."
            intro="Seven focused services, each shaped around your book, its readers, and your goals as an author."
          />
          <ButtonLink href="/services" variant="outline" className="self-start md:self-auto">
            Explore All Services
          </ButtonLink>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          <Link
            href={`/services#${trailers.slug}`}
            className="group relative flex min-h-80 flex-col justify-end overflow-hidden rounded-lg bg-primary p-7 text-primary-foreground md:col-span-2 lg:row-span-2"
          >
            <Image
              src={trailers.image}
              alt=""
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover opacity-60 transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <div className="relative flex flex-col gap-3">
              <span className="eyebrow text-rose">Signature service</span>
              <h3 className="font-serif text-3xl md:text-4xl">{trailers.title}</h3>
              <p className="max-w-md leading-relaxed text-primary-foreground/90">{trailers.short}</p>
              <span className="mt-2 inline-flex items-center gap-2 text-sm font-medium">
                Discover trailers <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
              </span>
            </div>
          </Link>

          {others.map((s) => (
            <Link
              key={s.slug}
              href={`/services#${s.slug}`}
              className="group flex flex-col gap-4 rounded-lg border border-primary/10 bg-background p-6 transition-shadow duration-300 hover:shadow-[0_12px_30px_-18px_rgba(74,23,43,0.45)]"
            >
              <div className="flex items-start justify-between">
                <s.icon className="size-6 text-primary" strokeWidth={1.5} aria-hidden />
                <ArrowUpRight className="size-4 text-mauve transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
              </div>
              <h3 className="font-serif text-xl leading-snug text-primary">{s.title}</h3>
              <p className="text-sm leading-relaxed text-foreground/75">{s.short}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
