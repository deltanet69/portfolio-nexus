"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const capabilities = [
    {
        icon: "/new/card1.png",
        title: "User Interface &\nExperience Design",
        description: "Crafting intuitive and engaging user journeys to create seamless digital transformations.",
        link: "/services/ui-ux",
    },
    {
        icon: "/new/card2.png",
        title: "Website & Apps\nDevelopment",
        description: "Building robust, scalable applications tailored for your specific business needs.",
        link: "/services/development",
    },
    {
        icon: "/new/card3.png",
        title: "SEO & Digital\nStrategy",
        description: "Enhancing your online presence and driving growth through data-driven tactics.",
        link: "/services/seo",
    },
];

export default function Capabilities() {
    return (
        <section className="py-24 relative z-10 w-full bg-[#000000]">
            <div className="container mx-auto px-6 lg:px-8">

                <div className="mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold text-[#C2FF41]/50 mb-2 uppercase tracking-tight">
                        NEXUS <br /> <span className="text-white">CAPABILITIES</span>
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {capabilities.map((cap, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.6, delay: index * 0.15 }}
                            className="group flex flex-col justify-between p-8 rounded-[40px] bg-white/5 border border-white/10 backdrop-blur-md hover:bg-[#C2FF41] hover:border-[#C2FF41] transition-all duration-300 min-h-[400px] shadow-lg hover:shadow-[0_0_40px_rgba(194,255,65,0.4)]"
                        >
                            <div>
                                <h3 className="text-3xl font-bold text-white group-hover:text-black mb-4 mt-7 whitespace-pre-line leading-snug transition-colors">
                                    {cap.title}
                                </h3>
                                <p className="text-white/70 mb-20 group-hover:text-black/80 text-md leading-relaxed transition-colors pr-4">
                                    {cap.description}
                                </p>
                            </div>

                            <div className="mt-8 mb-7 flex items-end justify-between">
                                <Link
                                    href={cap.link}
                                    className="inline-flex items-center gap-2 text-white group-hover:text-black font-bold text-lg tracking-wide transition-colors"
                                >
                                    Learn More
                                    <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                                </Link>

                                <div className="w-24 h-24 sm:w-32 sm:h-32 translate-y-4 translate-x-1">
                                    <img
                                        src={cap.icon}
                                        alt={cap.title.replace('\n', ' ')}
                                        className="w-full h-full object-contain filter group-hover:brightness-95 transition-all"
                                    />
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    );
}
