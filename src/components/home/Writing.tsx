import Link from "next/link"
import { Blogs } from "velite/content"
import { sortBlogs } from "@/lib/utils"
import PostList from "@/components/PostList"
import SectionHeading from "./SectionHeading"

const Writing = () => {
  const posts = sortBlogs(Blogs.filter((blog) => blog.published))

  return (
    <section id="writing" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32">
      <SectionHeading title="Writing" meta={`${posts.length} ${posts.length === 1 ? "post" : "posts"}`} />
      <PostList posts={posts.slice(0, 3)} />
      <Link href="/blog" className="mt-8 inline-block font-semibold underline-offset-4 hover:underline">
        All writing →
      </Link>
    </section>
  )
}

export default Writing
