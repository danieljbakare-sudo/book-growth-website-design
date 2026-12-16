import Link from 'next/link'
import { cn } from '@/lib/utils'

const base =
  'inline-flex items-center justify-center gap-2 rounded-md px-6 py-3 text-sm font-medium tracking-wide transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-3'

export const buttonStyles = {
  primary: cn(base, 'bg-primary text-primary-foreground hover:bg-primary/90'),
  ivory: cn(base, 'bg-background text-primary hover:bg-secondary'),
  outline: cn(base, 'border border-primary/30 text-primary hover:border-primary hover:bg-secondary'),
  outlineLight: cn(
    base,
    'border border-primary-foreground/40 text-primary-foreground hover:border-primary-foreground hover:bg-primary-foreground/10',
  ),
}

type Variant = keyof typeof buttonStyles

export function ButtonLink({
  href,
  variant = 'primary',
  className,
  children,
}: {
  href: string
  variant?: Variant
  className?: string
  children: React.ReactNode
}) {
  const isExternal = href.startsWith('mailto:') || href.startsWith('http')
  if (isExternal) {
    return (
      <a href={href} className={cn(buttonStyles[variant], className)}>
        {children}
      </a>
    )
  }
  return (
    <Link href={href} className={cn(buttonStyles[variant], className)}>
      {children}
    </Link>
  )
}
