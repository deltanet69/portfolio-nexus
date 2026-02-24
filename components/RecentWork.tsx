"use client";

import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function RecentWork() {
    const [works, setWorks] = useState<any[]>([]);

    useEffect(() => {
        async function fetchWorks() {
            const { data } = await supabase
                .from("projects")
                .select("*")
                .order("created_at", { ascending: false }) // "3 project terakhir" usually means latest
                .limit(3);

            if (data) {
                const mapped = data.map((p: any) => ({
                    ...p,
                    id: p.slug,
                    image: p.cover_image || "/new/bg/footer.png",
                    subTitle: p.description
                }));
                setWorks(mapped);
            }
        }
        fetchWorks();
    }, []);

    return (
        <section className="py-24 relative z-10 w-full overflow-hidden">
            <div className="container mx-auto px-6 lg:px-8">

                {/* Header Section */}
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
                    <div>
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 mb-6 backdrop-blur-sm">
                            <span className="w-2 h-2 rounded-full bg-[#C2FF41]" />
                            <span className="text-xs font-bold text-white/80 uppercase tracking-widest">
                                Our Portfolio
                            </span>
                        </div>

                        <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold uppercase tracking-tight mb-6">
                            <span className="text-[#C2FF41]/50">NEXUS</span><br /> <span className="text-white">RECENT WORK</span>
                        </h2>

                        <p className="text-white/60 text-lg max-w-xl leading-relaxed">
                            We put your ideas and thoughts into action with our innovative solutions.
                        </p>
                    </div>

                    <div className="flex gap-4 pb-2">
                        <Link href="/projects" className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-[#C2FF41] hover:text-black hover:border-[#C2FF41] transition-all group">
                            <ArrowRight className="w-6 h-6 transform -rotate-45 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                        </Link>
                    </div>
                </div>

                {/* Works Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
                    {works.map((work, idx) => (
                        <motion.div
                            key={work.id || idx}
                            initial={{ opacity: 0, scale: 0.92, y: 24 }}
                            whileInView={{ opacity: 1, scale: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.45, delay: idx * 0.1 }}
                            className="group relative rounded-[2rem] overflow-hidden aspect-[4/3] cursor-pointer border border-white/5 bg-[#111111]"
                        >
                            <Link href={`/projects/${work.id}`} className="block w-full h-full">
                                {/* Image */}
                                <img
                                    src={work.image}
                                    alt={work.title}
                                    className="object-cover w-full h-full opacity-80 transition-transform duration-700 group-hover:scale-105 group-hover:opacity-100 absolute inset-0"
                                />

                                {/* Category Badge */}
                                <div className="absolute top-6 left-6 px-4 py-2 bg-black/40 backdrop-blur-md border border-white/10 rounded-full z-20">
                                    <span className="text-xs font-semibold text-white tracking-wide uppercase">{work.category}</span>
                                </div>

                                {/* Year badge */}
                                {work.year && (
                                    <div className="absolute top-6 right-6 px-3 py-1.5 bg-black/40 backdrop-blur-md border border-white/10 rounded-full z-20">
                                        <span className="text-xs font-bold text-[#C2FF41]">{work.year}</span>
                                    </div>
                                )}

                                {/* Dark overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500 pointer-events-none" />

                                {/* Hover info card / Bottom content */}
                                <div className="absolute bottom-6 left-6 right-6 p-6 rounded-[1.5rem] bg-[#111111]/90 backdrop-blur-md border border-white/10 text-white translate-y-4 group-hover:translate-y-0 transition-all duration-500 ease-out shadow-2xl z-20 group-hover:border-[#C2FF41]/50">
                                    <div className="flex justify-between items-center gap-4">
                                        <div className="space-y-1 min-w-0">
                                            <h3 className="text-xl font-bold truncate text-white">{work.title}</h3>
                                            <p className="text-sm text-neutral-400 line-clamp-1">{work.subTitle}</p>
                                            {/* Tags preview */}
                                            {work.tags && work.tags.length > 0 && (
                                                <div className="flex flex-wrap gap-2 pt-2">
                                                    {(work.tags).slice(0, 3).map((tag: string) => (
                                                        <span key={tag} className="text-[10px] font-semibold bg-white/5 text-neutral-300 border border-white/10 rounded-full px-2.5 py-1 tracking-wide">
                                                            {tag}
                                                        </span>
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                        <div className="flex-shrink-0 p-3 bg-[#C2FF41] rounded-full text-black group-hover:scale-110 transition-transform duration-300">
                                            <ArrowUpRight className="w-5 h-5" />
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                    {works.length === 0 && (
                        <div className="col-span-1 md:col-span-2 lg:col-span-3 text-center py-20 text-neutral-500">
                            Loading projects...
                        </div>
                    )}
                </div>

            </div>
        </section>
    );
}
