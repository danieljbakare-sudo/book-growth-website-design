import type { Metadata } from 'next'
import { HomeHero } from '@/components/home/home-hero'
import { HomeIntro } from '@/components/home/home-intro'
import { ServicesPreview } from '@/components/home/services-preview'
import { WhyBookGrowth } from '@/components/home/why-book-growth'
import { TrailerFeature } from '@/components/home/trailer-feature'
import { WorkPreview } from '@/components/home/work-preview'
import { CtaBand } from '@/components/sections'

export const metadata: Metadata = {
  title: { absolute: 'Book Growth | Book Marketing, Book Promotion & Cinematic Book Trailers' },
  description:
    'Book marketing and book promotion for authors. Book launch campaigns, Amazon book marketing, book advertising, social media book promotion, author branding and cinematic book trailers.',
}

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <HomeIntro />
      <ServicesPreview />
      <WhyBookGrowth />
      <TrailerFeature />
      <WorkPreview />
      <CtaBand
        title="Ready to Give Your Book the Attention It Deserves?"
        text="Let's talk about your book, your audience, and the opportunities to help it grow."
      />
    </>
  )
}
