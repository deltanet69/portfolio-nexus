"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { format } from "date-fns";

export default function NewsInsights() {
    const [activeTab, setActiveTab] = useState("All");
    const [posts, setPosts] = useState<any[]>([]);
    const [categories, setCategories] = useState<string[]>([]);

    useEffect(() => {
        async function fetchPosts() {
            const { data } = await supabase
                .from("blog_posts")
                .select("*")
                .eq("is_published", true)
                .order("published_at", { ascending: false })
                .limit(6);

            if (data) {
                const mappedPosts = data.map(p => ({
                    ...p,
                    date: p.published_at ? format(new Date(p.published_at), "MMM dd, yyyy") : "Draft",
                }));
                setPosts(mappedPosts);

                // Get unique categories
                const uniqueCats = Array.from(new Set(data.map(p => p.category).filter(Boolean))) as string[];
                setCategories(["All", ...uniqueCats]);
            }
        }
        fetchPosts();
    }, []);

    const filteredPosts = posts.filter(p => activeTab === "All" || p.category === activeTab).slice(0, 3);

    return (
        <section className="py-24 relative w-full overflow-hidden bg-transparent ">
            <div className="container mx-auto px-6 lg:px-8 relative z-10">

                {/* Header Content */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-8">
                    <div>
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 mb-6 backdrop-blur-sm">
                            <span className="w-2 h-2 rounded-full bg-[#C2FF41]" />
                            <span className="text-xs font-bold text-white/80 uppercase tracking-widest">
                                Our Blog
                            </span>
                        </div>

                        <h2 className="text-4xl md:text-5xl lg:text-5xl font-extrabold uppercase tracking-tight mb-4">
                            <span className="text-[#C2FF41]/50">NEXUS</span> <br className="hidden md:block" />
                            <span className="text-white">NEWS & INSIGHTS</span>
                        </h2>

                        <p className="text-white/60 text-lg max-w-xl leading-relaxed mt-5">
                            Web development, design, and digital strategy — straight from the Nexus team.
                        </p>
                    </div>

                    <Link
                        href="/blog"
                        className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#C2FF41] text-black font-bold rounded-full hover:bg-white transition-colors shadow-[0_0_20px_rgba(194,255,65,0.3)] hover:shadow-[0_0_30px_rgba(194,255,65,0.6)] whitespace-nowrap"
                    >
                        Read More
                        <ArrowRight className="w-5 h-5" />
                    </Link>
                </div>

                {/* Categories Tabs */}
                {categories.length > 1 && (
                    <div className="flex flex-wrap gap-4 mb-10">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setActiveTab(cat)}
                                className={`px-6 py-2 rounded-full text-sm font-bold tracking-wide transition-all ${activeTab === cat
                                    ? "bg-[#C2FF41] text-black shadow-[0_0_15px_rgba(194,255,65,0.4)]"
                                    : "bg-white/5 text-white/60 hover:text-white hover:bg-white/10 border border-white/10"
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                )}

                {/* Blog Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredPosts.map((post, idx) => (
                        <motion.div
                            key={post.id || idx}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.6, delay: idx * 0.15 }}
                            className="group flex flex-col bg-white/5 rounded-[30px] overflow-hidden border border-white/10 hover:border-[#C2FF41]/50 transition-colors duration-500 hover:shadow-2xl hover:shadow-[#C2FF41]/5"
                        >
                            {/* Image Container */}
                            <div className="relative aspect-[4/3] overflow-hidden">
                                <img
                                    src={post.thumbnail || post.cover_image || "/new/bg/footer.png"}
                                    alt={post.title}
                                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out opacity-80 group-hover:opacity-100"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-transparent opacity-100" />
                                <div className="absolute top-4 left-4 z-10">
                                    <span className="px-4 py-1.5 rounded-full bg-black/40 backdrop-blur-md border border-white/10 text-white text-xs font-bold uppercase tracking-wider shadow-sm">
                                        {post.category}
                                    </span>
                                </div>
                            </div>

                            {/* Content */}
                            <div className="p-6 pt-4 flex flex-col flex-grow bg-[#111111]">
                                <div className="flex items-center gap-3 text-xs text-neutral-400 mb-4 font-medium">
                                    <span>{post.date}</span>
                                    <span className="text-white/20">•</span>
                                    <span className="flex items-center gap-1.5 text-[#C2FF41]">
                                        {post.author || "Nexus Admin"}
                                    </span>
                                </div>

                                <h3 className="text-xl font-bold text-white mb-6 group-hover:text-[#C2FF41] transition-colors line-clamp-2">
                                    {post.title}
                                </h3>

                                <div className="mt-auto">
                                    <Link href={`/blog/${post.slug || ""}`} className="inline-flex items-center gap-2 text-xs font-bold text-[#C2FF41] group-hover:gap-3 transition-all duration-300">
                                        Read more
                                        <ArrowRight className="w-4 h-4" />
                                    </Link>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                    {posts.length === 0 && (
                        <div className="col-span-1 md:col-span-3 text-center py-20 text-neutral-500">
                            Loading insights...
                        </div>
                    )}
                </div>

            </div>
        </section>
    );
}
