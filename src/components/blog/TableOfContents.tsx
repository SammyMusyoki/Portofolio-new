import { Blogs } from "velite/content"

type TocEntries = (typeof Blogs)[number]["toc"]

const TocList = ({ entries, depth = 0 }: { entries: TocEntries; depth?: number }) => (
  <ul className={depth > 0 ? "mt-2 space-y-2 border-l border-border pl-3" : "space-y-3"}>
    {entries.map((entry) => (
      <li key={entry.url}>
        <a
          href={entry.url}
          className="block text-sm leading-snug text-muted-foreground transition-colors hover:text-foreground"
        >
          {entry.title}
        </a>
        {entry.items.length > 0 && depth < 1 && <TocList entries={entry.items} depth={depth + 1} />}
      </li>
    ))}
  </ul>
)

const TableOfContents = ({ toc }: { toc: TocEntries }) => {
  if (toc.length < 2) return null

  return (
    <nav aria-label="On this page" className="sticky top-24">
      <p className="mb-4 font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">On this page</p>
      <TocList entries={toc} />
    </nav>
  )
}

export default TableOfContents
