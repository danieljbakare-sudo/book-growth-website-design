import Link from 'next/link'
import { Mail } from 'lucide-react'
import { CONTACT_EMAIL, NAV_LINKS, SERVICES, SOCIAL_LINKS } from '@/lib/site'
import { Wordmark } from '@/components/wordmark'
import { SocialLink } from '@/components/social-link'

export function SiteFooter() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-12 md:px-8">
        <div className="flex flex-col gap-5 md:col-span-4">
          <Link href="/" aria-label="Book Growth home">
            <Wordmark className="text-3xl" />
          </Link>
          <p className="max-w-xs leading-relaxed text-primary-foreground/80">
            Helping authors grow their visibility, connect with readers, and give their stories the attention they deserve.
          </p>
        </div>

        <nav aria-label="Footer" className="md:col-span-2">
          <h2 className="eyebrow mb-5 text-rose">Explore</h2>
          <ul className="flex flex-col gap-3 text-sm">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-primary-foreground/85 hover:text-primary-foreground hover:underline">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-3">
          <h2 className="eyebrow mb-5 text-rose">Services</h2>
          <ul className="flex flex-col gap-3 text-sm">
            {SERVICES.map((s) => (
              <li key={s.slug}>
                <Link href={`/services#${s.slug}`} className="text-primary-foreground/85 hover:text-primary-foreground hover:underline">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-3">
          <h2 className="eyebrow mb-5 text-rose">Get in touch</h2>
          <ul className="flex flex-col gap-4 text-sm text-primary-foreground/85">
            <li>
              <a href={`mailto:${CONTACT_EMAIL}`} className="inline-flex items-center gap-3 hover:text-primary-foreground hover:underline">
                <Mail className="size-4" aria-hidden />
                {CONTACT_EMAIL}
              </a>
            </li>
            <li>
              <SocialLink network="whatsapp" />
            </li>
            {SOCIAL_LINKS.facebook && (
              <li>
                <SocialLink network="facebook" />
              </li>
            )}
          </ul>
        </div>
      </div>
      <div className="border-t border-primary-foreground/15">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-6 text-xs text-primary-foreground/70 md:flex-row md:justify-between md:px-8">
          <p>
            &copy; {new Date().getFullYear()} Book Growth. All rights reserved.
          </p>
          <p>Book marketing &amp; promotion for authors.</p>
        </div>
      </div>
    </footer>
  )
}
