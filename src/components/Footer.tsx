import React from 'react'
import Link from 'next/link'
import { siteMetadata } from '@/config/site-metadata'

const Footer = () => {
  return (
    <footer className='mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-8 font-mono text-xs uppercase tracking-widest text-muted-foreground sm:px-6'>
      <p>© {new Date().getFullYear()} Sammy Musyoki · Nairobi</p>
      <Link target='_blank' href={siteMetadata.siteRepo} className='hover:text-foreground'>
        Source on GitHub ↗
      </Link>
    </footer>
  )
}

export default Footer
