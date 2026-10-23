type SectionHeadingProps = {
  title: string
  /** A short fact about the section, e.g. "4 projects". */
  meta: string
  as?: "h1" | "h2"
}

const SectionHeading = ({ title, meta, as: Heading = "h2" }: SectionHeadingProps) => {
  return (
    <div className="mb-10 flex flex-wrap items-end justify-between gap-x-6 gap-y-2 border-b-[3px] border-foreground pb-3 sm:mb-14">
      <Heading className="font-display text-6xl font-black uppercase leading-[0.85] sm:text-8xl">{title}</Heading>
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">{meta}</p>
    </div>
  )
}

export default SectionHeading
