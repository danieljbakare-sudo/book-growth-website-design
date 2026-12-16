import Image from 'next/image'
import type { PortfolioItem } from '@/lib/site'
import { cn } from '@/lib/utils'

const aspect = {
  tall: 'aspect-[3/4]',
  square: 'aspect-square',
  wide: 'aspect-[4/3]',
}

export function PortfolioCard({ item, className }: { item: PortfolioItem; className?: string }) {
  const isConcept = item.category.startsWith('Cinematic')
  return (
    <figure className={cn('group flex break-inside-avoid flex-col gap-3', className)}>
      <div className={cn('relative overflow-hidden rounded-lg bg-secondary', aspect[item.shape])}>
        <Image
          src={item.image}
          alt={item.alt}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
        />
        <span className="absolute left-3 top-3 rounded-sm bg-background/90 px-2.5 py-1 text-xs font-medium text-primary">
          {isConcept ? 'Concept Placeholder' : 'Sample Design'}
        </span>
      </div>
      <figcaption className="flex flex-col gap-0.5">
        <span className="eyebrow text-mauve">{item.category}</span>
        <span className="font-serif text-lg text-primary">{item.title}</span>
      </figcaption>
    </figure>
  )
}
