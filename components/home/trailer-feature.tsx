import { ButtonLink } from '@/components/button-link'
import { SectionHeading, VideoPlaceholder } from '@/components/sections'

export function TrailerFeature() {
  return (
    <section className="bg-primary px-5 py-20 text-primary-foreground md:px-8 md:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-12">
        <div className="flex flex-col gap-8 lg:col-span-5">
          <SectionHeading
            tone="light"
            eyebrow="Cinematic book trailers"
            title="Turn Your Book Into a Visual Experience."
            intro="A compelling book deserves a visual story. We develop cinematic promotional concepts that bring a book's atmosphere, themes, and personality to life through engaging visual storytelling."
          />
          <ButtonLink href="/services#cinematic-book-trailers" variant="ivory" className="self-start">
            About Book Trailers
          </ButtonLink>
        </div>
        <VideoPlaceholder
          className="lg:col-span-7"
          image="/images/cinematic-trailer.png"
          label="Cinematic Book Trailer Concept"
        />
      </div>
    </section>
  )
}
