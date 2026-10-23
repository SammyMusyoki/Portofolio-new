import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import { profile, type Project } from "@/content/profile"
import { cn } from "@/lib/utils"
import SectionHeading from "./SectionHeading"
import Reveal from "./Reveal"

// Stand-in cover for projects without a screenshot: the name on an LED destination board.
const DestinationBoard = ({ name }: { name: string }) => (
  <div className="absolute inset-0 grid place-items-center bg-ink p-6">
    <span className="led text-center font-mono text-[clamp(1.5rem,4vw,2.75rem)] font-extrabold uppercase leading-tight tracking-[0.12em] text-signal transition-transform duration-500 group-hover:scale-105">
      {name}
    </span>
  </div>
)

const ProjectCard = ({ project }: { project: Project }) => (
  <article
    className={cn(
      "group flex h-full flex-col overflow-hidden rounded-2xl border-2 border-border bg-card transition-[transform,box-shadow,border-color] duration-200 hover:-translate-x-1 hover:-translate-y-1 hover:border-foreground hover:shadow-[8px_8px_0_0_var(--hot)]",
      project.featured && "lg:grid lg:grid-cols-[1fr_1.1fr]"
    )}
  >
    <div className={cn("relative aspect-[16/10] overflow-hidden", project.featured && "lg:aspect-auto")}>
      {project.image ? (
        <Image
          src={project.image}
          alt={`Screenshot of ${project.name}`}
          fill
          sizes={project.featured ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 768px) 50vw, 100vw"}
          className="object-cover object-top"
        />
      ) : (
        <DestinationBoard name={project.name} />
      )}
    </div>
    <div className={cn("flex flex-1 flex-col gap-4 p-6 sm:p-8", project.featured && "lg:p-10")}>
      <p className="flex justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
        <span>{project.role}</span>
        {project.year && <span className="shrink-0">{project.year}</span>}
      </p>
      <h3
        className={cn(
          "font-display font-black uppercase leading-none",
          project.featured ? "text-5xl sm:text-6xl" : "text-4xl sm:text-5xl"
        )}
      >
        {project.name}
      </h3>
      <p className="text-muted-foreground">{project.summary}</p>
      {project.highlights && (
        <ul className="space-y-2.5">
          {project.highlights.map((highlight) => (
            <li key={highlight} className="flex gap-3">
              <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-slab dark:bg-primary" />
              {highlight}
            </li>
          ))}
        </ul>
      )}
      <ul className="flex flex-wrap gap-2">
        {project.stack.map((item) => (
          <li key={item} className="rounded-full bg-accent px-3 py-1 font-mono text-[11px] uppercase tracking-wider">
            {item}
          </li>
        ))}
      </ul>
      {(project.liveUrl || project.repoUrl) && (
        <div className="mt-auto flex gap-5 pt-2 text-sm font-semibold">
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 underline-offset-4 hover:underline">
              Visit site <ArrowUpRight className="size-4" />
            </a>
          )}
          {project.repoUrl && (
            <a href={project.repoUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 underline-offset-4 hover:underline">
              View code <ArrowUpRight className="size-4" />
            </a>
          )}
        </div>
      )}
    </div>
  </article>
)

const Work = () => {
  const { projects } = profile

  return (
    <section id="work" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32">
      <SectionHeading title="Work" meta={`${projects.length} projects`} />
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project, i) => (
          <Reveal
            key={project.name}
            className={cn(project.featured && "md:col-span-2")}
            delay={project.featured ? 0 : (i % 2) * 0.08}
          >
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>
    </section>
  )
}

export default Work
