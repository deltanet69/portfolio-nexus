"use client";

import { motion } from "framer-motion";
import { Award, MonitorCheck, Handshake, ArrowRight } from "lucide-react";
import Link from "next/link";

const reasons = [
    {
        icon: Award,
        title: "7+ Years of Experience",
        description: "We have proven expertise across various industries, delivering impactful digital solutions.",
    },
    {
        icon: MonitorCheck,
        title: "End-to-End Execution",
        description: "From concept and design to development and launch, we handle everything seamlessly.",
    },
    {
        icon: Handshake,
        title: "A Long-Term Partner",
        description: "We believe in growing together, offering continued support and optimization for your success.",
    },
];

export default function WhyChooseUsSection() {
    return (
        <section className="py-24 relative w-full overflow-hidden bg-[#000000]">
            <div className="container mx-auto px-6 lg:px-8 relative z-10">

                {/* Header Content */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-8">
                    <div>
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 mb-6 backdrop-blur-sm">
                            <span className="w-2 h-2 rounded-full bg-[#C2FF41]" />
                            <span className="text-xs font-bold text-white/80 uppercase tracking-widest">
                                Our Value Proposition
                            </span>
                        </div>

                        <h2 className="text-4xl md:text-5xl lg:text-5xl font-extrabold uppercase tracking-tight mb-4">
                            <span className="text-[#C2FF41]/50">WHY CHOOSE</span> <br className="hidden md:block" />
                            <span className="text-white">NEXUS SERVICES?</span>
                        </h2>

                        <p className="text-white/60 text-lg max-w-xl leading-relaxed">
                            We put your ideas and thoughts into action with our innovative solutions.
                        </p>
                    </div>

                    <Link
                        href="/contact"
                        className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#C2FF41] text-black font-bold rounded-full hover:bg-white transition-colors shadow-[0_0_20px_rgba(194,255,65,0.3)] hover:shadow-[0_0_30px_rgba(194,255,65,0.6)] whitespace-nowrap"
                    >
                        Let&apos;s connect with us
                        <ArrowRight className="w-5 h-5" />
                    </Link>
                </div>

                {/* Bento Grid / 3 Cards Horizontal */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
                    {reasons.map((reason, idx) => {
                        const Icon = reason.icon;
                        return (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ duration: 0.6, delay: idx * 0.2 }}
                                className="group flex flex-col p-8 md:p-10 rounded-[40px] bg-white/5 border border-white/10 backdrop-blur-md hover:bg-white/10 hover:border-[#C2FF41]/30 transition-all duration-300 shadow-lg relative overflow-hidden h-full"
                            >
                                {/* Large Background Icon for aesthetics */}
                                <Icon className="absolute -bottom-10 -right-10 w-48 h-48 text-white/5 group-hover:text-[#C2FF41]/10 transition-colors duration-500 transform -rotate-12" />

                                <div className="w-16 h-16 rounded-full bg-white/10 border border-white/20 flex items-center justify-center mb-8 group-hover:bg-[#C2FF41] group-hover:border-[#C2FF41] transition-all duration-500 relative z-10">
                                    <Icon className="w-8 h-8 text-white group-hover:text-black transition-colors duration-500" />
                                </div>

                                <div className="relative z-10 mt-auto">
                                    <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-[#C2FF41] transition-colors">
                                        {reason.title}
                                    </h3>
                                    <p className="text-white/60 leading-relaxed group-hover:text-white/80 transition-colors">
                                        {reason.description}
                                    </p>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>

            </div>
        </section>
    );
}
