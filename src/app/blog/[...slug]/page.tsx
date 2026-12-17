import { Mdx } from '@/components/Mdx';
import Link from 'next/link';
import React from 'react'
import { Blogs } from 'velite/content';
import { notFound } from "next/navigation";
import { cn, formatDate, sortBlogs } from '@/lib/utils';
import TableOfContents from '@/components/blog/TableOfContents';
import PostNav from '@/components/blog/PostNav';
import { IPageParams, IPageProps } from '@/types/types';
import { siteMetadata } from '@/config/site-metadata';
import { Metadata } from 'next';
import Comments from '@/components/comments';

async function getPostFromParams(params: IPageProps['params']) {
    const slug = (await params)?.slug?.join("/");
    const blog = Blogs.find((blog) => blog.slugAsParams === slug);

    return blog
}

export async function generateStaticParams(): Promise<IPageParams[]> {
    return Blogs.map((blog) => ({ slug: blog.slugAsParams.split("/")}))
}

export async function generateMetadata ({ params }: IPageProps): Promise<Metadata> {
    const blog = await getPostFromParams(params);

    if (!blog) {
        return {}
    };

    const ogSearchParams = new URLSearchParams()
    ogSearchParams.set("title", blog.title);

    return {
        title: blog.title,
        description: blog.description,
        authors: { name: siteMetadata.author },
        openGraph: {
            title: blog.title,
            description: blog.description,
            type: "article",
            url: blog.slug,
            images: [
                {
                    url: `/api/og?${ogSearchParams.toString()}`,
                    width: 1200,
                    height: 630,
                    alt: blog.title
                },
            ],
        },
        twitter: {
            card: "summary_large_image",
            title: blog.title,
            description: blog.description,
            images: [`/api/og?${ogSearchParams.toString()}`]
        }
    }
}

const Page = async ({params}: IPageProps) => {

    const blog = await getPostFromParams(params);

    if (!blog || !blog.published) {
        notFound()
    }

    const posts = sortBlogs(Blogs.filter((post) => post.published));
    const index = posts.findIndex((post) => post.slug === blog.slug);
    const newer = index > 0 ? posts[index - 1] : undefined;
    const older = index >= 0 && index < posts.length - 1 ? posts[index + 1] : undefined;
    const longTitle = blog.title.length > 40;

  return (
    <div className='mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-20 xl:grid xl:max-w-6xl xl:grid-cols-[minmax(0,48rem)_14rem] xl:justify-between xl:gap-16'>
      <div className='min-w-0'>
        <Link href="/blog" className='font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground hover:text-foreground'>
            ← All writing
        </Link>
        <article className="mt-10">
            <header className='mb-12 border-b-[3px] border-foreground pb-8'>
                <p className='font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground'>
                    <time dateTime={blog.date}>{formatDate(blog.date)}</time>
                    <span aria-hidden> · </span>
                    {blog.metadata.readingTime} min read
                </p>
                <h1 className={cn(
                    'mt-4 text-balance font-display font-black uppercase leading-[0.9]',
                    longTitle ? 'text-4xl sm:text-6xl' : 'text-5xl sm:text-7xl'
                )}>{blog.title}</h1>
                {blog.tags && (
                    <ul className='mt-6 flex flex-wrap gap-2'>
                        {blog.tags.map((tag) => (
                            <li key={tag} className='rounded-full bg-accent px-3 py-1 font-mono text-[11px] uppercase tracking-wider'>{tag}</li>
                        ))}
                    </ul>
                )}
            </header>
            <Mdx code={blog.body}/>
        </article>
        <PostNav newer={newer} older={older} />
        <Comments />
      </div>
      <aside className='hidden xl:block'>
        <TableOfContents toc={blog.toc} />
      </aside>
    </div>
  );
}

export default Page
