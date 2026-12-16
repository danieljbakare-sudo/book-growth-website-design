import type { Metadata } from 'next'
import Image from 'next/image'
import { ImageIcon } from 'lucide-react'
import { CtaBand, PageHero, SectionHeading } from '@/components/sections'

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Meet Book Growth, the book marketing and book promotion brand founded by Linda Merill to help authors connect their books with the right readers.',
}

const PRINCIPLES = [
  { title: 'Every book has a different audience.', text: 'We start by understanding who your book is truly for.' },
  { title: 'Every author has different goals.', text: 'Visibility, readership, a launch, a backlist revival: your aims shape the plan.' },
  { title: "Marketing should reflect the book's genre, identity, and readers.", text: 'A thriller and a memoir deserve very different voices.' },
  { title: 'Creative presentation should work alongside strategic promotion.', text: 'Beautiful ideas are most powerful when they have direction.' },
  { title: 'Campaigns should be considered, adaptable, and tailored.', text: 'Each project is approached individually and refined as it grows.' },
]

const AUDIENCE = [
  'First-time authors',
  'Self-published authors',
  'Traditionally published authors',
  'Fiction authors',
  'Nonfiction authors',
  'Debut authors',
  'Established authors looking to reach new readers',
]

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Book Growth"
        title="Every Great Story Deserves the Chance to Grow."
        description="We help authors turn their creative work into books that connect with readers through thoughtful, strategic, and creative marketing."
        image="/images/about-heart-book.png"
        imageAlt="Pages of an open book folded gently into the shape of a heart"
      />

      <section className="px-5 py-20 md:px-8 md:py-28">
        <div className="mx-auto max-w-3xl">
          <p className="eyebrow mb-4 text-mauve">Our story</p>
          <h2 className="mb-10 text-balance font-serif text-4xl leading-tight text-primary md:text-5xl">
            The Story Behind Book Growth
          </h2>
          <div className="flex flex-col gap-6 text-lg leading-relaxed text-foreground/85">
            <p className="font-serif text-2xl leading-snug text-foreground first-letter:float-left first-letter:mr-3 first-letter:font-serif first-letter:text-7xl first-letter:leading-[0.85] first-letter:text-primary md:text-3xl">
              Book Growth was founded by Linda Merill with a simple belief: publishing a book is only the beginning of its journey.
            </p>
            <p>
              Every book has a story worth sharing, but reaching the right readers takes more than simply making a book available.
              It takes thoughtful positioning, creative presentation, strategic promotion, and a clear understanding of the audience
              a book is meant to reach.
            </p>
            <p>Book Growth was created to help authors navigate that journey with a more considered approach to book marketing.</p>
            <p>
              We bring together creative ideas and strategic promotional methods to help authors build visibility, strengthen their
              presence, and connect their work with potential readers.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-secondary px-5 py-20 md:px-8 md:py-28">
        <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2 md:gap-20">
          <div
            role="img"
            aria-label="Placeholder for founder photograph of Linda Merill"
            className="flex aspect-[4/5] flex-col items-center justify-center gap-3 rounded-lg border-2 border-dashed border-mauve/50 bg-background text-center text-mauve"
          >
            <ImageIcon className="size-10" strokeWidth={1.25} aria-hidden />
            <span className="eyebrow">Founder photograph</span>
            <span className="max-w-56 text-sm">Placeholder: an authentic portrait of Linda will be added here.</span>
          </div>
          <div className="flex flex-col gap-6">
            <p className="eyebrow text-mauve">Meet the Founder</p>
            <h2 className="font-serif text-5xl text-primary md:text-6xl">Linda Merill</h2>
            <p className="text-sm font-medium uppercase tracking-widest text-foreground/70">Founder, Book Growth</p>
            <p className="text-lg leading-relaxed text-foreground/85">
              Linda founded Book Growth on the belief that publishing is only the beginning of a book&apos;s journey, and that every
              author deserves a considered, creative, and strategic partner in helping their work reach readers.
            </p>
          </div>
        </div>
      </section>

      <section className="px-5 py-20 md:px-8 md:py-28">
        <div className="mx-auto flex max-w-7xl flex-col gap-14">
          <SectionHeading eyebrow="Our approach" title="A Thoughtful Approach to Every Book" />
          <ol className="grid gap-px overflow-hidden rounded-lg border border-primary/10 bg-primary/10 md:grid-cols-2 lg:grid-cols-5">
            {PRINCIPLES.map((p) => (
              <li key={p.title} className="flex flex-col gap-3 bg-background p-7">
                <h3 className="font-serif text-xl leading-snug text-primary">{p.title}</h3>
                <p className="leading-relaxed text-foreground/75">{p.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="px-5 md:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 overflow-hidden rounded-lg bg-primary text-primary-foreground lg:grid-cols-2">
          <div className="flex flex-col gap-8 p-8 md:p-14">
            <SectionHeading tone="light" eyebrow="Who we work with" title="Made for Authors." />
            <ul className="flex flex-wrap gap-3">
              {AUDIENCE.map((a) => (
                <li key={a} className="rounded-full border border-primary-foreground/30 px-4 py-2 text-sm">
                  {a}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative min-h-72">
            <Image
              src="/images/writing-desk.png"
              alt="An author's desk with an open notebook, fountain pen and stacked books"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="px-5 py-20 md:px-8 md:py-28">
        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2">
          {[
            {
              label: 'Our Mission',
              text: 'To help authors increase the visibility of their books through thoughtful marketing, creative promotion, and strategic audience connection.',
            },
            {
              label: 'Our Vision',
              text: 'To help more meaningful stories find their readers and build lasting connections through the power of books.',
            },
          ].map((m) => (
            <div key={m.label} className="flex flex-col gap-5 border-t-2 border-primary pt-8">
              <h2 className="eyebrow text-mauve">{m.label}</h2>
              <p className="text-pretty font-serif text-2xl leading-snug text-primary md:text-3xl">{m.text}</p>
            </div>
          ))}
        </div>
      </section>

      <CtaBand
        title="Let's Talk About Your Book."
        text="Tell us where your book is today and where you'd like it to go. We'd love to explore it with you."
      />
    </>
  )
}
