import Link from "next/link";
import Image from "next/image";
import { Calendar, Clock, ArrowRight, Mail } from "lucide-react";
import PageHeader from "@/components/PageHeader";

export const revalidate = 0;
import { BLOG_CATEGORIES } from "@/lib/blog-data";
import { supabase } from "@/lib/supabase";
import { format } from "date-fns";

const CATEGORY_COLORS: Record<string, string> = {
    Technology: "bg-blue-500",
    Design: "bg-violet-500",
    Development: "bg-emerald-500",
    Strategy: "bg-amber-500",
};

// ─── Mini card (right 2×2 grid) ───────────────────────────────────────────────
function SmallCard({ post }: { post: any }) {
    return (
        <Link
            href={`/blog/${post.slug}`}
            className="group relative block w-full h-full min-h-[160px] overflow-hidden rounded-2xl border border-white/5"
        >
            <Image
                src={post.thumbnail}
                alt={post.title}
                fill
                className="object-cover opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-transform duration-700"
            />
            {/* Dark gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/5" />
            {/* Text content */}
            <div className="absolute bottom-0 left-0 right-0 p-4">
                <div className="flex items-center gap-2 mb-1.5">
                    <span className={`inline-block px-2 py-0.5 rounded-full text-white text-[9px] font-bold uppercase tracking-widest ${CATEGORY_COLORS[post.category] ?? "bg-[#C2FF41] text-black"}`}>
                        {post.category}
                    </span>
                    <span className="text-white/60 text-[9px] flex items-center gap-1">
                        <Calendar className="w-2.5 h-2.5" />
                        {post.date}
                    </span>
                </div>
                <h4 className="text-sm font-bold text-white leading-snug line-clamp-2 group-hover:text-[#C2FF41] transition-colors duration-300">
                    {post.title}
                </h4>
            </div>
        </Link>
    );
}

export default async function BlogPage() {
    // Fetch from Supabase
    const { data: postsData } = await supabase
        .from("blog_posts")
        .select("*")
        .eq("is_published", true)
        .order("published_at", { ascending: false });

    if (!postsData || postsData.length === 0) {
        return <div className="min-h-screen flex items-center justify-center bg-[#0B0B0B] text-white">No posts found.</div>;
    }

    // Map snake_case to camelCase and format date
    const mappedPosts = postsData.map((p) => ({
        ...p,
        date: p.published_at ? format(new Date(p.published_at), "MMM d, yyyy") : "Draft",
        readTime: p.read_time,
        authorAvatar: p.author_avatar || "/logo2.png",
        authorRole: p.author_role,
        thumbnail: p.thumbnail || p.cover_image || "/new/bg/footer.png", // fallback
    }));

    // Top 5 posts for the bento headline block
    const bentoMain = mappedPosts[0];
    const bentoGrid = mappedPosts.slice(1, 5);
    // All posts below the headline block
    const allPosts = mappedPosts;
    const categories = BLOG_CATEGORIES.filter((c) => c !== "All");

    return (
        <div className="flex flex-col min-h-screen bg-[#0B0B0B]">

            {/* 1. Page Header */}
            <PageHeader
                breadcrumb={[
                    { label: "Home", href: "/" },
                    { label: "News & Insights", href: "/blog" },
                ]}
                badge="Our Blog"
                title={<>Nexus Digital <br /><span className="text-[#C2FF41]">Insights</span></>}
            />

            <div className="container mx-auto px-4 lg:px-8 py-24 space-y-16">

                {/* ════════════════════════════════════════════════════════════
                    HEADLINE NEWS — BENTO GRID
                    Left: 1 big hero (full height)
                    Right: 2×2 grid of smaller cards
                ════════════════════════════════════════════════════════════ */}
                <section>
                    {/* Section label */}
                    <div className="flex items-center gap-3 mb-8">
                        <span className="w-1.5 h-6 rounded-full bg-[#C2FF41]" />
                        <h2 className="text-xl font-extrabold text-white uppercase tracking-widest text-sm">
                            Headline News
                        </h2>
                    </div>

                    {/* Bento Grid */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 h-auto lg:h-[540px]">

                        {/* ── Left: Big hero card ─────────────────────────────── */}
                        <Link
                            href={`/blog/${bentoMain.slug}`}
                            className="group relative block w-full h-[360px] lg:h-full overflow-hidden rounded-3xl border border-white/5"
                        >
                            <Image
                                src={bentoMain.thumbnail}
                                alt={bentoMain.title}
                                fill
                                priority
                                className="object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-transform duration-700"
                            />
                            {/* Strong dark gradient from bottom */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/5" />

                            {/* Content anchored bottom-left */}
                            <div className="absolute bottom-0 left-0 right-0 p-8">
                                <div className="flex items-center gap-3 mb-4">
                                    <span className={`inline-block px-3 py-1 rounded-full text-white text-[10px] font-bold uppercase tracking-widest ${CATEGORY_COLORS[bentoMain.category] ?? "bg-[#C2FF41] text-black"}`}>
                                        {bentoMain.category}
                                    </span>
                                    <span className="text-white/50 text-xs">|</span>
                                    <span className="text-white/60 text-xs flex items-center gap-1.5">
                                        <Calendar className="w-3 h-3" />
                                        {bentoMain.date}
                                    </span>
                                    <span className="text-white/60 text-xs flex items-center gap-1.5">
                                        <Clock className="w-3 h-3" />
                                        {bentoMain.readTime} min read
                                    </span>
                                </div>
                                <h2 className="text-2xl md:text-3xl font-extrabold text-white leading-tight mb-5 group-hover:text-[#C2FF41] transition-colors duration-300">
                                    {bentoMain.title}
                                </h2>
                                {/* Author */}
                                <div className="flex items-center gap-2">
                                    <div className="relative w-8 h-8 rounded-full overflow-hidden ring-2 ring-[#C2FF41]/30">
                                        <Image src={bentoMain.authorAvatar} alt={bentoMain.author} fill className="object-cover" />
                                    </div>
                                    <span className="text-sm text-white/80 font-medium">{bentoMain.author}</span>
                                </div>
                            </div>
                        </Link>

                        {/* ── Right: 2×2 grid ─────────────────────────────────── */}
                        <div className="grid grid-cols-2 grid-rows-2 gap-4 h-[420px] lg:h-full">
                            {bentoGrid.map((post) => (
                                <SmallCard key={post.id} post={post} />
                            ))}
                        </div>
                    </div>
                </section>

                {/* ════════════════════════════════════════════════════════════
                    CATEGORY FILTER — clean pill chips
                ════════════════════════════════════════════════════════════ */}
                <section className="flex flex-wrap items-center justify-center gap-3">
                    <span className="px-6 py-2.5 rounded-full bg-[#C2FF41] text-black text-sm font-bold shadow-[0_0_15px_rgba(194,255,65,0.2)] cursor-default">
                        All
                    </span>
                    {categories.map((cat) => (
                        <Link
                            key={cat}
                            href={`/blog?category=${cat}`}
                            className={`
                                group flex items-center gap-2 px-6 py-2.5 rounded-full border border-white/5
                                bg-[#111111] text-neutral-400 text-sm font-semibold
                                hover:border-[#C2FF41]/50 hover:text-white transition-all duration-300
                            `}
                        >
                            <span className={`w-2 h-2 rounded-full ${CATEGORY_COLORS[cat] || "bg-[#C2FF41]"}`} />
                            {cat}
                        </Link>
                    ))}
                </section>

                {/* ════════════════════════════════════════════════════════════
                    ALL ARTICLES — 3-column card grid
                ════════════════════════════════════════════════════════════ */}
                <section>
                    <div className="flex items-center gap-3 mb-8">
                        <span className="w-1.5 h-6 rounded-full bg-[#C2FF41]" />
                        <h2 className="text-xl font-extrabold text-white uppercase tracking-widest text-sm">Latest Articles</h2>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                        {allPosts.map((post) => (
                            <Link
                                key={post.id}
                                href={`/blog/${post.slug}`}
                                className="group block bg-[#111111] rounded-3xl overflow-hidden border border-white/5 hover:border-[#C2FF41]/50 hover:-translate-y-2 transition-all duration-300 hover:shadow-2xl hover:shadow-[#C2FF41]/5"
                            >
                                {/* Thumbnail */}
                                <div className="relative w-full aspect-[16/10] overflow-hidden">
                                    <Image
                                        src={post.thumbnail}
                                        alt={post.title}
                                        fill
                                        className="object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-transform duration-700"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-transparent opacity-100" />
                                    <span className={`absolute top-4 left-4 px-3 py-1 rounded-full text-white text-[10px] font-bold uppercase tracking-widest shadow-sm border border-white/10 bg-black/40 backdrop-blur-md`}>
                                        {post.category}
                                    </span>
                                </div>

                                {/* Body */}
                                <div className="p-6 pt-2">
                                    {/* Meta */}
                                    <div className="flex items-center gap-3 text-xs text-neutral-400 mb-4">
                                        <span className="flex items-center gap-2 font-medium">
                                            <div className="relative w-5 h-5 rounded-full overflow-hidden">
                                                <Image src={post.authorAvatar} alt={post.author} fill className="object-cover" />
                                            </div>
                                            {post.author}
                                        </span>
                                        <span className="text-white/20">•</span>
                                        <span className="flex items-center gap-1.5">
                                            <Calendar className="w-3.5 h-3.5 text-[#C2FF41]" />
                                            {post.date}
                                        </span>
                                        <span className="flex items-center gap-1.5">
                                            <Clock className="w-3.5 h-3.5 text-[#C2FF41]" />
                                            {post.readTime} min
                                        </span>
                                    </div>

                                    {/* Title */}
                                    <h3 className="text-lg font-bold text-white group-hover:text-[#C2FF41] transition-colors duration-300 leading-snug mb-3 line-clamp-2">
                                        {post.title}
                                    </h3>

                                    {/* Excerpt */}
                                    <p className="text-sm text-neutral-500 line-clamp-2 mb-6 leading-relaxed">
                                        {post.excerpt}
                                    </p>

                                    {/* Read more */}
                                    <div className="flex items-center gap-2 text-xs font-bold text-[#C2FF41] group-hover:gap-3 transition-all duration-300">
                                        Read more <ArrowRight className="w-4 h-4" />
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </section>

                {/* ════════════════════════════════════════════════════════════
                    NEWSLETTER CTA
                ════════════════════════════════════════════════════════════ */}
                <section>
                    <div className="relative overflow-hidden rounded-3xl bg-[#111111] border border-white/5 px-8 py-14 md:px-16 flex flex-col md:flex-row items-center justify-between gap-8">
                        <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#C2FF41]/10 blur-3xl pointer-events-none" />
                        <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-[#C2FF41]/10 blur-3xl pointer-events-none" />

                        <div className="relative z-10">
                            <span className="text-[10px] font-bold uppercase tracking-widest text-[#C2FF41] mb-2 block animate-pulse">Newsletter</span>
                            <h3 className="text-3xl font-extrabold text-white mb-2">Stay in the loop.</h3>
                            <p className="text-neutral-400 text-sm max-w-sm">
                                Get the latest articles and insights delivered straight to your inbox. No spam, ever.
                            </p>
                        </div>

                        <div className="relative z-10 w-full max-w-md flex flex-col sm:flex-row gap-3">
                            <div className="flex-1 flex items-center gap-3 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl px-4 focus-within:border-[#C2FF41]/50 transition-colors">
                                <Mail className="w-4 h-4 text-neutral-400 flex-shrink-0" />
                                <input
                                    type="email"
                                    placeholder="your@email.com"
                                    className="w-full py-3.5 bg-transparent text-sm text-white placeholder-neutral-500 focus:outline-none"
                                />
                            </div>
                            <button className="px-6 py-3.5 rounded-2xl bg-[#C2FF41] hover:bg-[#a9e62b] text-black font-bold text-sm transition-colors duration-300 flex-shrink-0 whitespace-nowrap shadow-[0_0_15px_rgba(194,255,65,0.2)]">
                                Subscribe
                            </button>
                        </div>
                    </div>
                </section>

            </div>
        </div>
    );
}
