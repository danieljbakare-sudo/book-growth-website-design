import Image from 'next/image'
import { ButtonLink } from '@/components/button-link'
import { DISCOVERY_CHAT_HREF } from '@/lib/site'

export function HomeHero() {
  return (
    <section className="bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-7xl md:grid-cols-12">
        <div className="flex flex-col justify-center gap-8 px-5 py-16 md:col-span-7 md:px-8 md:py-28 lg:pr-16">
          <p className="eyebrow text-rose motion-safe:animate-in motion-safe:fade-in motion-safe:duration-700">
            Book marketing &amp; promotion for authors
          </p>
          <h1 className="text-balance font-serif text-5xl leading-[1.02] md:text-7xl lg:text-8xl motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-6 motion-safe:duration-1000">
            Your Story Deserves to Be <em className="text-rose">Seen.</em>
          </h1>
          <p className="max-w-xl text-pretty text-lg leading-relaxed text-primary-foreground/85 motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:delay-200 motion-safe:fill-mode-both motion-safe:duration-1000">
            At Book Growth, we help authors bring their books into the spotlight through thoughtful marketing strategies,
            creative promotion, targeted advertising, and cinematic storytelling.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row motion-safe:animate-in motion-safe:fade-in motion-safe:delay-300 motion-safe:fill-mode-both motion-safe:duration-1000">
            <ButtonLink href={DISCOVERY_CHAT_HREF} variant="ivory">
              Book a Free Discovery Chat
            </ButtonLink>
            <ButtonLink href="/services" variant="outlineLight">
              Explore Our Services
            </ButtonLink>
          </div>
        </div>
        <div className="relative min-h-96 md:col-span-5 md:min-h-[38rem]">
          <Image
            src="/images/hero-books.png"
            alt="An open book resting on a stack of burgundy hardbacks in a quiet library"
            fill
            priority
            sizes="(min-width: 768px) 42vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  )
}
