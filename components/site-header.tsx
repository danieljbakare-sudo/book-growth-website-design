'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { DISCOVERY_CHAT_HREF, NAV_LINKS } from '@/lib/site'
import { buttonStyles } from '@/components/button-link'
import { Wordmark } from '@/components/wordmark'
import { cn } from '@/lib/utils'

export function SiteHeader() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/85">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-4 md:px-8">
        <Link href="/" aria-label="Book Growth home" className="text-primary" onClick={() => setOpen(false)}>
          <Wordmark className="text-xl md:text-2xl" />
        </Link>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {NAV_LINKS.map((link) => {
              const active = pathname === link.href
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'relative py-1 text-sm text-foreground transition-colors hover:text-primary',
                      'after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-primary after:transition-transform hover:after:scale-x-100',
                      active && 'text-primary after:scale-x-100',
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <Link href={DISCOVERY_CHAT_HREF} className={cn(buttonStyles.primary, 'hidden px-5 py-2.5 sm:inline-flex')}>
            Book a Free Discovery Chat
          </Link>
          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-md text-primary hover:bg-secondary lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
            <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="border-t border-border bg-background lg:hidden motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-top-2"
        >
          <ul className="mx-auto flex max-w-7xl flex-col px-5 py-4">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={pathname === link.href ? 'page' : undefined}
                  onClick={() => setOpen(false)}
                  className={cn(
                    'block border-b border-border py-4 font-serif text-2xl text-foreground',
                    pathname === link.href && 'text-primary',
                  )}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="pt-5">
              <Link
                href={DISCOVERY_CHAT_HREF}
                onClick={() => setOpen(false)}
                className={cn(buttonStyles.primary, 'w-full')}
              >
                Book a Free Discovery Chat
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  )
}
