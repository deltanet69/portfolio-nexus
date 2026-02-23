"use client";

import { useEffect, useRef, useState } from "react";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ArrowRight, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/lib/utils";
import { supabase } from "@/lib/supabase";
import PageHeader from "@/components/PageHeader";

export default function Projects() {
    const [activeCategory, setActiveCategory] = useState<string>("All");
    const [categories, setCategories] = useState<string[]>(["All"]);
    const [projects, setProjects] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const gridRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        async function loadData() {
            setLoading(true);
            const { data } = await supabase
                .from("projects")
                .select("*")
                .order("created_at", { ascending: false });

            if (data) {
                const mapped = data.map((p: any) => ({
                    ...p,
                    id: p.slug, // use slug for links
                    image: p.cover_image || "/new/bg/footer.png",
                    subTitle: p.description
                }));
                setProjects(mapped);

                // Extract unique categories
                const uniqueCats = Array.from(new Set(data.map(p => p.category))).filter(Boolean) as string[];
                setCategories(["All", ...uniqueCats]);
            }
            setLoading(false);
        }
        loadData();
    }, []);

    const filteredProjects =
        activeCategory === "All"
            ? projects
            : projects.filter((p) => p.category === activeCategory);

    const categoryCounts = Object.fromEntries(
        categories.map((cat) => [
            cat,
            cat === "All" ? projects.length : projects.filter((p) => p.category === cat).length,
        ])
    );

    return (
        <div className="flex flex-col w-full bg-[#0B0B0B] min-h-screen">

            {/* 1. Page Header */}
            <PageHeader
                breadcrumb={[
                    { label: "Home", href: "/" },
                    { label: "Portfolio", href: "/projects" },
                ]}
                badge="Our Work"
                title={<>Nexus Digital <br /><span className="text-[#C2FF41]">Portfolio</span></>}
            />

            {/* ── 2. Portfolio Grid ─────────────────────────────────────────────── */}
            <section className="py-24 bg-[#0B0B0B]">
                <div className="container mx-auto px-4 lg:px-8">

                    {/* Section Header */}
                    <div className="text-center max-w-4xl mx-auto mb-14">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-6 font-medium">
                            <CheckCircle2 className="w-4 h-4 text-[#C2FF41]" />
                            <span className="text-xs font-bold text-white uppercase tracking-widest">
                                Selected Projects
                            </span>
                        </div>
                        <h2 className="text-4xl lg:text-5xl font-bold text-white leading-tight mb-5">
                            Work We&apos;re{" "}
                            <span className="text-[#C2FF41]">Proud Of</span>
                        </h2>
                        <p className="text-neutral-400 text-lg leading-relaxed">
                            From startup MVPs to enterprise platforms — here&apos;s a cross-section of
                            what we&apos;ve built, designed, and launched for our clients.
                        </p>
                    </div>

                    {/* Category Filter Tabs */}
                    <div className="flex flex-wrap justify-center gap-2 mb-14">
                        {categories.map((category) => (
                            <button
                                key={category}
                                onClick={() => setActiveCategory(category)}
                                className={cn(
                                    "group flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300",
                                    activeCategory === category
                                        ? "bg-[#C2FF41] text-black shadow-[0_0_15px_rgba(194,255,65,0.2)]"
                                        : "bg-[#111111] border border-white/5 text-neutral-400 hover:border-[#C2FF41]/50 hover:text-white"
                                )}
                            >
                                {category}
                                <span
                                    className={cn(
                                        "inline-flex items-center justify-center w-5 h-5 rounded-full text-xs font-bold transition-colors duration-300",
                                        activeCategory === category
                                            ? "bg-black/20 text-black"
                                            : "bg-white/5 text-neutral-500 group-hover:bg-[#C2FF41] group-hover:text-black"
                                    )}
                                >
                                    {categoryCounts[category] || 0}
                                </span>
                            </button>
                        ))}
                    </div>

                    {loading ? (
                        <div className="py-24 flex items-center justify-center">
                            <div className="w-8 h-8 border-4 border-[#C2FF41]/20 border-t-[#C2FF41] rounded-full animate-spin" />
                        </div>
                    ) : (
                        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            <AnimatePresence mode="popLayout">
                                {filteredProjects.map((project: any, i) => (
                                    <motion.div
                                        key={project.id}
                                        layout
                                        initial={{ opacity: 0, scale: 0.92, y: 24 }}
                                        animate={{ opacity: 1, scale: 1, y: 0 }}
                                        exit={{ opacity: 0, scale: 0.92, y: 12 }}
                                        transition={{ duration: 0.45, delay: i * 0.05 }}
                                        className="group relative rounded-3xl overflow-hidden aspect-[4/3] cursor-pointer border border-white/5 bg-[#111111]"
                                    >
                                        <Link href={`/projects/${project.id}`} className="block w-full h-full">
                                            {/* Image */}
                                            <Image
                                                src={project.image}
                                                alt={project.title}
                                                fill
                                                className="object-cover opacity-80 transition-transform duration-700 group-hover:scale-105 group-hover:opacity-100"
                                            />

                                            {/* Category Badge */}
                                            <div className="absolute top-6 left-6 px-4 py-2 bg-black/40 backdrop-blur-md border border-white/10 rounded-full z-20">
                                                <span className="text-xs font-semibold text-white tracking-wide uppercase">{project.category}</span>
                                            </div>

                                            {/* Year badge */}
                                            <div className="absolute top-6 right-6 px-3 py-1.5 bg-black/40 backdrop-blur-md border border-white/10 rounded-full z-20">
                                                <span className="text-xs font-bold text-[#C2FF41]">{project.year}</span>
                                            </div>

                                            {/* Dark overlay */}
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500" />

                                            {/* Hover info card / Bottom content */}
                                            <div className="absolute bottom-6 left-6 right-6 p-6 rounded-[1.5rem] bg-[#111111]/90 backdrop-blur-md border border-white/10 text-white translate-y-4 group-hover:translate-y-0 transition-all duration-500 ease-out shadow-2xl z-20 group-hover:border-[#C2FF41]/50">
                                                <div className="flex justify-between items-center gap-4">
                                                    <div className="space-y-1 min-w-0">
                                                        <h3 className="text-xl font-bold truncate text-white">{project.title}</h3>
                                                        <p className="text-sm text-neutral-400 line-clamp-1">{project.subTitle}</p>
                                                        {/* Tags preview */}
                                                        <div className="flex flex-wrap gap-2 pt-2">
                                                            {(project.tags || []).slice(0, 3).map((tag: string) => (
                                                                <span key={tag} className="text-[10px] font-semibold bg-white/5 text-neutral-300 border border-white/10 rounded-full px-2.5 py-1 tracking-wide">
                                                                    {tag}
                                                                </span>
                                                            ))}
                                                        </div>
                                                    </div>
                                                    <div className="flex-shrink-0 p-3 bg-[#C2FF41] rounded-full text-black group-hover:scale-110 transition-transform duration-300">
                                                        <ArrowUpRight className="w-5 h-5" />
                                                    </div>
                                                </div>
                                            </div>
                                        </Link>
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                        </div>
                    )}

                    {/* Empty state */}
                    {filteredProjects.length === 0 && !loading && (
                        <div className="text-center py-20 text-neutral-500 bg-[#111111] rounded-3xl border border-white/5 mt-8">
                            No projects found in this category.
                        </div>
                    )}
                </div>
            </section>

            {/* ── 3. Stats Bar ──────────────────────────────────────────────────── */}
            <section className="py-16 bg-[#111111] border-y border-white/5">
                <div className="container mx-auto px-4 lg:px-8">
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
                        {[
                            { number: "50+", label: "Projects Showcased" },
                            { number: "8", label: "Specialisations" },
                            { number: "7+", label: "Years Experience" },
                            { number: "20+", label: "Happy Clients" },
                        ].map(({ number, label }) => (
                            <div key={label} className="space-y-2 group">
                                <p className="text-4xl lg:text-5xl font-extrabold text-white group-hover:text-[#C2FF41] transition-colors">{number}</p>
                                <p className="text-xs uppercase tracking-widest font-semibold text-neutral-500">{label}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── 4. CTA ────────────────────────────────────────────────────────── */}
            <section
                className="relative w-full py-28 overflow-hidden"
                style={{
                    backgroundImage: "url('/new/bgai.png')",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                }}
            >
                <div className="absolute inset-0 bg-black/60" />
                <div className="absolute -bottom-20 -right-20 w-96 h-96 rounded-full bg-[#C2FF41]/10 blur-3xl pointer-events-none" />

                <div className="relative z-10 container mx-auto px-4 lg:px-8 text-center">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 mb-6 backdrop-blur-sm">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#C2FF41] animate-pulse" />
                        <span className="text-sm font-bold text-white uppercase tracking-widest">Let&apos;s Work Together</span>
                    </div>
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6 mt-2">
                        Ready to Build Something{" "}
                        <span className="text-[#C2FF41]">Great?</span>
                    </h2>
                    <p className="text-neutral-300 text-lg leading-relaxed mb-10 max-w-xl mx-auto">
                        Your project could be next. Let&apos;s talk about turning your vision into a
                        polished, high-performing digital product.
                    </p>
                    <Link
                        href="/contact"
                        className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#C2FF41] hover:bg-[#a9e62b] text-black font-bold transition-all duration-300 group shadow-[0_0_20px_rgba(194,255,65,0.3)]"
                    >
                        Start a Project
                        <span className="flex items-center justify-center w-8 h-8 rounded-full bg-black/20 group-hover:bg-black/30 transition-colors">
                            <ArrowRight className="w-4 h-4 text-black group-hover:-rotate-45 transition-transform duration-300" />
                        </span>
                    </Link>
                </div>
            </section>

        </div>
    );
}
