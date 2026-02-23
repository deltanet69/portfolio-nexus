// ─── Single source of truth for all portfolio projects ────────────────────────
// Used by: components/LatestPortfolio.tsx, app/projects/page.tsx, app/projects/[id]/page.tsx
// Future: replace static data with Supabase fetch in an admin CRUD flow

export const CATEGORIES = ["All", "UI/UX", "Apps Development", "Web Development"] as const;

export type Category = (typeof CATEGORIES)[number];

export interface Project {
    id: string;           // slug used in URL: /projects/[id]
    title: string;
    subTitle: string;
    category: Exclude<Category, "All">;
    image: string;
    client: string;
    year: number;
    location: string;
    url: string;
    tags: string[];        // tech stack / tools
    description: string;  // full description for detail page
    challenge: string;    // challenge section
    solution: string;     // solution section
    deliverables: string[]; // list of deliverables
    gallery: string[];     // mockup/screenshot images for gallery section
}

export const projects: Project[] = [
    {
        id: "deloitte-dashboard",
        title: "Deloitte",
        subTitle: "Project was about precision and information.",
        category: "UI/UX",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop",
        client: "Deloitte Indonesia",
        year: 2024,
        location: "Jakarta, Indonesia",
        url: "https://deloitte.com",
        tags: ["Figma", "Design System", "Dashboard", "Data Visualisation"],
        description:
            "A comprehensive executive dashboard redesign for Deloitte's internal analytics platform. The project focused on presenting complex financial and operational data in a clean, scannable layout that supports fast decision-making under pressure.",
        challenge:
            "Deloitte's legacy dashboard suffered from information overload — dozens of KPIs rendered in dense tables that required significant cognitive load to interpret. Stakeholders needed insights in seconds, not minutes.",
        solution:
            "We rebuilt the information architecture from the ground up, grouping metrics by business function and introducing progressive disclosure patterns. Color was used exclusively to communicate status, while typography hierarchy guided the eye naturally through key figures.",
        gallery: [
            "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2340&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?q=80&w=2340&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1543286386-713bdd548da4?q=80&w=2340&auto=format&fit=crop",
        ],
        deliverables: [

            "High-fidelity Figma prototype (desktop & tablet)",
            "Full design system with 120+ components",
            "Interaction specifications for dev handoff",
            "Usability test report (5 stakeholder interviews)",
        ],
    },
    {
        id: "new-age-app",
        title: "New Age",
        subTitle: "Snacks for the soul",
        category: "Apps Development",
        image: "https://images.unsplash.com/photo-1555774698-0b77e0d5fac6?q=80&w=2340&auto=format&fit=crop",
        client: "New Age Foods",
        year: 2024,
        location: "Surabaya, Indonesia",
        url: "https://example.com/new-age",
        tags: ["React Native", "Expo", "Supabase", "Stripe"],
        description:
            "A cross-platform mobile app for New Age Foods, a healthy snack brand. The app allows customers to browse products, place orders, track deliveries in real time, and collect loyalty points — all in one seamless native experience.",
        challenge:
            "The brand had a passionate following online but no mobile presence. Their WhatsApp-based ordering process was unscalable and led to frequent order errors and customer frustration.",
        solution:
            "We built a React Native app with Expo for rapid cross-platform delivery. Supabase powered the real-time order tracking and user database. Stripe handled secure payments. The loyalty system used a simple points table that the marketing team could configure without developer involvement.",
        gallery: [
            "https://images.unsplash.com/photo-1555774698-0b77e0d5fac6?q=80&w=2340&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=2340&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1607252650355-f7fd0460ccdb?q=80&w=2340&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1526406915894-7bcd65f60845?q=80&w=2424&auto=format&fit=crop",
        ],
        deliverables: [
            "iOS & Android app (App Store & Play Store)",
            "Admin order management dashboard",
            "Real-time delivery tracking",
            "Loyalty points engine",
        ],
    },
    {
        id: "sebastian-portfolio",
        title: "Sebastian",
        subTitle: "Just a classic portfolio",
        category: "Web Development",
        image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=2455&auto=format&fit=crop",
        client: "Sebastian Hartono",
        year: 2023,
        location: "Bandung, Indonesia",
        url: "https://example.com/sebastian",
        tags: ["Next.js", "TypeScript", "Framer Motion", "Tailwind CSS"],
        description:
            "A personal portfolio website for Sebastian Hartono, a senior product designer. The site needed to communicate craft and personality while loading fast and ranking well on search engines.",
        challenge:
            "Previous attempts using no-code tools resulted in bloated pages with poor Lighthouse scores. Sebastian needed something that felt hand-crafted and memorable but could be maintained without a developer.",
        solution:
            "We chose Next.js for static generation and optimal Core Web Vitals. Framer Motion handled subtle entrance animations that reinforced the portfolio's premium feel. A custom MDX-powered case study system allowed Sebastian to write and publish new projects in markdown.",
        gallery: [
            "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=2455&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1547658719-da2b51169166?q=80&w=2564&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?q=80&w=2340&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1559028012-481c04fa702d?q=80&w=2536&auto=format&fit=crop",
        ],
        deliverables: [
            "Fully deployed Next.js website",
            "MDX case study CMS",
            "Lighthouse score: 98/100",
            "SEO optimisation package",
        ],
    },
    {
        id: "mochnix-dashboard",
        title: "Mochnix",
        subTitle: "Admin dashboard for data analysis",
        category: "UI/UX",
        image: "https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=2340&auto=format&fit=crop",
        client: "Mochnix Analytics",
        year: 2023,
        location: "Bali, Indonesia",
        url: "https://example.com/mochnix",
        tags: ["Figma", "Prototyping", "Data Visualisation", "Accessibility"],
        description:
            "A B2B SaaS analytics dashboard for Mochnix, a data intelligence startup. The project covered the full design process from user research through to a handoff-ready design system.",
        challenge:
            "Mochnix's MVP had been built by engineers without design involvement. The interface was functional but scored poorly in usability tests, with new users taking over 10 minutes to complete key tasks.",
        solution:
            "We ran three rounds of usability testing before touching pixels. Findings drove a complete restructure of the navigation and a new data table component that supported sorting, filtering, and export without leaving the current view.",
        gallery: [
            "https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=2340&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1556155092-490a1ba16284?q=80&w=2340&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=2344&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?q=80&w=2340&auto=format&fit=crop",
        ],
        deliverables: [
            "User research report & journey maps",
            "Redesigned information architecture",
            "Component library in Figma",
            "WCAG AA accessibility audit",
        ],
    },
    {
        id: "artistic-agency",
        title: "Artistic",
        subTitle: "Creative agency landing page",
        category: "Web Development",
        image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2340&auto=format&fit=crop",
        client: "Artistic Creative Agency",
        year: 2023,
        location: "Jakarta, Indonesia",
        url: "https://example.com/artistic",
        tags: ["Next.js", "GSAP", "Three.js", "Headless CMS"],
        description:
            "A high-impact landing page for Artistic, a boutique creative agency. The brief was simple: win new business from the first scroll. The result is an award-worthy experience that balances bold animation with messaging clarity.",
        challenge:
            "Artistic needed to differentiate in a saturated market where every creative agency claims to be 'bold' and 'innovative.' The website had to prove it rather than say it.",
        solution:
            "We used Three.js for a subtle 3D hero element and GSAP ScrollTrigger for scroll-driven reveals that felt editorial rather than gimmicky. Content was powered by a headless CMS so the team could update case studies and team profiles independently.",
        gallery: [
            "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2340&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=2340&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=2340&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=2340&auto=format&fit=crop",
        ],
        deliverables: [
            "Animated landing page (desktop & mobile)",
            "GSAP scroll-driven animations",
            "3D hero artwork in Three.js",
            "Headless CMS integration",
        ],
    },
    {
        id: "fitlife-app",
        title: "FitLife",
        subTitle: "Health and fitness tracking app",
        category: "Apps Development",
        image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2340&auto=format&fit=crop",
        client: "FitLife Wellness",
        year: 2024,
        location: "Yogyakarta, Indonesia",
        url: "https://example.com/fitlife",
        tags: ["React Native", "Expo", "HealthKit", "Google Fit", "Supabase"],
        description:
            "A health and fitness tracking app for FitLife Wellness, connecting users with personal trainers, nutrition plans, and workout routines. The app integrates with native health APIs on both iOS and Android.",
        challenge:
            "The fitness app space is saturated. FitLife needed a differentiated experience — specifically a coaching layer that made users feel supported rather than tracked.",
        solution:
            "We built a React Native app with deep HealthKit and Google Fit integration. The coaching module used a combination of scheduled push notifications and progress milestones to simulate the accountability of having a real trainer. Trainers could monitor client progress from a companion web dashboard.",
        gallery: [
            "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2340&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1576678927484-cc907957088c?q=80&w=2340&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1483721310020-03333e577078?q=80&w=2428&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=2340&auto=format&fit=crop",
        ],
        deliverables: [
            "iOS & Android apps with health API integration",
            "Trainer companion web dashboard",
            "Push notification system",
            "Progress analytics & milestone engine",
        ],
    },
];

// Lookup by id (for detail pages)
export function getProjectById(id: string): Project | undefined {
    return projects.find((p) => p.id === id);
}
