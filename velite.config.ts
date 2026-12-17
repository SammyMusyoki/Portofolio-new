import { defineCollection, defineConfig, s } from "velite"
import rehypeSlug from "rehype-slug";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import remarkGfm from "remark-gfm";

const computedFields = <T extends { slug: string}>(data: T) => ({
    ...data,
    slugAsParams: data.slug.split("/").slice(1).join("/"),
});

const Blogs = defineCollection({
    name: "Blog",
    pattern: "blog/**/*.mdx",
    schema: s.object({
        slug: s.path(),
        title: s.string().max(150),
        description: s.string().max(1500).optional(),
        date: s.isodate(),
        published: s.boolean().default(true),
        tags: s.array(s.string()).optional(),
        metadata: s.metadata(),
        toc: s.toc(),
        body: s.mdx()
    })
    .transform(computedFields)
});
const About = defineCollection({
    name: "About",
    pattern: "about/**/*.mdx",
    schema: s.object({
        body: s.mdx()
    }),
    single: true
});

export default defineConfig({
    root: 'src/content',
    output: {
        data: ".velite",
        assets: 'public/static',
        base: '/static/',
        name: "[name]-[hash:6].[ext]",
        clean: true,
    },
    collections: { Blogs, About },
    mdx: {
        rehypePlugins: [
            rehypeSlug,
            [rehypePrettyCode, {theme: 'github-dark'}],
            [
                rehypeAutolinkHeadings,
                {
                    behavior: 'wrap',
                    properties: {
                        className: ["subheading-anchor"],
                        ariaLabel: "Link to section"
                    },
                },
            ],
        ],
        remarkPlugins: [remarkGfm]
    },
});