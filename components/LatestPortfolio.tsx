"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/lib/utils";
import { CATEGORIES as STATIC_CATEGORIES } from "@/lib/portfolio-data";
import { supabase } from "@/lib/supabase";

export function LatestPortfolio() {
    const [activeCategory, setActiveCategory] = useState<string>("All");
    const [categories, setCategories] = useState<string[]>(["All"]);
    const [projects, setProjects] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    React.useEffect(() => {
        async function loadData() {
            const { data } = await supabase
                .from("projects")
                .select("*")
                .order("created_at", { ascending: false });

            if (data) {
                const mapped = data.map((p: any) => ({
                    ...p,
                    image: p.cover_image || "/bghero.png",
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

    if (loading) return <div className="py-24 flex items-center justify-center"><div className="w-8 h-8 border-4 border-[#FD0001]/20 border-t-[#FD0001] rounded-full animate-spin" /></div>;

    return (
        <section className="py-24 bg-neutral-50 dark:bg-neutral-950">
            <div className="container mx-auto px-4 lg:px-8">

                {/* Header */}
                <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
                    <h2 className="text-4xl md:text-5xl font-bold text-neutral-900 dark:text-white">
                        <span className="text-transparent bg-clip-text bg-gradient-to-r to-[#C01718] from-[#FD0001]">
                            Nexus
                        </span>{" "}
                        Recent Works
                    </h2>
                    <p className="text-neutral-600 dark:text-neutral-400 text-lg">
                        We put your ideas and thus your wishes in the form imagination to digital
                        products that inspires you and your customers.
                    </p>
                </div>

                {/* Filter Tabs */}
                <div className="flex flex-wrap justify-center gap-2 mb-12">
                    {categories.map((category) => (
                        <button
                            key={category}
                            onClick={() => setActiveCategory(category)}
                            className={cn(
                                "px-6 py-3 rounded-full text-sm font-semibold transition-all duration-300",
                                activeCategory === category
                                    ? "bg-gradient-to-r from-[#FD0001] to-[#C51717] text-white shadow-lg shadow-red-500/25"
                                    : "bg-white dark:bg-neutral-900 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800"
                            )}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                {/* Projects Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <AnimatePresence mode="popLayout">
                        {filteredProjects.map((project: any) => (
                            <motion.div
                                key={project.id}
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.6 }}
                                className="group relative rounded-[2rem] overflow-hidden aspect-[4/3] cursor-pointer"
                            >
                                <Link href={`/projects/${project.id}`} className="block w-full h-full">
                                    <Image
                                        src={project.image}
                                        alt={project.title}
                                        fill
                                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                                    />

                                    {/* Category Badge */}
                                    <div className="absolute top-6 left-6 px-5 py-2 bg-black/20 backdrop-blur-sm border border-white/20 rounded-full z-20">
                                        <span className="text-sm text-white tracking-wide">{project.category}</span>
                                    </div>

                                    {/* Overlay */}
                                    <div className="absolute inset-0 bg-black/10 group-hover:bg-black/50 transition-colors duration-500" />

                                    {/* Hover Card */}
                                    <div className="absolute bottom-6 left-6 right-6 p-6 md:p-8 rounded-[1.5rem] bg-gradient-to-r from-[#FD0001] to-[#C51717] text-white opacity-0 translate-y-8 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-700 ease-out shadow-xl shadow-red-900/20 z-20">
                                        <div className="flex justify-between items-center">
                                            <div className="space-y-1">
                                                <h3 className="text-xl font-bold">{project.title}</h3>
                                                <p className="text-sm opacity-90 line-clamp-1">{project.subTitle}</p>
                                            </div>
                                            <div className="p-3 bg-white/20 rounded-full group-hover:bg-white text-white group-hover:text-[#FD0001] transition-colors duration-300">
                                                <ArrowUpRight className="w-6 h-6" />
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>

                {/* View All CTA */}
                <div className="text-center mt-12">
                    <Link
                        href="/projects"
                        className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#111111] hover:bg-[#FD0001] text-white font-medium transition-all duration-300 group"
                    >
                        View All Projects
                        <span className="flex items-center justify-center w-8 h-8 rounded-full bg-white/20 group-hover:bg-white/30 transition-colors">
                            <ArrowUpRight className="w-4 h-4 text-white" />
                        </span>
                    </Link>
                </div>

            </div>
        </section>
    );
}
