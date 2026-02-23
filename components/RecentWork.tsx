"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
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
                .eq("is_published", true)
                .order("order_index", { ascending: true })
                .limit(4);
            if (data) setWorks(data);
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
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
                    {works.map((work, idx) => (
                        <motion.div
                            key={work.id || idx}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.6, delay: idx * 0.2 }}
                            className="group relative rounded-[40px] overflow-hidden bg-white/5 border border-white/10 aspect-[4/3] md:aspect-auto md:h-[500px]"
                        >
                            {/* Image background */}
                            <div
                                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                                style={{ backgroundImage: `url(${work.images?.[0] || work.thumbnail || "/new/bg/footer.png"})` }}
                            />

                            {/* Overlay Gradient */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

                            {/* Tag / Category */}
                            <div className="absolute top-6 left-6 flex gap-2">
                                {work.category && (
                                    <span className="px-4 py-2 rounded-full bg-[#C2FF41] text-black text-xs font-bold uppercase tracking-wider shadow-lg">
                                        {work.category}
                                    </span>
                                )}
                            </div>

                            {/* Content Bottom */}
                            <div className="absolute bottom-0 left-0 right-0 p-8 flex flex-col justify-end transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                                {work.client_name && (
                                    <p className="text-white/60 mb-2 uppercase text-sm tracking-widest">{work.client_name}</p>
                                )}
                                <h3 className="text-3xl font-bold text-white mb-6 group-hover:text-[#C2FF41] transition-colors">
                                    {work.title}
                                </h3>

                                {/* View Project Button */}
                                <div className="overflow-hidden h-0 group-hover:h-auto opacity-0 group-hover:opacity-100 transition-all duration-500 delay-100">
                                    <Link href="/projects" className="inline-flex items-center gap-2 text-white font-bold hover:text-[#C2FF41] transition-colors">
                                        View Portfolio <ArrowRight className="w-5 h-5" />
                                    </Link>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                    {works.length === 0 && (
                        <div className="col-span-1 md:col-span-2 text-center py-20 text-neutral-500">
                            Loading projects...
                        </div>
                    )}
                </div>

            </div>
        </section>
    );
}
