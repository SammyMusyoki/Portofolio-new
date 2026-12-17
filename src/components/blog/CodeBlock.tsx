"use client"

import React, { useRef, useState } from "react"
import { Check, Copy } from "lucide-react"
import { cn } from "@/lib/utils"

type CodeBlockProps = React.HTMLAttributes<HTMLPreElement> & {
  "data-language"?: string
}

const CodeBlock = ({ className, children, ...props }: CodeBlockProps) => {
  const preRef = useRef<HTMLPreElement>(null)
  const [copied, setCopied] = useState(false)
  const language = props["data-language"]

  const copy = async () => {
    const text = preRef.current?.textContent ?? ""
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Clipboard can be blocked (e.g. insecure context); the code stays selectable.
    }
  }

  return (
    <div className="group relative mb-6 mt-8">
      <div className="absolute right-3 top-3 z-10 flex items-center gap-2">
        {language && language !== "plaintext" && (
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/50">{language}</span>
        )}
        <button
          type="button"
          onClick={copy}
          aria-label={copied ? "Copied" : "Copy code"}
          className="flex items-center gap-1 rounded-md border border-white/15 bg-white/5 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-white/70 transition-colors hover:bg-white/15 hover:text-white focus-visible:outline-2 focus-visible:outline-signal"
        >
          {copied ? <Check className="size-3 text-go" /> : <Copy className="size-3" />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre
        ref={preRef}
        className={cn("overflow-x-auto rounded-xl border-2 border-ink bg-ink pb-4 pt-12 text-sm dark:border-border", className)}
        {...props}
      >
        {children}
      </pre>
    </div>
  )
}

export default CodeBlock
