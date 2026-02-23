import { createClient } from '@supabase/supabase-js'
import dotenv from 'dotenv'
import { readFileSync } from 'fs'

dotenv.config({ path: '.env.local' })

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

const supabase = createClient(supabaseUrl, supabaseKey)

// Since I cannot easily import .ts files in a .mjs script without setup,
// I will just copy the data here or read it as strings and parse if possible.
// However, the data is exported constants. 
// I'll just write the data into the script for simplicity.

const projects = [
    {
        id: "deloitte-dashboard",
        title: "Deloitte",
        description: "Project was about precision and information.",
        category: "UI/UX",
        cover_image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop",
        client: "Deloitte Indonesia",
        year: 2024,
        location: "Jakarta, Indonesia",
        url: "https://deloitte.com",
        tech_stack: ["Figma", "Design System", "Dashboard", "Data Visualisation"],
        content: "<p>A comprehensive executive dashboard redesign for Deloitte's internal analytics platform. The project focused on presenting complex financial and operational data in a clean, scannable layout that supports fast decision-making under pressure.</p><h3>Challenge</h3><p>Deloitte's legacy dashboard suffered from information overload — dozens of KPIs rendered in dense tables that required significant cognitive load to interpret. Stakeholders needed insights in seconds, not minutes.</p><h3>Solution</h3><p>We rebuilt the information architecture from the ground up, grouping metrics by business function and introducing progressive disclosure patterns. Color was used exclusively to communicate status, while typography hierarchy guided the eye naturally through key figures.</p>",
        gallery: [
            "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2340&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?q=80&w=2340&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1543286386-713bdd548da4?q=80&w=2340&auto=format&fit=crop",
        ]
    },
    {
        id: "new-age-app",
        title: "New Age",
        description: "Snacks for the soul",
        category: "Apps Development",
        cover_image: "https://images.unsplash.com/photo-1555774698-0b77e0d5fac6?q=80&w=2340&auto=format&fit=crop",
        client: "New Age Foods",
        year: 2024,
        location: "Surabaya, Indonesia",
        url: "https://example.com/new-age",
        tech_stack: ["React Native", "Expo", "Supabase", "Stripe"],
        content: "<p>A cross-platform mobile app for New Age Foods, a healthy snack brand. The app allows customers to browse products, place orders, track deliveries in real time, and collect loyalty points — all in one seamless native experience.</p>",
        gallery: [
            "https://images.unsplash.com/photo-1555774698-0b77e0d5fac6?q=80&w=2340&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=2340&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1607252650355-f7fd0460ccdb?q=80&w=2340&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1526406915894-7bcd65f60845?q=80&w=2424&auto=format&fit=crop",
        ]
    },
    {
        id: "sebastian-portfolio",
        title: "Sebastian",
        description: "Just a classic portfolio",
        category: "Web Development",
        cover_image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=2455&auto=format&fit=crop",
        client: "Sebastian Hartono",
        year: 2023,
        location: "Bandung, Indonesia",
        url: "https://example.com/sebastian",
        tech_stack: ["Next.js", "TypeScript", "Framer Motion", "Tailwind CSS"],
        content: "<p>A personal portfolio website for Sebastian Hartono, a senior product designer. The site needed to communicate craft and personality while loading fast and ranking well on search engines.</p>",
        gallery: []
    }
];

const blogPosts = [
    {
        slug: "future-of-web-development",
        title: "The Future of Web Development in 2025",
        excerpt: "Exploring the latest trends and technologies shaping the way we build and interact with the web.",
        cover_image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=2072&auto=format&fit=crop",
        category: "Technology",
        tags: ["Next.js", "AI", "WebAssembly", "Edge"],
        author: "Arif Maulana",
        author_avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop",
        author_role: "Lead Engineer",
        read_time: 7,
        is_published: true,
        content: "<h2>Web Development is Changing Fast</h2><p>Web development is constantly evolving...</p>"
    },
    {
        slug: "mastering-css-grid",
        title: "Mastering CSS Grid: A Visual Guide",
        excerpt: "A comprehensive visual guide to understanding and using CSS Grid Layout.",
        cover_image: "https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?q=80&w=2070&auto=format&fit=crop",
        category: "Design",
        tags: ["CSS", "Layout", "Responsive", "Frontend"],
        author: "Siti Rahayu",
        author_avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop",
        author_role: "UI Engineer",
        read_time: 5,
        is_published: true,
        content: "<h2>Why Grid Changed Everything</h2><p>Before CSS Grid...</p>"
    }
];

async function migrate() {
    console.log("Migrating projects...");
    for (const p of projects) {
        const { error } = await supabase.from("projects").upsert({
            slug: p.id,
            title: p.title,
            description: p.description,
            category: p.category,
            cover_image: p.cover_image,
            client: p.client,
            year: p.year,
            location: p.location,
            url: p.url,
            tech_stack: p.tech_stack,
            content: p.content,
            gallery: p.gallery,
        }, { onConflict: 'slug' });
        if (error) console.error(`Error migrating project ${p.title}:`, error.message);
        else console.log(`Project ${p.title} migrated.`);
    }

    console.log("\nMigrating blog posts...");
    for (const b of blogPosts) {
        const { error } = await supabase.from("blog_posts").upsert({
            slug: b.slug,
            title: b.title,
            excerpt: b.excerpt,
            cover_image: b.cover_image,
            category: b.category,
            tags: b.tags,
            author: b.author,
            author_avatar: b.author_avatar,
            author_role: b.author_role,
            read_time: b.read_time,
            is_published: b.is_published,
            published_at: new Date().toISOString(),
            content: b.content
        }, { onConflict: 'slug' });
        if (error) console.error(`Error migrating post ${b.title}:`, error.message);
        else console.log(`Post ${b.title} migrated.`);
    }

    console.log("\nMigration complete!");
}

migrate();
