import type { Metadata } from 'next'
import { Info } from 'lucide-react'
import { PORTFOLIO_CATEGORIES, PORTFOLIO_ITEMS } from '@/lib/site'
import { PortfolioCard } from '@/components/portfolio-card'
import { CtaBand, SectionHeading, VideoPlaceholder } from '@/components/sections'

export const metadata: Metadata = {
  title: 'Our Work',
  description:
    'Sample book promotion graphics, social media creatives, book advertising concepts, book launch visuals and cinematic book trailer concepts from Book Growth.',
}

const TRAILERS = [
  { image: '/images/cinematic-trailer.png', label: 'Cinematic Book Trailer Concept' },
  { image: '/images/sample-trailer-forest.png', label: 'Promotional Video Sample' },
  { image: '/images/sample-trailer-letters.png', label: 'Book Launch Trailer Placeholder' },
]

export default function OurWorkPage() {
  return (
    <>
      <section className="px-5 pb-12 pt-16 md:px-8 md:pt-24">
        <div className="mx-auto flex max-w-7xl flex-col gap-10">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <h1 className="text-balance font-serif text-5xl leading-[1.05] text-primary md:text-7xl lg:col-span-8">
              Creative Work That Brings Stories to Life.
            </h1>
            <p className="text-pretty text-lg leading-relaxed text-foreground/80 lg:col-span-4">
              Explore a selection of visual concepts and promotional design examples inspired by the world of books, authors, and
              storytelling.
            </p>
          </div>
          <p className="flex items-start gap-3 rounded-md border border-primary/15 bg-secondary px-5 py-4 text-sm leading-relaxed text-primary">
            <Info className="mt-0.5 size-4 shrink-0" aria-hidden />
            Everything shown here is a sample design or concept placeholder created to illustrate our creative direction. None of
            it represents completed client work.
          </p>
          <ul className="flex flex-wrap gap-2" aria-label="Portfolio categories">
            {PORTFOLIO_CATEGORIES.map((c) => (
              <li key={c} className="rounded-full border border-primary/20 px-4 py-1.5 text-sm text-primary">
                {c}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-label="Sample design gallery" className="px-5 pb-20 md:px-8 md:pb-28">
        <div className="mx-auto max-w-7xl columns-1 gap-6 sm:columns-2 lg:columns-3 [&>*]:mb-8">
          {PORTFOLIO_ITEMS.map((item) => (
            <PortfolioCard key={item.title} item={item} />
          ))}
        </div>
      </section>

      <section id="trailers" className="scroll-mt-20 bg-primary px-5 py-20 text-primary-foreground md:px-8 md:py-28">
        <div className="mx-auto flex max-w-7xl flex-col gap-12">
          <SectionHeading
            tone="light"
            eyebrow="Cinematic trailers"
            title="Stories, in Motion."
            intro="These frames are visual placeholders. Real trailer videos will be added here once they are available."
          />
          <div className="grid gap-6 md:grid-cols-3">
            {TRAILERS.map((t) => (
              <VideoPlaceholder key={t.label} image={t.image} label={t.label} caption="Visual placeholder, video coming soon." size="sm" />
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Have a Story You Want the World to Discover?"
        text="Share your book with us and let's imagine how it could be presented to readers."
        buttonLabel="Let's Talk About Your Book"
        href="/contact#enquiry"
      />
    </>
  )
}
