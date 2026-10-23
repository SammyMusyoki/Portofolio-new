import React from "react";
import { cn } from "@/lib/utils";
import Image from "next/image";
import * as runtime from "react/jsx-runtime"

const components = {
    h1: ({ className, ...props}: React.HTMLAttributes<HTMLHeadingElement>) => (
        <h1
        className={cn('mt-12 scroll-m-24 font-display text-5xl font-black uppercase leading-none',
            className
        )}
        {...props}
        />
    ),
    h2: ({ className, ...props}: React.HTMLAttributes<HTMLHeadingElement>) => (
        <h2
        className={cn('mt-14 scroll-m-24 font-display text-4xl font-extrabold uppercase leading-none first:mt-0 sm:text-5xl',
            className
        )}
        {...props}
        />
    ),
    h3: ({ className, ...props}: React.HTMLAttributes<HTMLHeadingElement>) => (
        <h3
        className={cn('mt-10 scroll-m-24 text-2xl font-semibold tracking-tight',
            className
        )}
        {...props}
        />
    ),
    h4: ({ className, ...props}: React.HTMLAttributes<HTMLHeadingElement>) => (
        <h4
        className={cn('mt-8 scroll-m-24 text-xl font-semibold tracking-tight',
            className
        )}
        {...props}
        />
    ),
    h5: ({ className, ...props}: React.HTMLAttributes<HTMLHeadingElement>) => (
        <h5
        className={cn('mt-8 scroll-m-24 text-lg font-semibold tracking-tight',
            className
        )}
        {...props}
        />
    ),
    h6: ({ className, ...props}: React.HTMLAttributes<HTMLHeadingElement>) => (
        <h6
        className={cn('mt-8 scroll-m-24 text-base font-semibold tracking-tight',
            className
        )}
        {...props}
        />
    ),
    a: ({className, ...props }: React.AnchorHTMLAttributes<HTMLAnchorElement>) => (
        <a
        className={cn('font-medium text-primary underline decoration-2 underline-offset-4 hover:decoration-hot', className)}
        {...props}
        />
    ),
    p: ({className, ...props }: React.HTMLAttributes<HTMLParagraphElement>) => (
        <p
        className={cn('text-lg leading-8 not-first:mt-6', className)}
        {...props}
        />
    ),
    ul: ({className, ...props }: React.HTMLAttributes<HTMLUListElement>) => (
        <ul
        className={cn('my-6 ml-6 list-disc text-lg marker:text-slab', className)}
        {...props}
        />
    ),
    ol: ({className, ...props }: React.HTMLAttributes<HTMLOListElement>) => (
        <ol
        className={cn('my-6 ml-6 list-decimal text-lg marker:font-mono marker:text-sm marker:text-muted-foreground', className)}
        {...props}
        />
    ),
    li: ({className, ...props }: React.HTMLAttributes<HTMLLIElement>) => (
        <li
        className={cn('mt-3 leading-8', className)}
        {...props}
        />
    ),
    blockquote: ({ className, ...props}: React.BlockquoteHTMLAttributes<HTMLQuoteElement>) => (
        <blockquote
        className={cn('mt-8 border-l-4 border-slab pl-6 text-xl italic *:text-muted-foreground', className)}
        {...props}
        />
    ),
    img: ({ className, alt, ...props}: React.ImgHTMLAttributes<HTMLImageElement>) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
        className={cn('my-8 rounded-xl border', className)}
        alt={alt}
        {...props}
        />
    ),
    hr: ({...props}) => <hr className="my-10 border-t-2" {...props} />,
    table: ({ className, ...props}: React.HTMLAttributes<HTMLTableElement>) => (
        <div className="my-8 w-full overflow-y-auto">
            <table
            className={cn('w-full', className)}
            {...props}
            />
        </div>
    ),
    tr: ({ className, ...props}: React.HTMLAttributes<HTMLTableRowElement>) => (
        <tr
        className={cn('m-0 border-t p-0 even:bg-muted', className)}
        {...props}
        />
    ),
    th: ({ className, ...props}: React.ThHTMLAttributes<HTMLTableCellElement>) => (
        <th
        className={cn('border px-4 py-2 text-left font-bold [[align=center]]:text-center [[align=right]]:text-right', className)}
        {...props}
        />
    ),
    td: ({ className, ...props}: React.TdHTMLAttributes<HTMLTableCellElement>) => (
        <td
        className={cn('border px-4 py-2 text-left [[align=center]]:text-center [[align=right]]:text-right', className)}
        {...props}
        />
    ),
    pre: ({ className, ...props}: React.HTMLAttributes<HTMLPreElement>) => (
        <pre
        className={cn('mb-6 mt-8 overflow-x-auto rounded-xl border-2 border-ink bg-ink py-4 text-sm dark:border-border', className)}
        {...props}
        />
    ),
    code: ({ className, ...props }: React.HTMLAttributes<HTMLElement>) => (
        <code
        className={cn(
            'relative rounded bg-accent px-[0.35rem] py-[0.15rem] font-mono text-[0.85em] [pre_&]:bg-transparent [pre_&]:p-0 [pre_&]:text-[1em]',
            className
        )}
        {...props}
        />
    ),
    Image,
}

interface MdxProps {
    code : string;
}

const getMDXComponent = (code: string) => {
    const fn = new Function(code);
    return fn({...runtime}).default;
}

// Server component: it renders once per request, so building the MDX component here can't reset any state.
export function Mdx({code}: MdxProps) {
    const Component = getMDXComponent(code)

    return (
        <div className='mdx'>
            {/* eslint-disable-next-line react-hooks/static-components */}
            <Component components={components} />
        </div>
    )
}
