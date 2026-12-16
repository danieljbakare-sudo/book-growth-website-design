import Image from 'next/image'

export function HomeIntro() {
  return (
    <section className="px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-12 lg:gap-20">
        <div className="relative lg:col-span-5">
          <div className="relative aspect-[4/5] overflow-hidden rounded-lg">
            <Image
              src="/images/reading-nook.png"
              alt="A book open in a warm reading nook beside a soft blanket"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
          <p className="absolute -bottom-6 right-4 max-w-56 rounded-md bg-primary px-5 py-4 font-serif text-lg italic leading-snug text-primary-foreground shadow-lg md:-right-8">
            Your story deserves more than publication.
          </p>
        </div>

        <div className="flex flex-col gap-6 lg:col-span-7">
          <p className="eyebrow text-mauve">Founded by Linda Merill</p>
          <h2 className="text-balance font-serif text-4xl leading-tight text-primary md:text-5xl">
            Helping Great Books Find Their Readers.
          </h2>
          <p className="font-serif text-2xl leading-snug text-foreground md:text-3xl">
            At Book Growth, we believe every great book deserves to be discovered, remembered, and read.
          </p>
          <div className="grid gap-5 leading-relaxed text-foreground/80 md:grid-cols-2 md:gap-8">
            <p>
              Founded by Linda Merill, Book Growth is a dedicated book marketing and promotion brand helping authors transform
              their stories into books that capture attention and find their place in the market.
            </p>
            <p>
              We combine creative storytelling, strategic marketing, targeted advertising, and cinematic book trailers to help
              authors build visibility, connect with the right readers, and grow their readership.
            </p>
            <p className="md:col-span-2">
              Whether you&apos;re launching your debut novel or looking to take an established book to a wider audience, we
              create thoughtful promotional strategies that give your work the attention it deserves.
            </p>
          </div>
          <p className="border-l-2 border-rose pl-5 font-serif text-xl italic text-primary">
            Your story deserves more than publication. It deserves growth.
          </p>
        </div>
      </div>
    </section>
  )
}
