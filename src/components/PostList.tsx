import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { Blogs } from "velite/content"
import { formatDate } from "@/lib/utils"

type PostListProps = {
  posts: typeof Blogs
  titleAs?: "h2" | "h3"
}

const PostList = ({ posts, titleAs: Title = "h3" }: PostListProps) => {
  if (posts.length === 0) {
    return <p className="text-muted-foreground">No posts yet. The first one is on its way.</p>
  }

  return (
    <ul className="divide-y divide-border border-y border-border">
      {posts.map((post) => (
        <li key={post.slug}>
          <Link
            href={`/${post.slug}`}
            className="group grid gap-2 py-7 sm:grid-cols-[10rem_1fr_auto] sm:items-baseline sm:gap-8"
          >
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
              <time dateTime={post.date} className="block">{formatDate(post.date)}</time>
              <span className="mt-1 block">{post.metadata.readingTime} min read</span>
            </p>
            <div>
              <Title className="text-balance font-display text-3xl font-extrabold uppercase leading-none transition-colors group-hover:text-primary sm:text-4xl">
                {post.title}
              </Title>
              {post.description && (
                <p className="mt-3 line-clamp-2 max-w-2xl text-muted-foreground">{post.description}</p>
              )}
              {post.tags && post.tags.length > 0 && (
                <ul className="mt-4 flex flex-wrap gap-2" aria-label="Tags">
                  {post.tags.map((tag) => (
                    <li key={tag} className="rounded-full bg-accent px-3 py-1 font-mono text-[11px] uppercase tracking-wider">{tag}</li>
                  ))}
                </ul>
              )}
            </div>
            <ArrowUpRight className="hidden size-6 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 sm:block" />
          </Link>
        </li>
      ))}
    </ul>
  )
}

export default PostList
