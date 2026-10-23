import React from 'react'
import { AboutMe } from './sections/about-me'
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description:
    "Sammy Musyoki is a full-stack software engineer in Nairobi, building web, mobile and API products at Mdadda and SpotRentt.",
  keywords: ["Sammy Musyoki", "full-stack engineer", "Nairobi", "Next.js", "React Native", "FastAPI"],
};

const Page = () => {
  return (
    <div className='m-auto space-y-14'>
      <AboutMe />
    </div>
  )
}

export default Page
