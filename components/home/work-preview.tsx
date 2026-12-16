import { PORTFOLIO_ITEMS } from '@/lib/site'
import { ButtonLink } from '@/components/button-link'
import { PortfolioCard } from '@/components/portfolio-card'
import { SectionHeading } from '@/components/sections'

export function WorkPreview() {
  const picks = [PORTFOLIO_ITEMS[0], PORTFOLIO_ITEMS[3], PORTFOLIO_ITEMS[1]]
  return (
    <section className="px-5 pt-20 md:px-8 md:pt-28">
      <div className="mx-auto flex max-w-7xl flex-col gap-12">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Our work"
            title="Creative Ideas. Stories in the Spotlight."
            intro="A glimpse of the creative direction we bring. These are sample designs created to illustrate our style, not completed client campaigns."
          />
          <ButtonLink href="/our-work" variant="outline" className="self-start md:self-auto">
            Explore Our Work
          </ButtonLink>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {picks.map((item, i) => (
            <PortfolioCard key={item.title} item={{ ...item, shape: 'tall' }} className={i === 1 ? 'lg:translate-y-10' : undefined} />
          ))}
        </div>
      </div>
    </section>
  )
}
