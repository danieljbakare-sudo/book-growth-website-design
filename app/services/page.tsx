import type { Metadata } from 'next'
import Image from 'next/image'
import { Check } from 'lucide-react'
import { SERVICES } from '@/lib/site'
import { ButtonLink } from '@/components/button-link'
import { CtaBand, PageHero, VideoPlaceholder } from '@/components/sections'

export const metadata: Metadata = {
  title: 'Our Services',
  description:
    'Book launch campaigns, Amazon book marketing, book advertising, social media book promotion, reviews and reader outreach, author branding and cinematic book trailers.',
}

export default function ServicesPage() {
  const trailers = SERVICES[6]
  const core = SERVICES.slice(0, 6)

  return (
    <>
      <PageHero
        eyebrow="Our services"
        title="Seven Ways to Help Your Book Grow."
        description="Focused book marketing and promotion services, each tailored to your book's genre, audience, and goals."
        image="/images/hero-books.png"
        imageAlt="An open book on a stack of hardbacks in a library"
      />

      <nav aria-label="Services" className="border-b border-border bg-background">
        <ul className="mx-auto flex max-w-7xl gap-6 overflow-x-auto px-5 py-4 text-sm md:px-8">
          {SERVICES.map((s, i) => (
            <li key={s.slug} className="shrink-0">
              <a href={`#${s.slug}`} className="text-foreground/75 hover:text-primary">
                <span className="mr-1.5 text-mauve">{String(i + 1).padStart(2, '0')}</span>
                {s.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <section className="px-5 py-20 md:px-8 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-2 lg:grid-cols-3">
          {core.map((s, i) => (
            <article
              key={s.slug}
              id={s.slug}
              className="group flex scroll-mt-28 flex-col overflow-hidden rounded-lg border border-primary/10 bg-background transition-shadow duration-300 hover:shadow-[0_18px_40px_-24px_rgba(74,23,43,0.5)]"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-secondary">
                <Image
                  src={s.image}
                  alt={s.imageAlt}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-1 flex-col gap-5 p-7">
                <div className="flex items-center gap-3">
                  <s.icon className="size-5 text-primary" strokeWidth={1.5} aria-hidden />
                  <span className="eyebrow text-mauve">Service {String(i + 1).padStart(2, '0')}</span>
                </div>
                <h2 className="font-serif text-2xl leading-snug text-primary">{s.title}</h2>
                <p className="leading-relaxed text-foreground/80">{s.description}</p>
                <ul className="flex flex-col gap-2 border-t border-border pt-5 text-sm">
                  {s.includes.map((item) => (
                    <li key={item} className="flex gap-2.5 leading-relaxed text-foreground/80">
                      <Check className="mt-1 size-3.5 shrink-0 text-mauve" aria-hidden />
                      {item}
                    </li>
                  ))}
                </ul>
                {s.note && <p className="mt-auto rounded-md bg-secondary px-4 py-3 text-xs leading-relaxed text-primary">{s.note}</p>}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id={trailers.slug} className="scroll-mt-20 bg-primary px-5 py-20 text-primary-foreground md:px-8 md:py-28">
        <div className="mx-auto flex max-w-7xl flex-col gap-12">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="flex flex-col gap-5 lg:col-span-7">
              <div className="flex items-center gap-3">
                <trailers.icon className="size-5 text-rose" strokeWidth={1.5} aria-hidden />
                <span className="eyebrow text-rose">Service 07 &middot; Signature service</span>
              </div>
              <h2 className="text-balance font-serif text-4xl leading-tight md:text-6xl">{trailers.title}</h2>
              <p className="max-w-xl text-lg leading-relaxed text-primary-foreground/85">{trailers.description}</p>
            </div>
            <ul className="grid gap-x-6 gap-y-3 text-sm sm:grid-cols-2 lg:col-span-5">
              {trailers.includes.map((item) => (
                <li key={item} className="flex gap-2.5 border-t border-primary-foreground/20 pt-3">
                  <Check className="mt-0.5 size-3.5 shrink-0 text-rose" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <VideoPlaceholder image={trailers.image} label="Cinematic Book Trailer Concept" />
          <ButtonLink href="/our-work#trailers" variant="ivory" className="self-start">
            View Trailer Concepts
          </ButtonLink>
        </div>
      </section>

      <CtaBand
        title="Let's Find the Right Strategy for Your Book."
        text="Every book has different needs. Tell us about yours, and let's explore a promotional approach that makes sense for your goals."
      />
    </>
  )
}
