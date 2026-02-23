import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";

export const revalidate = 0;
import {
    ArrowLeft,
    ArrowRight,
    Calendar,
    Clock,
    User,
    Tag,
    ChevronRight,
    Quote,
    Facebook,
    Twitter,
    Linkedin,
    Link2,
} from "lucide-react";
import { BLOG_CATEGORIES } from "@/lib/blog-data";
import { supabase } from "@/lib/supabase";
import { format } from "date-fns";

export async function generateStaticParams() {
    const { data } = await supabase.from("blog_posts").select("slug").eq("is_published", true);
    return (data || []).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const { data: post } = await supabase.from("blog_posts").select("*").eq("slug", slug).single();
    return {
        title: post ? `${post.title} | Blog — Nexus Digital` : "Post Not Found | Nexus Digital",
        description: post?.excerpt ?? "",
    };
}

export default async function BlogDetail({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;

    // Fetch main post
    const { data: rawPost } = await supabase.from("blog_posts").select("*").eq("slug", slug).single();
    if (!rawPost) notFound();

    const post = {
        ...rawPost,
        date: rawPost.published_at ? format(new Date(rawPost.published_at), "MMM d, yyyy") : "Draft",
        readTime: rawPost.read_time,
        authorAvatar: rawPost.author_avatar || "/logo2.png",
        authorRole: rawPost.author_role,
        thumbnail: rawPost.thumbnail || rawPost.cover_image || "/bghero.png",
        quote: { text: rawPost.quote_text, author: rawPost.quote_author }
    };

    // Fetch all published posts for sidebar/nav
    const { data: allPostsData } = await supabase
        .from("blog_posts")
        .select("*")
        .eq("is_published", true)
        .order("published_at", { ascending: false });

    const allPosts = (allPostsData || []).map(p => ({
        ...p,
        date: p.published_at ? format(new Date(p.published_at), "MMM d, yyyy") : "Draft",
        thumbnail: p.thumbnail || p.cover_image || "/bghero.png"
    }));

    const idx = allPosts.findIndex((p) => p.slug === slug);
    const prev = idx > 0 ? allPosts[idx - 1] : null;
    const next = idx < allPosts.length - 1 ? allPosts[idx + 1] : null;

    // Sidebar data
    const recentPosts = allPosts.filter((p) => p.slug !== slug).slice(0, 4);
    const allTags = Array.from(new Set(allPosts.flatMap((p) => p.tags || [])));
    const categoryCounts = BLOG_CATEGORIES.filter((c) => c !== "All").map((cat) => ({
        name: cat,
        count: allPosts.filter((p) => p.category === cat).length,
    }));

    return (
        <div className="flex flex-col">

            {/* ── Hero Banner ──────────────────────────────────────────────────── */}
            <section
                className="relative w-full min-h-[400px] flex items-end pb-16 pt-40 overflow-hidden"
                style={{
                    backgroundImage: "url('/new/pageheader.png')",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                }}
            >
                <div className="relative z-10 container mx-auto px-4 lg:px-8">
                    {/* Breadcrumb */}
                    <nav className="flex items-center gap-2 text-sm text-neutral-400 mb-6 flex-wrap">
                        <Link href="/" className="hover:text-[#C2FF41] transition-colors">Home</Link>
                        <ChevronRight className="w-3.5 h-3.5 flex-shrink-0" />
                        <Link href="/blog" className="hover:text-[#C2FF41] transition-colors">Blog</Link>
                        <ChevronRight className="w-3.5 h-3.5 flex-shrink-0" />
                        <span className="text-white line-clamp-1">{post.title}</span>
                    </nav>

                    <span className="inline-block px-3 py-1.5 rounded-full bg-[#C2FF41]/10 text-[#C2FF41] border border-[#C2FF41]/20 text-xs font-bold uppercase tracking-widest mb-4">
                        {post.category}
                    </span>
                    <h1 className="text-4xl md:text-5xl font-extrabold text-white leading-tight max-w-4xl">
                        {post.title.split(' ').slice(0, -2).join(' ')} <span className="bg-gradient-to-r from-[#C2FF41] to-[#8CEAFF] bg-clip-text text-transparent">{post.title.split(' ').slice(-2).join(' ')}</span>
                    </h1>
                </div>
            </section>

            {/* ── Body ─────────────────────────────────────────────────────────── */}
            <section className="py-14 bg-[#0B0B0B]">
                <div className="container mx-auto px-4 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-10 lg:gap-14">

                        {/* ══════════════════════════════════════════════════════════
                            MAIN ARTICLE COLUMN
                        ══════════════════════════════════════════════════════════ */}
                        <article className="min-w-0">

                            {/* ── Thumbnail ──────────────────────────────────────── */}
                            <div className="relative w-full aspect-[16/9] rounded-3xl overflow-hidden shadow-md mb-8">
                                <Image
                                    src={post.thumbnail}
                                    alt={post.title}
                                    fill
                                    className="object-cover"
                                    priority
                                />
                            </div>

                            {/* ── Meta row ───────────────────────────────────────── */}
                            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-neutral-300 mb-8 pb-8 border-b border-white/10">
                                <div className="flex items-center gap-2">
                                    <div className="relative w-8 h-8 rounded-full overflow-hidden ring-2 ring-[#C2FF41]/20">
                                        <Image src={post.authorAvatar} alt={post.author} fill className="object-cover" />
                                    </div>
                                    <span className="font-semibold text-white">{post.author}</span>
                                </div>
                                <span className="flex items-center gap-1.5 hover:text-white transition-colors">
                                    <Calendar className="w-3.5 h-3.5 text-[#C2FF41]" />
                                    {post.date}
                                </span>
                                <span className="flex items-center gap-1.5 hover:text-white transition-colors">
                                    <Clock className="w-3.5 h-3.5 text-[#C2FF41]" />
                                    {post.readTime} min read
                                </span>
                                <span className="flex items-center gap-1.5 transition-colors">
                                    <Tag className="w-3.5 h-3.5 text-[#C2FF41]" />
                                    <span className="text-[#C2FF41] font-semibold">{post.category}</span>
                                </span>
                            </div>

                            {/* ── Rich Text Content ──────────────────────────────── */}
                            {/*
                                ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
                                ADMIN CRUD INTEGRATION POINT:
                                Replace `post.content` with the HTML string saved by
                                the rich text editor (TipTap / Quill / EditorJS).
                                All heading, paragraph, code, list, and link styles
                                are handled by the `prose` classes below.
                                ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
                            */}
                            <div
                                className="
                                    prose prose-invert max-w-none
                                    prose-headings:font-extrabold
                                    prose-h2:text-2xl prose-h2:mt-10 prose-h2:mb-4 prose-h2:!text-white
                                    prose-h3:text-lg prose-h3:mt-7 prose-h3:mb-3 prose-h3:!text-white
                                    prose-p:leading-[1.85] prose-p:mb-5
                                    prose-a:!text-[#C2FF41] prose-a:font-semibold prose-a:no-underline hover:prose-a:underline
                                    prose-code:bg-white/5 prose-code:!text-[#C2FF41] prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:font-mono prose-code:text-sm
                                    prose-ul:space-y-1.5
                                    prose-img:rounded-2xl prose-img:border prose-img:border-white/5
                                    prose-hr:border-white/10
                                    [&_*]:!text-white
                                "
                                dangerouslySetInnerHTML={{ __html: post.content }}
                            />

                            {/* ── Pull Quote ─────────────────────────────────────── */}
                            <div className="my-10 relative pl-8 border-l-4 border-[#C2FF41] bg-white/5 backdrop-blur-sm rounded-r-3xl py-7 pr-8 shadow-lg shadow-[#C2FF41]/5">
                                <Quote className="absolute top-4 left-2 w-8 h-8 text-[#C2FF41]/20" />
                                <blockquote className="text-2xl md:text-3xl font-extrabold text-white leading-tight mb-4 italic [&_*]:!text-white">
                                    "{post.quote.text}"
                                </blockquote>
                                <div className="flex items-center gap-3">
                                    <span className="w-8 h-0.5 bg-[#C2FF41]" />
                                    <span className="text-sm font-bold text-[#C2FF41] uppercase tracking-widest">— {post.quote.author}</span>
                                </div>
                            </div>

                            {/* ── Gallery ────────────────────────────────────────── */}
                            {post.gallery.length > 0 && (
                                <div className="my-10">
                                    <div className="flex items-center gap-3 mb-5">
                                        <span className="w-6 h-0.5 bg-[#C2FF41]" />
                                        <span className="text-xs font-bold text-[#C2FF41] uppercase tracking-widest">Photo Gallery</span>
                                    </div>
                                    <div className="grid grid-cols-3 gap-3">
                                        {post.gallery.map((img: string, i: number) => (
                                            <div
                                                key={i}
                                                className={`relative rounded-2xl overflow-hidden ${i === 0 ? "col-span-3 aspect-[21/9]" : "aspect-square"} border border-white/5`}
                                            >
                                                <Image
                                                    src={img}
                                                    alt={`Gallery ${i + 1}`}
                                                    fill
                                                    className="object-cover hover:scale-105 transition-transform duration-700"
                                                />
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* ── Tags ───────────────────────────────────────────── */}
                            <div className="mt-10 pt-8 border-t border-white/10 flex flex-wrap items-center gap-2">
                                <span className="text-sm font-bold text-neutral-500 mr-1">Tags:</span>
                                {post.tags.map((tag: string) => (
                                    <span
                                        key={tag}
                                        className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-neutral-300 text-xs font-semibold hover:bg-[#C2FF41]/20 hover:text-[#C2FF41] hover:border-[#C2FF41]/30 transition-colors duration-200 cursor-default"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>

                            {/* ── Share ──────────────────────────────────────────── */}
                            <div className="mt-6 flex flex-wrap items-center gap-3">
                                <span className="text-sm font-bold text-neutral-500">Share:</span>
                                {[
                                    { Icon: Facebook, label: "Facebook", color: "hover:bg-blue-600 hover:text-white" },
                                    { Icon: Twitter, label: "Twitter", color: "hover:bg-sky-500 hover:text-white" },
                                    { Icon: Linkedin, label: "LinkedIn", color: "hover:bg-blue-700 hover:text-white" },
                                    { Icon: Link2, label: "Copy link", color: "hover:bg-neutral-600 hover:text-white" },
                                ].map(({ Icon, label, color }) => (
                                    <button
                                        key={label}
                                        title={label}
                                        className={`w-9 h-9 rounded-xl border border-white/10 bg-white/5 flex items-center justify-center text-neutral-400 ${color} hover:border-transparent transition-all duration-200`}
                                    >
                                        <Icon className="w-4 h-4" />
                                    </button>
                                ))}
                            </div>

                            {/* ── Author Bio ─────────────────────────────────────── */}
                            <div className="mt-10 p-7 rounded-3xl bg-[#111111] border border-white/5 flex items-start gap-5">
                                <div className="relative w-16 h-16 rounded-full overflow-hidden flex-shrink-0 ring-4 ring-[#C2FF41]/10">
                                    <Image src={post.authorAvatar} alt={post.author} fill className="object-cover" />
                                </div>
                                <div>
                                    <p className="text-[10px] font-bold text-[#C2FF41] uppercase tracking-widest mb-0.5">About the Author</p>
                                    <h4 className="text-lg font-extrabold text-white">{post.author}</h4>
                                    <p className="text-sm text-neutral-300 font-medium mb-2">{post.authorRole} at Nexus Digital</p>
                                    <p className="text-sm text-white leading-relaxed">
                                        Part of the Nexus Digital team, writing about web development, design systems, and digital strategy for ambitious businesses.
                                    </p>
                                </div>
                            </div>

                            {/* ── Prev / Next ────────────────────────────────────── */}
                            {(prev || next) && (
                                <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {prev ? (
                                        <Link href={`/blog/${prev.slug}`} className="group flex items-center gap-4 p-5 rounded-2xl border border-white/10 bg-[#111111] hover:border-[#C2FF41]/30 hover:bg-white/5 transition-all duration-300">
                                            <ArrowLeft className="w-5 h-5 text-neutral-500 group-hover:text-[#C2FF41] group-hover:-translate-x-1 transition-all flex-shrink-0" />
                                            <div className="min-w-0">
                                                <p className="text-[10px] font-bold uppercase text-neutral-500 tracking-widest">Previous Post</p>
                                                <p className="text-sm font-bold text-neutral-300 group-hover:text-[#C2FF41] transition-colors truncate">{prev.title}</p>
                                            </div>
                                        </Link>
                                    ) : <div />}
                                    {next && (
                                        <Link href={`/blog/${next.slug}`} className="group flex items-center justify-end gap-4 p-5 rounded-2xl border border-white/10 bg-[#111111] hover:border-[#C2FF41]/30 hover:bg-white/5 transition-all duration-300 text-right">
                                            <div className="min-w-0">
                                                <p className="text-[10px] font-bold uppercase text-neutral-500 tracking-widest">Next Post</p>
                                                <p className="text-sm font-bold text-neutral-300 group-hover:text-[#C2FF41] transition-colors truncate">{next.title}</p>
                                            </div>
                                            <ArrowRight className="w-5 h-5 text-neutral-500 group-hover:text-[#C2FF41] group-hover:translate-x-1 transition-all flex-shrink-0" />
                                        </Link>
                                    )}
                                </div>
                            )}
                        </article>

                        {/* ══════════════════════════════════════════════════════════
                            RIGHT SIDEBAR
                        ══════════════════════════════════════════════════════════ */}
                        <aside>
                            <div className="sticky top-28 space-y-6">

                                {/* ── About / Search Widget ──────────────────────── */}
                                <div className="bg-[#111111] rounded-3xl border border-white/5 shadow-none overflow-hidden hover:border-[#C2FF41]/30 transition-colors duration-300">
                                    <div className="h-1 bg-[#C2FF41]" />
                                    <div className="p-6">
                                        <p className="text-xs font-bold text-[#C2FF41] uppercase tracking-widest mb-4">Search</p>
                                        <div className="relative">
                                            <input
                                                type="text"
                                                placeholder="Search articles..."
                                                className="w-full pl-4 pr-10 py-3 rounded-xl border border-white/10 bg-[#0B0B0B] text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-[#C2FF41]/40 focus:ring-1 focus:ring-[#C2FF41]/40 transition-all"
                                            />
                                            <button className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-[#C2FF41] transition-colors">
                                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                                            </button>
                                        </div>
                                    </div>
                                </div>

                                {/* ── Categories ─────────────────────────────────── */}
                                <div className="bg-[#111111] rounded-3xl border border-white/5 shadow-none overflow-hidden hover:border-[#C2FF41]/30 transition-colors duration-300">
                                    <div className="h-1 bg-[#C2FF41]" />
                                    <div className="p-6">
                                        <p className="text-xs font-bold text-[#C2FF41] uppercase tracking-widest mb-4">Categories</p>
                                        <div className="space-y-1">
                                            {categoryCounts.map(({ name, count }) => (
                                                <Link
                                                    key={name}
                                                    href={`/blog?category=${name}`}
                                                    className={`flex items-center justify-between px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 group ${post.category === name
                                                        ? "bg-[#C2FF41] text-black"
                                                        : "text-neutral-400 hover:bg-[#C2FF41]/10 hover:text-[#C2FF41]"
                                                        }`}
                                                >
                                                    <span className="flex items-center gap-2">
                                                        <ChevronRight className={`w-3.5 h-3.5 ${post.category === name ? "text-black" : "text-neutral-500 group-hover:text-[#C2FF41]"}`} />
                                                        {name}
                                                    </span>
                                                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${post.category === name ? "bg-black/20 text-black" : "bg-white/5 text-neutral-400"}`}>
                                                        {count}
                                                    </span>
                                                </Link>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                {/* ── Recent Posts ───────────────────────────────── */}
                                <div className="bg-[#111111] rounded-3xl border border-white/5 shadow-none overflow-hidden hover:border-[#C2FF41]/30 transition-colors duration-300">
                                    <div className="h-1 bg-[#C2FF41]" />
                                    <div className="p-6">
                                        <p className="text-xs font-bold text-[#C2FF41] uppercase tracking-widest mb-4">Recent Posts</p>
                                        <div className="space-y-4 divide-y divide-white/5">
                                            {recentPosts.map((p) => (
                                                <Link key={p.id} href={`/blog/${p.slug}`} className="group flex items-start gap-3 pt-4 first:pt-0">
                                                    <div className="relative w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 border border-white/5">
                                                        <Image src={p.thumbnail} alt={p.title} fill className="object-cover group-hover:scale-110 transition-transform duration-500" />
                                                    </div>
                                                    <div className="min-w-0 flex-1">
                                                        <p className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest flex items-center gap-1 mb-1">
                                                            <Calendar className="w-2.5 h-2.5" />
                                                            {p.date}
                                                        </p>
                                                        <h4 className="text-sm font-bold text-white group-hover:text-[#C2FF41] transition-colors leading-snug line-clamp-2">
                                                            {p.title}
                                                        </h4>
                                                    </div>
                                                </Link>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                {/* ── Tags ───────────────────────────────────────── */}
                                <div className="bg-[#111111] rounded-3xl border border-white/5 shadow-none overflow-hidden hover:border-[#C2FF41]/30 transition-colors duration-300">
                                    <div className="h-1 bg-[#C2FF41]" />
                                    <div className="p-6">
                                        <p className="text-xs font-bold text-[#C2FF41] uppercase tracking-widest mb-4">Tags</p>
                                        <div className="flex flex-wrap gap-2">
                                            {allTags.map((tag) => (
                                                <span
                                                    key={tag}
                                                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold cursor-default transition-colors duration-200 ${post.tags.includes(tag)
                                                        ? "bg-[#C2FF41] text-black"
                                                        : "bg-white/5 text-neutral-400 border border-white/10 hover:bg-[#C2FF41]/10 hover:text-[#C2FF41] hover:border-[#C2FF41]/30"
                                                        }`}
                                                >
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                {/* ── Back to blog ───────────────────────────────── */}
                                <Link
                                    href="/blog"
                                    className="flex items-center justify-center gap-2 w-full px-6 py-4 rounded-2xl bg-white/5 hover:bg-white/10 text-white font-medium transition-all duration-300 group text-sm border border-white/5 hover:border-white/10"
                                >
                                    <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                                    Back to Blog
                                </Link>
                            </div>
                        </aside>

                    </div>
                </div>
            </section>
        </div>
    );
}
