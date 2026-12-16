import type { Metadata } from 'next'
import { Mail } from 'lucide-react'
import { CONTACT_EMAIL, SOCIAL_LINKS } from '@/lib/site'
import { EnquiryForm } from '@/components/enquiry-form'
import { SocialLink } from '@/components/social-link'
import { CtaBand, PageHero } from '@/components/sections'

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Book a free discovery chat with Book Growth. Tell us about your book and explore tailored book marketing, book promotion and cinematic book trailer support.',
}

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's Talk About Your Book."
        description="Whether you're preparing for a launch, looking to improve your book's visibility, or exploring creative ways to reach new readers, we'd love to hear about your project."
        image="/images/writing-desk.png"
        imageAlt="A writing desk with notebook, pen and books ready for a conversation"
      />

      <section id="enquiry" className="scroll-mt-20 px-5 py-20 md:px-8 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-12">
          <div className="flex flex-col gap-10 lg:col-span-4">
            <div className="flex flex-col gap-4">
              <p className="eyebrow text-mauve">Get in touch</p>
              <h2 className="font-serif text-3xl leading-tight text-primary md:text-4xl">Book a Free Discovery Chat</h2>
              <p className="leading-relaxed text-foreground/80">
                Share a few details using the enquiry form and we&apos;ll reply by email to arrange a conversation about your book.
              </p>
            </div>
            <ul className="flex flex-col gap-5 border-t border-border pt-8">
              <li className="flex flex-col gap-1">
                <span className="eyebrow text-mauve">Email</span>
                <a href={`mailto:${CONTACT_EMAIL}`} className="inline-flex items-center gap-3 text-lg text-primary underline-offset-4 hover:underline">
                  <Mail className="size-4" aria-hidden />
                  {CONTACT_EMAIL}
                </a>
              </li>
              <li className="flex flex-col gap-1">
                <span className="eyebrow text-mauve">WhatsApp</span>
                <SocialLink network="whatsapp" className="text-foreground/80" />
              </li>
              {SOCIAL_LINKS.facebook && (
                <li className="flex flex-col gap-1">
                  <span className="eyebrow text-mauve">Facebook</span>
                  <SocialLink network="facebook" className="text-foreground/80" />
                </li>
              )}
            </ul>
          </div>

          <div className="rounded-lg bg-secondary p-6 md:p-10 lg:col-span-8">
            <h2 className="mb-2 font-serif text-2xl text-primary">Enquire About Your Book</h2>
            <p className="mb-8 text-sm text-muted-foreground">Fields marked * are required.</p>
            <EnquiryForm />
          </div>
        </div>
      </section>

      <section className="bg-primary px-5 py-20 text-primary-foreground md:px-8 md:py-24">
        <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-2 md:items-center md:gap-16">
          <h2 className="text-balance font-serif text-4xl leading-tight md:text-5xl">Marketing That Fits Your Book.</h2>
          <p className="text-lg leading-relaxed text-primary-foreground/85">
            Every author and every book has different needs. We do not offer fixed public packages or one-size-fits-all pricing.
            Instead, we discuss your goals, understand your project, and recommend a tailored approach.
          </p>
        </div>
      </section>

      <CtaBand
        title="Your Next Chapter Starts With a Conversation."
        text="Tell us about your book and let's explore what could help it reach more readers."
        href="#enquiry"
      />
    </>
  )
}
