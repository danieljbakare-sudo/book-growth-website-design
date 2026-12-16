import { SectionHeading } from '@/components/sections'

const POINTS = [
  { title: 'Tailored marketing strategies', text: 'Plans shaped around your book rather than a one-size-fits-all formula.' },
  { title: 'Creative storytelling', text: "Promotion that reflects your book's voice, atmosphere, and themes." },
  { title: 'Audience-focused promotion', text: 'Attention directed toward the readers most likely to love your work.' },
  { title: 'Thoughtful campaign planning', text: 'Considered timelines and activities that fit your goals and stage.' },
  { title: 'Multiple promotional channels', text: 'Marketplaces, advertising, social media, outreach and video, working together.' },
  { title: 'A strong understanding of book marketing', text: 'An approach grounded in how books are discovered, chosen, and shared.' },
]

export function WhyBookGrowth() {
  return (
    <section className="px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <SectionHeading
              eyebrow="Why Book Growth"
              title="More Than Promotion. A Strategy for Your Story."
              intro="Every book arrives with its own audience, identity, goals, and promotional opportunities. We take the time to understand yours before recommending a path forward."
            />
          </div>
        </div>
        <ul className="grid gap-x-10 sm:grid-cols-2 lg:col-span-7">
          {POINTS.map((p) => (
            <li key={p.title} className="flex flex-col gap-2 border-t border-primary/15 py-7">
              <span aria-hidden className="size-2 rounded-full bg-rose" />
              <h3 className="font-serif text-xl text-primary">{p.title}</h3>
              <p className="leading-relaxed text-foreground/75">{p.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
