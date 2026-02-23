// ─── Single source of truth for blog posts ────────────────────────────────────
// Future: replace static data with Supabase fetch in admin CRUD flow
// `content` field accepts HTML from a rich text editor (TipTap / Quill / etc.)

export const BLOG_CATEGORIES = ["All", "Technology", "Design", "Development", "Strategy"] as const;
export type BlogCategory = (typeof BLOG_CATEGORIES)[number];

export interface BlogPost {
    id: string;
    slug: string;
    title: string;
    excerpt: string;
    thumbnail: string;
    category: Exclude<BlogCategory, "All">;
    tags: string[];
    author: string;
    authorAvatar: string;
    authorRole: string;
    date: string;           // e.g. "Oct 24, 2024"
    readTime: number;       // minutes
    featured: boolean;      // first featured post becomes the hero card
    content: string;        // HTML from rich text editor
    gallery: string[];      // in-article image gallery
    quote: { text: string; author: string }; // pull quote block
}

export const blogPosts: BlogPost[] = [
    {
        id: "1",
        slug: "future-of-web-development",
        title: "The Future of Web Development in 2025",
        excerpt: "Exploring the latest trends and technologies shaping the way we build and interact with the web — from AI-assisted coding to edge-first architectures.",
        thumbnail: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=2072&auto=format&fit=crop",
        category: "Technology",
        tags: ["Next.js", "AI", "WebAssembly", "Edge"],
        author: "Arif Maulana",
        authorAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop",
        authorRole: "Lead Engineer",
        date: "Oct 24, 2024",
        readTime: 7,
        featured: true,
        gallery: [
            "https://images.unsplash.com/photo-1531297484001-80022131f5a1?q=80&w=2020&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2070&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop",
        ],
        quote: {
            text: "The web platform is becoming the universal runtime. Whatever you can build natively, you'll soon be able to build on the web.",
            author: "Brendan Eich, Creator of JavaScript",
        },
        content: `
<h2>Web Development is Changing Fast</h2>
<p>Web development is constantly evolving. From static HTML pages to complex single-page applications, the journey has been remarkable. As we look to the future, several trends are shaping the way we build and interact with the web.</p>

<h3>1. AI-Assisted Development</h3>
<p>AI is becoming increasingly integrated into web development tools and workflows. From code generation to automated testing, AI is helping developers work faster and smarter. Tools like GitHub Copilot and v0 are already changing how teams write code day to day.</p>

<h3>2. Edge-First Architecture</h3>
<p>Edge computing brings compute closer to the user, reducing latency and enabling new classes of real-time applications. Frameworks like Next.js and Remix now have first-class support for edge runtimes, making it easier than ever to deploy globally.</p>

<h3>3. WebAssembly</h3>
<p>WebAssembly (Wasm) allows developers to run high-performance code written in languages like C++ and Rust directly in the browser. This opens up possibilities for web applications like video editing, 3D rendering, and even full OS emulation in the browser.</p>

<h3>4. Serverless &amp; Functions</h3>
<p>Serverless computing is gaining popularity as it allows developers to focus on writing code without worrying about server management. Platforms like Vercel, Cloudflare Workers, and AWS Lambda are making it trivial to deploy stateless compute at scale.</p>
`,
    },
    {
        id: "2",
        slug: "mastering-css-grid",
        title: "Mastering CSS Grid: A Visual Guide",
        excerpt: "A comprehensive visual guide to understanding and using CSS Grid Layout — covering alignment, spanning, named areas, and responsive patterns.",
        thumbnail: "https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?q=80&w=2070&auto=format&fit=crop",
        category: "Design",
        tags: ["CSS", "Layout", "Responsive", "Frontend"],
        author: "Siti Rahayu",
        authorAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop",
        authorRole: "UI Engineer",
        date: "Oct 18, 2024",
        readTime: 5,
        featured: false,
        gallery: [
            "https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?q=80&w=2070&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1547658719-da2b51169166?q=80&w=2564&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1559028012-481c04fa702d?q=80&w=2536&auto=format&fit=crop",
        ],
        quote: {
            text: "Grid areas make complex layouts readable. The CSS itself becomes a blueprint of the page.",
            author: "Rachel Andrew, CSS Working Group",
        },
        content: `
<h2>Why Grid Changed Everything</h2>
<p>Before CSS Grid, building two-dimensional layouts required hacks and workarounds using floats, tables, and flexbox. Grid finally gave us a native solution to the hardest layout problems on the web.</p>

<h3>Basic Grid Setup</h3>
<p>Getting started with Grid is simple: just set <code>display: grid</code> on a container and define your columns and rows using <code>grid-template-columns</code> and <code>grid-template-rows</code>.</p>

<h3>Named Grid Areas</h3>
<p>One of Grid's most powerful features is named template areas. You can visually define your layout using ASCII art in your CSS, then assign elements to those named zones.</p>

<h3>Responsive Without Media Queries</h3>
<p>With <code>auto-fill</code> and <code>minmax()</code>, you can create fully responsive grids that adapt to the available space without writing a single media query. This is one of the most underused features in CSS today.</p>
`,
    },
    {
        id: "3",
        slug: "optimizing-react-performance",
        title: "Optimizing React Performance: 8 Battle-Tested Tips",
        excerpt: "Tips and tricks distilled from real production apps to make your React applications faster, leaner, and more efficient — without reaching for premature optimization.",
        thumbnail: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=2070&auto=format&fit=crop",
        category: "Development",
        tags: ["React", "Performance", "Hooks", "Memoization"],
        author: "Arif Maulana",
        authorAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop",
        authorRole: "Lead Engineer",
        date: "Oct 10, 2024",
        readTime: 9,
        featured: false,
        gallery: [
            "https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=2070&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=2072&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1537432376769-00f5c2f4c8d2?q=80&w=2025&auto=format&fit=crop",
        ],
        quote: {
            text: "The fastest code is the code that doesn't run. Code splitting is the easiest win you're probably not taking.",
            author: "Dan Abramov, React Core Team",
        },
        content: `
<h2>Performance is a Feature</h2>
<p>Slow React apps frustrate users and hurt conversions. Performance optimisation is not premature — it is part of shipping a quality product. Here are eight techniques we use in real production codebases at Nexus Digital.</p>

<h3>1. Use React.memo Strategically</h3>
<p>React.memo prevents unnecessary re-renders for components that receive the same props. But apply it selectively — wrapping every component adds overhead and reduces readability.</p>

<h3>2. Virtualise Long Lists</h3>
<p>Rendering thousands of DOM nodes is expensive. Libraries like <code>react-window</code> or <code>@tanstack/virtual</code> let you virtualise long lists, rendering only the visible rows.</p>

<h3>3. Code Split at the Route Level</h3>
<p>Next.js does this automatically per page, but for large client-side apps, use <code>React.lazy</code> and <code>Suspense</code> to split bundles at natural route boundaries.</p>

<h3>4. Avoid Inline Object &amp; Function Creation</h3>
<p>Creating objects or functions inline inside JSX creates new references on every render, defeating <code>React.memo</code> optimisations. Move these outside the component or use <code>useMemo</code> / <code>useCallback</code>.</p>
`,
    },
    {
        id: "4",
        slug: "digital-strategy-for-smes",
        title: "Digital Strategy for SMEs: Where to Start",
        excerpt: "Most small businesses know they need a digital presence — but where do you actually start? Here's a practical framework we use with every new client.",
        thumbnail: "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070&auto=format&fit=crop",
        category: "Strategy",
        tags: ["Strategy", "SME", "Marketing", "Growth"],
        author: "Siti Rahayu",
        authorAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop",
        authorRole: "UI Engineer",
        date: "Sep 28, 2024",
        readTime: 6,
        featured: false,
        gallery: [
            "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?q=80&w=2340&auto=format&fit=crop",
        ],
        quote: {
            text: "Your website is your 24/7 salesperson. If it's not converting, no amount of traffic will save you.",
            author: "Neil Patel, Digital Marketing Expert",
        },
        content: `
<h2>The Digital Overwhelm is Real</h2>
<p>Small and medium businesses are bombarded with advice about social media, SEO, paid ads, email marketing, and everything in between. The result? Paralysis. Most SMEs end up doing a bit of everything and excelling at nothing.</p>

<h3>Step 1: Define Your North Star Metric</h3>
<p>Before touching any tool or platform, define one metric that matters most to your business right now. For most early-stage businesses, it's leads or first purchases. Everything else is secondary.</p>

<h3>Step 2: Fix Your Foundation</h3>
<p>A great social media strategy built on a broken website is like a beautiful shop front with a locked door. Audit your website first: speed, mobile experience, clear value proposition, and a single obvious call to action.</p>

<h3>Step 3: Pick One Acquisition Channel</h3>
<p>Go deep on one channel before diversifying. For B2B, that's usually LinkedIn or SEO. For B2C, it depends on your audience's age and product type. Master one before adding another.</p>
`,
    },
    {
        id: "5",
        slug: "ui-design-principles-2024",
        title: "5 UI Design Principles Every Developer Should Know",
        excerpt: "You don't need to be a designer to build great interfaces. These five fundamental principles will immediately improve the quality of the UIs you ship.",
        thumbnail: "https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=2064&auto=format&fit=crop",
        category: "Design",
        tags: ["UI", "UX", "Design Principles", "Accessibility"],
        author: "Siti Rahayu",
        authorAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop",
        authorRole: "UI Engineer",
        date: "Sep 15, 2024",
        readTime: 5,
        featured: false,
        gallery: [
            "https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=2064&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?q=80&w=2340&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?q=80&w=2340&auto=format&fit=crop",
        ],
        quote: {
            text: "The best interface is the one the user doesn't have to think about.",
            author: "Jef Raskin, UI Pioneer",
        },
        content: `
<h2>Design is Not Just Aesthetics</h2>
<p>Good UI design is not about making things look pretty — it's about helping users accomplish their goals with minimal friction. These five principles are the foundation of every interface we design at Nexus Digital.</p>

<h3>1. Visual Hierarchy</h3>
<p>Not everything on a page is equally important. Use size, weight, colour, and spacing to guide the user's eye to the most important actions first. If everything is bold, nothing is bold.</p>

<h3>2. Consistency</h3>
<p>Consistent patterns reduce cognitive load. If your primary buttons are always red, users learn to look for red when they want to take action. Break the pattern and you break trust.</p>

<h3>3. Feedback</h3>
<p>Every action should have a reaction. Button presses, form submissions, and loading states should all communicate clearly that the system has received the user's input. Silence is confusing.</p>

<h3>4. Accessibility</h3>
<p>Designing for accessibility benefits all users, not just those with disabilities. Sufficient colour contrast, keyboard navigability, and meaningful alt text are baseline requirements, not optional extras.</p>
`,
    },
];

export function getBlogBySlug(slug: string): BlogPost | undefined {
    return blogPosts.find((p) => p.slug === slug);
}
