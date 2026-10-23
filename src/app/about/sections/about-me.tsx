import Link from 'next/link'
import Image from "next/image"
import { About } from 'velite/content'
import { Mdx } from '@/components/Mdx'
import SectionHeading from '@/components/home/SectionHeading'
import { profile } from '@/content/profile'

export const AboutMe = () => {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24">
        <SectionHeading as="h1" title="About" meta={profile.location} />
        <div className="grid gap-12 lg:grid-cols-[1fr_minmax(0,26rem)] lg:gap-16">
          <div className="order-2 lg:order-1">
            <Mdx code={About.body} />
            <div className="mt-10 flex flex-wrap gap-3">
              <a
                href={profile.cvUrl}
                download
                className="inline-flex h-12 items-center rounded-full bg-foreground px-6 font-semibold text-background transition-transform hover:-translate-y-0.5"
              >
                Download CV
              </a>
              <Link
                href="/#contact"
                className="inline-flex h-12 items-center rounded-full border-2 border-foreground px-6 font-semibold transition-colors hover:bg-foreground hover:text-background"
              >
                Get in touch
              </Link>
            </div>
          </div>
          <div className="relative order-1 mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-[2rem] bg-slab lg:order-2 lg:max-w-none">
            <Image
              src={profile.avatar}
              alt="Illustrated portrait of Sammy Musyoki"
              fill
              priority
              sizes="(min-width: 1024px) 26rem, 24rem"
              className="object-contain object-bottom"
            />
          </div>
        </div>
      </div>
    );
}
