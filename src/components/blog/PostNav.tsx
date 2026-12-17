import Link from "next/link"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { Blogs } from "velite/content"

type Post = (typeof Blogs)[number]

/** Links to the next-newer and next-older published posts. */
const PostNav = ({ newer, older }: { newer?: Post; older?: Post }) => {
  if (!newer && !older) return null

  return (
    <nav aria-label="More writing" className="mt-16 grid gap-4 border-t-[3px] border-foreground pt-8 sm:grid-cols-2">
      {older ? (
        <Link href={`/${older.slug}`} className="group rounded-xl border border-border p-5 transition-colors hover:border-foreground">
          <span className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
            <ArrowLeft className="size-3 transition-transform group-hover:-translate-x-1" /> Older
          </span>
          <span className="mt-2 block font-display text-2xl font-extrabold uppercase leading-none group-hover:text-primary">
            {older.title}
          </span>
        </Link>
      ) : <span className="hidden sm:block" />}
      {newer && (
        <Link href={`/${newer.slug}`} className="group rounded-xl border border-border p-5 text-right transition-colors hover:border-foreground">
          <span className="flex items-center justify-end gap-2 font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
            Newer <ArrowRight className="size-3 transition-transform group-hover:translate-x-1" />
          </span>
          <span className="mt-2 block font-display text-2xl font-extrabold uppercase leading-none group-hover:text-primary">
            {newer.title}
          </span>
        </Link>
      )}
    </nav>
  )
}

export default PostNav
