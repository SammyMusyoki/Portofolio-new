import { profile } from "@/content/profile"
import SectionHeading from "./SectionHeading"
import Reveal from "./Reveal"

const Stack = () => {
  const { stack } = profile
  const toolCount = stack.reduce((total, group) => total + group.items.length, 0)

  return (
    <section id="stack" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32">
      <SectionHeading title="Stack" meta={`${toolCount} tools · ${stack.length} areas`} />
      <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        {stack.map((group, i) => (
          <Reveal key={group.label} delay={i * 0.08}>
            <h3 className="mb-4 border-b border-border pb-2 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
              {group.label}
            </h3>
            <ul className="space-y-1">
              {group.items.map((item) => (
                <li key={item} className="font-display text-4xl font-extrabold uppercase leading-tight sm:text-5xl lg:text-4xl xl:text-5xl">
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

export default Stack
