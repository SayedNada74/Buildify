import { Project } from "@/types/project";

export const projectsData: Project[] = [
  {
    id: "sinai-tech-portal",
    slug: "sinai-tech-portal",
    title: "Sinai Tech Portal",
    subtitle: "Academic Portal & Resource Hub",
    category: "Academic Portal & Resource Hub",
    client: "Sinai University",
    year: "From Jul 2026 To Sep 2026",
    summary:
      "A comprehensive educational portal serving students and faculty at Sinai University with real-time academic resources, schedules, and developer documentation.",
    tags: ["React", "TypeScript", "CSS Modules", "REST APIs", "Supabase"],
    techStack: ["React", "TypeScript", "CSS Modules", "REST APIs", "Supabase"],
    coverImage: "/images/projects/sinai-tech-portal.png",
    liveUrl: "https://sinai-tech-portal.vercel.app/",
    featured: true,
    draft: false,
    contentNeeded: false,
    caseStudy: {
      overview: "An integrated technical knowledge and student resource platform built for modern engineering tracks.",
      challenge: "Providing structured, accessible technical roadmaps and community announcements in one central hub.",
      approach: "Built with high-speed performance architecture, responsive layout grid, and intuitive student navigation.",
      deliverables: [
        { title: "Portal Architecture", description: "Clear categorization of tech tracks and university resources." },
        { title: "Frontend Engineering", description: "Fast, responsive web platform optimized for all screen sizes." },
      ],
      liveUrl: "https://sinai-tech-portal.vercel.app/",
    },
  },
  {
    id: "grand-cafe",
    slug: "grand-cafe",
    title: "Grand Cafe Platform",
    subtitle: "E-Commerce & Digital Menu Experience",
    category: "E-Commerce & Digital Menu Experience",
    client: "Grand Café",
    year: "August 2026",
    summary:
      "An interactive digital ordering system and dynamic menu application crafted for a luxury café, featuring fluid animations and tactile product presentation.",
    tags: ["React", "Tailwind CSS", "Framer Motion", "REST APIs", "Responsive UI"],
    techStack: ["React", "Tailwind CSS", "Framer Motion", "REST APIs", "Responsive UI"],
    coverImage: "/images/projects/grand-cafe.png",
    liveUrl: "https://grand-cafe.vercel.app/",
    featured: false,
    draft: false,
    contentNeeded: false,
    caseStudy: {
      overview:
        "Grand Café required a modern, elevated digital presence to showcase their menu and hospitality experience to online visitors.",
      challenge:
        "Transforming a traditional hospitality presence into a mobile-first digital experience optimized for speed, clarity, and search engine discoverability.",
      approach:
        "Crafted a mobile-first interface emphasizing clear typography, visual hierarchy, and fast loading performance.",
      deliverables: [
        { title: "Digital Experience Design", description: "Bespoke user interface tailored to the brand aesthetic." },
        { title: "Performance Architecture", description: "Engineered for sub-second page loads on mobile networks." },
        { title: "Localized SEO Foundation", description: "Structured metadata for local discovery." },
      ],
      liveUrl: "https://grand-cafe.vercel.app/",
    },
  },
  {
    id: "dr-rasha-pharmacy",
    slug: "dr-rasha-pharmacy",
    title: "Dr. Rasha Al-Hakim Pharmacy",
    subtitle: "24/7 Digital Pharmacy & E-Commerce Storefront",
    category: "Medical E-Commerce & Pharmacy Platform",
    client: "Dr. Rasha Al-Hakim Pharmacy",
    year: "December 2026",
    summary:
      "A 24/7 Arabic digital pharmacy and e-commerce storefront featuring prescription photo upload, brand-based shopping, instant category filtering, interactive shopping cart, and direct WhatsApp pharmacist consultations.",
    tags: ["Responsive UI", "E-Commerce Cart", "Prescription Upload", "WhatsApp Integration"],
    techStack: ["Responsive UI", "E-Commerce Cart", "Prescription Upload", "WhatsApp Integration"],
    coverImage: "/images/projects/dr-rasha-pharmacy.jpg",
    featured: false,
    draft: false,
    contentNeeded: false,
    caseStudy: {
      overview:
        "Dr. Rasha Al-Hakim Pharmacy needed a modern, trustworthy Arabic-first online storefront enabling patients to order medications, skincare, and cosmetics 24/7 or upload prescriptions directly for pharmacist review.",
      challenge:
        "Making medical product discovery, brand filtering, shopping cart checkout, and prescription uploads effortless for everyday customers on mobile and desktop.",
      approach:
        "Designed a clean healthcare UI with instant category & brand filters, a 4-step prescription upload flow, slide-over cart drawer, and one-tap WhatsApp & phone consultation actions.",
      deliverables: [
        { title: "Online Pharmacy Storefront", description: "Searchable catalog with brand & category filtering and shopping cart." },
        { title: "Prescription Upload Flow", description: "4-step guided flow to snap and submit prescriptions for pharmacist review." },
        { title: "24/7 Consultation Channels", description: "Direct WhatsApp and hotline integration for instant medical support." },
      ],
    },
  },
  {
    id: "dblkk-eg",
    slug: "dblkk-eg",
    title: "DBLKK — Built to Move",
    subtitle: "Premium Egyptian Streetwear & Athletic Platform",
    category: "E-Commerce & Streetwear Brand",
    client: "DBLKK",
    year: "October 2026",
    summary:
      "A high-performance e-commerce platform and lifestyle community hub engineered for a luxury Egyptian sportswear brand, featuring fluid interactions, drop timers, and bespoke apparel showcases.",
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion", "Lenis Scroll", "REST APIs"],
    techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion", "Lenis Scroll"],
    coverImage: "/images/projects/dblkk-eg.png",
    liveUrl: "https://dblkk-eg.vercel.app/",
    featured: false,
    draft: false,
    contentNeeded: false,
    caseStudy: {
      overview:
        "DBLKK required a cutting-edge digital platform to bridge athletic discipline and modern Egyptian streetwear, featuring a direct-to-consumer store and community run pass engine.",
      challenge:
        "Building a luxury, dark-aesthetic e-commerce experience with sub-second page transitions, dynamic inventory drops, and localized community event RSVP systems.",
      approach:
        "Crafted a mobile-first interface engineered with responsive grid systems, tactile typography, fluid Lenis scroll dynamics, and high-conversion product showcases.",
      deliverables: [
        { title: "E-Commerce & Drop Architecture", description: "Seamless catalog and drop-release framework." },
        { title: "Athletic Community RSVP", description: "Integrated event registration for Four Fridays run club." },
        { title: "Bespoke Brand Identity UI", description: "High-contrast dark-mode design system with micro-interactions." },
      ],
      liveUrl: "https://dblkk-eg.vercel.app/",
    },
  },
  {
    id: "zakaria-yahia-portfolio",
    slug: "zakaria-yahia-portfolio",
    title: "Zakaria Yahia Portfolio",
    subtitle: "Mobile Street Photographer & Visual Storyteller",
    category: "Visual Creator & Photographer Portfolio",
    client: "Zakaria Yahia",
    year: "December 2026",
    summary:
      "A bilingual (Arabic/English) editorial portfolio for Egyptian mobile street photographer and video journalist Zakaria Yahia, featuring interactive photo tours, short documentary reels, dark/light themes, and commission booking.",
    tags: ["Responsive UI", "E-Commerce Cart", "Prescription Upload", "WhatsApp Integration"],
    techStack: ["Responsive UI", "E-Commerce Cart", "Prescription Upload", "WhatsApp Integration"],
    coverImage: "/images/projects/zakaria-yahia-portfolio.png",
    liveUrl: "https://zakaria-yahia-protfolio.vercel.app/",
    featured: false,
    draft: false,
    contentNeeded: false,
    caseStudy: {
      overview:
        "An editorial digital showcase engineered for Zakaria Yahia to present street photography series, smartphone camera field tests (OPPO, vivo, realme), cinema reels, and press awards.",
      challenge:
        "Organizing high-resolution visual series, multi-frame carousels, and embedded documentary reels into a fast, responsive, bilingual experience.",
      approach:
        "Built a custom editorial grid with instant Arabic/English switching, dark/light mode support, interactive project galleries, and streamlined commission contact channels.",
      deliverables: [
        { title: "Editorial Gallery System", description: "Interactive multi-frame shoots, tours, and award showcases." },
        { title: "Cinema & Press Reels", description: "Dedicated showcase for short documentaries and video journalism." },
        { title: "Bilingual & Theme Architecture", description: "Seamless Arabic/English localization with dark and light modes." },
      ],
      liveUrl: "https://zakaria-yahia-protfolio.vercel.app/",
    },
  },
  {
    id: "sayed-nada-portfolio",
    slug: "sayed-nada-portfolio",
    title: "Sayed Nada Portfolio",
    subtitle: "Frontend & 3D Web Developer • Interactive 3D Portfolio",
    category: "Frontend & 3D Web Developer",
    client: "Sayed Nada",
    year: "July 2026",
    summary:
      "A responsive, component-driven portfolio featuring a 60+ FPS Three.js WebGL interactive background with viewport throttling, fluid GSAP ScrollTrigger animations, and zero-FOUC theme switching.",
    tags: ["React", "TypeScript", "Vite", "Three.js", "GSAP", "Lenis Scroll", "Tailwind CSS"],
    techStack: ["React", "TypeScript", "Vite", "Three.js", "GSAP", "Lenis Scroll", "Tailwind CSS"],
    coverImage: "/images/projects/sayed-nada.png",
    liveUrl: "https://sayed-nada-portfolio.vercel.app/",
    featured: false,
    draft: false,
    contentNeeded: false,
    caseStudy: {
      overview: "A bespoke portfolio platform built to highlight design authority and digital craft.",
      challenge: "Creating a distinct visual identity that stands out while delivering fast performance.",
      approach: "Focused on high-contrast typography, interactive micro-animations, and clean layout grid.",
      deliverables: [
        { title: "UI/UX System", description: "Custom component design and color system." },
        { title: "Frontend Engineering", description: "Responsive implementation with Next.js." },
      ],
      liveUrl: "https://sayed-nada-portfolio.vercel.app/",
    },
  },
  {
    id: "su-it-guide",
    slug: "su-it-guide",
    title: "Moodle Calendar Sync & Course Matcher",
    subtitle: "Student Productivity Tool & Sync Engine",
    category: "Student Productivity Tool",
    client: "Sinai University Students",
    year: "January 2026",
    summary:
      "Constructed a student productivity tool for Sinai University to scrape, parse, and synchronize Moodle homework assignments, lectures, and exams with Vercel serverless proxy functions and offline caching.",
    tags: ["JavaScript", "Vercel Serverless", "Tailwind CSS", "REST APIs"],
    techStack: ["JavaScript", "Vercel Serverless", "Tailwind CSS", "REST APIs"],
    coverImage: "/images/projects/su-it-guide.png",
    liveUrl: "https://su-it-guide.vercel.app/",
    featured: false,
    draft: false,
    contentNeeded: false,
    caseStudy: {
      overview: "A student productivity tool for calendar synchronization and course matching.",
      challenge: "Securely managing asynchronous API calls and bypassing CORS constraints.",
      approach: "Serverless proxy functions on Vercel with localStorage browser cache synchronization.",
      deliverables: [
        { title: "Sync Engine", description: "Scrape and parse Moodle assignments and exams." },
        { title: "Serverless Functions", description: "Proxy architecture on Vercel." },
      ],
      liveUrl: "https://su-it-guide.vercel.app/",
    },
  },
];

/**
 * Returns only ready, approved public projects (excluding drafts).
 */
export function getPublicProjects(): Project[] {
  return projectsData.filter((project) => !project.draft);
}
