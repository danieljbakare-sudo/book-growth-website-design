import Image from 'next/image'
import { Play } from 'lucide-react'
import { ButtonLink } from '@/components/button-link'
import { DISCOVERY_CHAT_HREF } from '@/lib/site'
import { cn } from '@/lib/utils'

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = 'left',
  tone = 'dark',
  as: Tag = 'h2',
}: {
  eyebrow?: string
  title: string
  intro?: React.ReactNode
  align?: 'left' | 'center'
  tone?: 'dark' | 'light'
  as?: 'h1' | 'h2'
}) {
  return (
    <div className={cn('flex max-w-2xl flex-col gap-4', align === 'center' && 'mx-auto items-center text-center')}>
      {eyebrow && <p className={cn('eyebrow', tone === 'dark' ? 'text-mauve' : 'text-rose')}>{eyebrow}</p>}
      <Tag
        className={cn(
          'text-balance font-serif text-4xl leading-tight md:text-5xl',
          tone === 'dark' ? 'text-primary' : 'text-primary-foreground',
        )}
      >
        {title}
      </Tag>
      {intro && (
        <p
          className={cn(
            'text-pretty text-lg leading-relaxed',
            tone === 'dark' ? 'text-foreground/80' : 'text-primary-foreground/80',
          )}
        >
          {intro}
        </p>
      )}
    </div>
  )
}

export function PageHero({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
}: {
  eyebrow: string
  title: string
  description: string
  image: string
  imageAlt: string
}) {
  return (
    <section className="relative overflow-hidden bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-7xl items-stretch md:grid-cols-2">
        <div className="flex flex-col justify-center gap-6 px-5 py-16 md:px-8 md:py-24 motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-700">
          <p className="eyebrow text-rose">{eyebrow}</p>
          <h1 className="text-balance font-serif text-4xl leading-[1.08] md:text-6xl">{title}</h1>
          <p className="max-w-lg text-pretty text-lg leading-relaxed text-primary-foreground/85">{description}</p>
        </div>
        <div className="relative min-h-64 md:min-h-full">
          <Image src={image} alt={imageAlt} fill priority sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
        </div>
      </div>
    </section>
  )
}

export function CtaBand({
  title,
  text,
  buttonLabel = 'Book a Free Discovery Chat',
  href = DISCOVERY_CHAT_HREF,
}: {
  title: string
  text: string
  buttonLabel?: string
  href?: string
}) {
  return (
    <section className="px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-6 rounded-lg border border-primary/15 bg-secondary px-6 py-14 text-center md:px-16 md:py-20">
        <span aria-hidden className="h-px w-16 bg-rose" />
        <h2 className="text-balance font-serif text-3xl leading-tight text-primary md:text-5xl">{title}</h2>
        <p className="max-w-xl text-pretty text-lg leading-relaxed text-foreground/80">{text}</p>
        <ButtonLink href={href}>{buttonLabel}</ButtonLink>
      </div>
    </section>
  )
}

export function VideoPlaceholder({
  image,
  label,
  caption = 'Trailer coming soon. An actual video will be added here later.',
  className,
  size = 'lg',
}: {
  image: string
  label: string
  caption?: string
  className?: string
  size?: 'lg' | 'sm'
}) {
  return (
    <figure className={cn('group relative overflow-hidden rounded-lg bg-foreground', className)}>
      <div className="relative aspect-video">
        <Image
          src={image}
          alt=""
          fill
          sizes={size === 'lg' ? '(min-width: 1024px) 60vw, 100vw' : '(min-width: 768px) 33vw, 100vw'}
          className="object-cover opacity-80 transition-transform duration-700 group-hover:scale-[1.02]"
        />
        <div className="absolute inset-0 flex items-center justify-center" aria-hidden>
          <span
            className={cn(
              'flex items-center justify-center rounded-full border border-primary-foreground/60 bg-primary/70 text-primary-foreground backdrop-blur-sm',
              size === 'lg' ? 'size-20' : 'size-14',
            )}
          >
            <Play className={size === 'lg' ? 'size-7' : 'size-5'} />
          </span>
        </div>
        <span className="absolute left-3 top-3 rounded-sm bg-background/90 px-2.5 py-1 text-xs font-medium text-primary">
          Video placeholder
        </span>
      </div>
      <figcaption className="flex flex-col gap-1 bg-primary px-5 py-4 text-primary-foreground">
        <span className="font-serif text-lg">{label}</span>
        <span className="text-sm text-primary-foreground/75">{caption}</span>
      </figcaption>
    </figure>
  )
}
