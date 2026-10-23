"use client"

import dynamic from "next/dynamic"
import { GiscusProps } from "./giscus";
import { useState, useRef } from "react";
import useIntersectionObserver from "@/context/hooks/use-observer";
import siteMetadata from "@/config/site-metadata";
import { GiscusConfig } from "@/types/types";
import { Button } from "../ui/button";

export type CommentsConfig = GiscusConfig

export interface CommentsProps {
    commentsConfig: CommentsConfig
}

// Dynamically import the Giscus Component from "./giscus"
const GiscusComponent = dynamic<GiscusProps>(
    () => {
        return import("./giscus").then((mod) => mod.GiscusContainer)
    },
    {
        ssr: false
    }
)

const Comments = () => {
    const [loadComments, setLoadComments] = useState<boolean>(false)
    const ref = useRef<HTMLDivElement | null>(null)

    // Tracks the intersection of a DOM element with its containing element or the viewport
    // using the Intersection Observer API. Frozen once visible so the comments stay mounted.
    const entry = useIntersectionObserver(ref, { freezeOnceVisible: true })
    // Load comments once the section has been scrolled into view or the button was clicked
    const showComments = loadComments || !!entry?.isIntersecting
    const commentsConfig = siteMetadata.giscusConfig

    return (
        <div
        className='py-6 text-center space-y-2 mt-8'
        id="comment"
        ref={ref}>
            {!showComments && (
                <Button variant='default' onClick={() => setLoadComments(true)}>Load Comments</Button>
            )}
            {showComments && 
            <>
                <GiscusComponent {...commentsConfig} />
            </>
            }
        </div>
    )
};

export default Comments