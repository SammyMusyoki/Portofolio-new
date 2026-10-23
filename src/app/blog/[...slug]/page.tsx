import { Mdx } from '@/components/Mdx';
import Link from 'next/link';
import React from 'react'
import { Blogs } from 'velite/content';
import { notFound } from "next/navigation";
import { formatDate } from '@/lib/utils';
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
  return (
    <div className='mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-20'>
        <Link href="/blog" className='font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground hover:text-foreground'>
            ← All writing
        </Link>
        <article className="mt-10">
            <header className='mb-12 border-b-[3px] border-foreground pb-8'>
                <time dateTime={blog.date} className='font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground'>
                    {formatDate(blog.date)}
                </time>
                <h1 className='mt-4 font-display text-5xl font-black uppercase leading-[0.9] sm:text-7xl'>{blog.title}</h1>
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
        <Comments />
    </div>
  );
}

export default Page
