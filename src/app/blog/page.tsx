import { Metadata } from 'next'
import { Blogs } from "velite/content"
import { sortBlogs } from '@/lib/utils';
import PostList from '@/components/PostList';
import SectionHeading from '@/components/home/SectionHeading';

export const metadata: Metadata = {
  title: "Writing",
  description: "Notes from building web and mobile products: Next.js, Django, Go and React Native.",
};

const Page = () => {
  const posts = sortBlogs(Blogs.filter((blog) => blog.published));

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24">
      <SectionHeading as="h1" title="Psalms" meta={`Writing · ${posts.length} ${posts.length === 1 ? "post" : "posts"}`} />
      <p className="mb-12 max-w-2xl text-lg text-muted-foreground">
        Notes from building web and mobile products: what worked, what broke and what I&apos;d do differently.
      </p>
      <PostList posts={posts} titleAs="h2" />
    </div>
  );
}

export default Page
