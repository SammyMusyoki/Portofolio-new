import { siteMetadata } from "@/config/site-metadata";

// Everything the homepage says about Sammy lives in this file.
// Lines marked TODO still need a detail confirmed.

export type Project = {
  name: string;
  summary: string;
  /** Short proof points shown as a list on featured cards. */
  highlights?: string[];
  role: string;
  year?: string;
  stack: string[];
  liveUrl?: string;
  repoUrl?: string;
  /** Path under /public, e.g. "/projects/spotrentt.png" (16:10 works best). */
  image?: string;
  /** Featured projects span the full width of the grid. */
  featured?: boolean;
};

export type Role = {
  title: string;
  org: string;
  start: string;
  end: string;
  highlights: string[];
};

export type StackGroup = {
  label: string;
  items: string[];
};

export const profile = {
  name: "Sammy Musyoki",
  role: "Full-stack software engineer",
  location: "Nairobi, Kenya",
  // Cut-out portrait (transparent PNG) shown in the hero and on the About page.
  avatar: "/images/sammy-toon-avatar-slight-left-v3.png",
  availability: "Open to collaborations and full-time roles",
  pitch:
    "I design and build complete products, from the API to the app in your pocket. Full-stack engineer at Mdadda, and co-founder and CEO of SpotRentt, which I'm building end to end.",
  email: siteMetadata.email,
  // TODO(Sammy): add your CV as public/cv.pdf
  cvUrl: "/cv.pdf",
  socials: [
    { label: "GitHub", href: siteMetadata.github },
    { label: "LinkedIn", href: siteMetadata.linkedin },
    { label: "X", href: siteMetadata.twitter },
  ],

  projects: [
    {
      name: "Mdadda",
      summary:
        "A platform for hiring trusted, trained domestic workers in Kenya. Helpers certify through an in-app academy, then get matched with households through vetted placement agencies.",
      highlights: [
        "One FastAPI backend powering six web and mobile apps across nine user roles.",
        "A guided hiring workflow with live video interviews, AI-drafted contracts with e-signing, and M-Pesa and Paystack payouts.",
        "Machine-learning shortlists, and real-time messaging that keeps contact details on the platform.",
      ],
      role: "Software engineer, full stack",
      year: "2025 – Present",
      stack: ["FastAPI", "PostgreSQL", "Next.js", "Expo", "LiveKit", "M-Pesa"],
      liveUrl: "https://mdadda.com",
      featured: true,
    },
    {
      name: "SpotRentt",
      summary:
        "Rental search for Nairobi where every listing shows when it was last confirmed vacant, with dedicated apps for renters, landlords and movers. Now in early access.",
      highlights: [
        "Architected and built the whole platform: a FastAPI API, three Expo apps and two Next.js web apps.",
        "Map search on PostGIS and H3, with exact addresses unlocked through M-Pesa STK push.",
        "Passkey sign-in, rotating tokens and an edge-deployed landlord portal on Cloudflare.",
      ],
      role: "Co-founder & CEO",
      year: "2026 – Present",
      stack: ["FastAPI", "PostGIS", "Expo", "Next.js", "Cloudflare", "M-Pesa"],
      liveUrl: "https://spotrentt.com",
      featured: true,
    },
    {
      name: "Fibroid Embolization Kenya",
      summary:
        "A patient-education platform that helps Kenyan women understand uterine fibroids and their treatment options, built for the Fibroid Embolization Kenya initiative.",
      role: "Software developer",
      year: "2023 – 2024",
      stack: ["React", "TypeScript"],
      repoUrl: "https://github.com/SammyMusyoki/fibroid-embolization-kenya",
    },
    {
      name: "Happiness Beyond",
      summary:
        "A donations platform connecting rural communities with resources and supporters, with secure online giving through Stripe.",
      role: "Full-cycle developer",
      // TODO(Sammy): add the year and a live link if the site is still up.
      stack: ["Next.js", "TypeScript", "Stripe"],
    },
    {
      name: "Nativecn-ui",
      summary:
        "Open-source, copy-and-paste UI components for React Native apps. I designed and contributed the DropDown component.",
      role: "Open-source contributor",
      year: "2024",
      stack: ["React Native", "TypeScript"],
      liveUrl: "https://nativecn.mintlify.app",
      repoUrl: "https://github.com/Mobilecn-UI/nativecn-ui",
    },
    {
      name: "CodeWeavers Africa",
      summary:
        "A developer community platform. I built user registration and email verification in the Django REST API and migrated the frontend to Next.js.",
      role: "Open-source contributor",
      year: "2024",
      stack: ["Django REST", "Next.js", "TypeScript"],
      repoUrl: "https://github.com/CodeWeaversAfrica/React-Frontend",
    },
  ] satisfies Project[],

  // Newest first: the route runs from today back to where it started.
  experience: [
    {
      title: "Co-founder & CEO",
      org: "SpotRentt",
      start: "2026",
      end: "Present",
      highlights: [
        "Lead product and engineering for a rental platform built on verified vacancies.",
        "Designed the architecture and built every app myself, from the FastAPI backend to the renter, landlord and mover experiences.",
      ],
    },
    {
      title: "Software Engineer, Full Stack",
      org: "Mdadda",
      start: "2025",
      end: "Present",
      highlights: [
        "Build and run the platform end to end: the API, the household, agency and admin web apps, and two mobile apps.",
        "Own payments, real-time messaging, video interviews and the training academy.",
      ],
    },
    {
      title: "Software Developer",
      org: "Independent & open source",
      start: "2023",
      end: "2025",
      highlights: [
        "Delivered web platforms for a health initiative and a community non-profit.",
        "Contributed to Nativecn-ui and CodeWeavers Africa, and earned HackerRank's Software Engineer and Frontend Developer (React) certifications.",
      ],
    },
    {
      // TODO(Sammy): confirm the course name to show it here.
      title: "Student",
      org: "Kenyatta University",
      start: "2020",
      end: "2024",
      highlights: ["Studied at Kenyatta University while teaching myself full-stack development."],
    },
  ] satisfies Role[],

  stack: [
    { label: "Frontend", items: ["TypeScript", "React", "Next.js", "Tailwind CSS"] },
    { label: "Mobile", items: ["React Native", "Expo", "NativeWind"] },
    { label: "Backend", items: ["Python", "FastAPI", "PostgreSQL", "Celery & Redis"] },
    { label: "Platform", items: ["M-Pesa Daraja", "LiveKit", "WebSockets", "Cloudflare"] },
  ] satisfies StackGroup[],
};
