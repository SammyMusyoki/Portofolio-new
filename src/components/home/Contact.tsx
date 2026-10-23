"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog"
import ContactModal from "@/components/Modals/contactModal"
import SocialIcon from "@/components/SocialIcon"
import { profile } from "@/content/profile"

const Contact = () => {
  const [open, setOpen] = useState(false)

  return (
    <section id="contact" aria-labelledby="contact-title" className="px-3 pb-3 sm:px-4 sm:pb-4">
      <div className="mx-auto max-w-7xl rounded-[2rem] bg-signal px-6 py-16 text-ink sm:px-10 sm:py-24 lg:px-14">
        <p className="font-mono text-xs font-bold uppercase tracking-[0.25em]">Contact</p>
        <h2
          id="contact-title"
          className="mt-4 max-w-5xl font-display text-[clamp(3.5rem,11vw,9rem)] font-black uppercase leading-[0.82]"
        >
          Let&apos;s build what&apos;s next.
        </h2>
        <p className="mt-6 max-w-xl text-lg">
          Planning a new platform, scaling a product, or looking for a full-stack engineer to join your team?
          Tell me what you&apos;re building and where I can help.
        </p>
        <a
          href={`mailto:${profile.email}`}
          className="mt-10 inline-block break-all font-display text-[clamp(1.75rem,5.5vw,4rem)] font-extrabold leading-tight underline decoration-[5px] underline-offset-[10px] transition-colors hover:decoration-hot"
        >
          {profile.email}
        </a>

        <div className="mt-12 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="inline-flex h-12 items-center rounded-full bg-ink px-6 font-semibold text-signal transition-transform hover:-translate-y-0.5"
          >
            Write a message
          </button>
          <a
            href={profile.cvUrl}
            download
            className="inline-flex h-12 items-center rounded-full border-2 border-ink px-6 font-semibold transition-colors hover:bg-ink hover:text-signal"
          >
            Download CV
          </a>
          <ul className="flex gap-2 sm:ml-auto">
            {profile.socials.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="grid size-12 place-items-center rounded-full border-2 border-ink transition-colors hover:bg-ink hover:text-signal"
                >
                  <SocialIcon label={social.label} className="size-5" />
                  <span className="sr-only">{social.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent aria-describedby={undefined} className="w-[calc(100%-2rem)] max-w-xl gap-0 overflow-hidden rounded-xl border-2 border-foreground p-0">
          <DialogTitle className="sr-only">Send Sammy a message</DialogTitle>
          <ContactModal onClose={() => setOpen(false)} />
        </DialogContent>
      </Dialog>
    </section>
  )
}

export default Contact
