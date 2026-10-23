import { profile } from "@/content/profile"
import SectionHeading from "./SectionHeading"
import Reveal from "./Reveal"

// The career drawn as a matatu route: newest stop first, the line running back to where it started.
const Experience = () => {
  const { experience } = profile

  return (
    <section id="experience" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32">
      <SectionHeading title="Experience" meta={`${experience.length} stops so far`} />
      <ol className="relative max-w-4xl before:absolute before:bottom-3 before:left-[10px] before:top-3 before:w-1 before:rounded-full before:bg-slab sm:before:left-[calc(10rem+10px)]">
        {experience.map((role, i) => (
          <li key={`${role.org}-${i}`} className="relative pb-14 pl-12 sm:pl-[12.5rem]">
            <span
              aria-hidden
              className="absolute left-0 top-1 size-6 rounded-full border-4 border-slab bg-signal sm:left-[10rem]"
            />
            <Reveal>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground sm:absolute sm:left-0 sm:top-1.5 sm:w-36 sm:text-right">
                {role.start} – {role.end}
              </p>
              <h3 className="mt-2 font-display text-4xl font-black uppercase leading-none sm:mt-0 sm:text-5xl">
                {role.title}
              </h3>
              <p className="mt-1 text-lg font-semibold text-primary">{role.org}</p>
              <ul className="mt-4 max-w-2xl list-disc space-y-2 pl-5 text-muted-foreground marker:text-slab">
                {role.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            </Reveal>
          </li>
        ))}
        <li className="relative pl-12 sm:pl-[12.5rem]">
          <span
            aria-hidden
            className="absolute left-0 top-1 size-6 rounded-full border-4 border-dashed border-slab bg-background sm:left-[10rem]"
          />
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground sm:absolute sm:left-0 sm:top-1.5 sm:w-36 sm:text-right">
            Next stop
          </p>
          <a
            href="#contact"
            className="mt-2 inline-block font-display text-4xl font-black uppercase leading-none underline decoration-hot decoration-4 underline-offset-8 sm:mt-0 sm:text-5xl"
          >
            Your team →
          </a>
        </li>
      </ol>
    </section>
  )
}

export default Experience
