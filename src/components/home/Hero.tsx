"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { profile } from "@/content/profile"

const ease = [0.22, 1, 0.36, 1] as const
const tickerItems = profile.stack.flatMap((group) => group.items)

const Hero = () => {
  return (
    <section aria-labelledby="hero-title" className="px-3 pt-3 sm:px-4 sm:pt-4">
      <div className="relative mx-auto flex min-h-[calc(100svh-5rem)] max-w-7xl flex-col overflow-hidden rounded-[2rem] bg-slab text-white sm:min-h-[min(calc(100svh-5.5rem),880px)]">
        {/* Cut-out portrait, framed at the image's own 1145:1374 ratio so the edge fades land on the cropped shoulders. */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease, delay: 0.25 }}
          className="hero-portrait pointer-events-none absolute right-0 top-24 aspect-[1145/1374] h-[40%] sm:top-auto sm:bottom-12 sm:h-[62%] lg:h-[78%]"
        >
          <Image
            src={profile.avatar}
            alt="Illustrated portrait of Sammy Musyoki"
            fill
            priority
            sizes="(min-width: 1024px) 40vw, (min-width: 640px) 50vw, 70vw"
            className="object-cover"
          />
        </motion.div>

        {/* Matatu route board */}
        <motion.div
          initial={{ opacity: 0, rotate: -16, y: -24 }}
          animate={{ opacity: 1, rotate: -4, y: 0 }}
          transition={{ type: "spring", stiffness: 220, damping: 14, delay: 0.8 }}
          className="absolute left-5 top-6 z-20 sm:left-auto sm:right-[38%] sm:top-14 lg:right-[36%]"
        >
          <div className="rounded-lg border-4 border-ink bg-signal px-4 py-2.5 text-ink shadow-[6px_6px_0_0_var(--ink)]">
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.25em]">Route 254</p>
            <p className="font-display text-2xl font-black uppercase leading-none sm:text-3xl">
              Nairobi → Production
            </p>
          </div>
        </motion.div>

        <div className="relative z-10 mt-auto px-6 pb-8 pt-40 sm:px-10 sm:pb-10 lg:px-14">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-white/85"
          >
            <span className="size-2 rounded-full bg-go shadow-[0_0_0_4px_rgb(22_196_127/0.3)]" />
            {profile.availability}
          </motion.p>

          <h1
            id="hero-title"
            className="mt-4 font-display text-[clamp(4.75rem,19vw,14rem)] font-black uppercase leading-[0.8] tracking-[-0.01em]"
          >
            {profile.name.split(" ").map((word, i) => (
              <span key={word} className="block overflow-hidden pb-[0.05em]">
                <motion.span
                  className="block"
                  initial={{ y: "105%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 0.9, ease, delay: 0.1 + i * 0.12 }}
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.45 }}
          >
            <p className="mt-6 max-w-md text-base text-white/90 sm:text-lg">{profile.pitch}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#work"
                className="inline-flex h-12 items-center rounded-full bg-signal px-6 font-semibold text-ink transition-transform hover:-translate-y-0.5"
              >
                View my work
              </a>
              <a
                href="#contact"
                className="inline-flex h-12 items-center rounded-full border-2 border-white/70 px-6 font-semibold transition-colors hover:bg-white hover:text-slab"
              >
                Start a conversation
              </a>
            </div>
          </motion.div>
        </div>

        {/* LED destination board listing the stack; the Stack section repeats it for screen readers. */}
        <div aria-hidden className="relative z-10 overflow-hidden bg-ink py-3">
          <div className="flex w-max animate-marquee">
            {[0, 1].map((copy) => (
              <ul key={copy} className="flex shrink-0">
                {tickerItems.map((item) => (
                  <li
                    key={item}
                    className="led whitespace-nowrap px-6 font-mono text-sm font-extrabold uppercase tracking-[0.2em] text-signal"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
