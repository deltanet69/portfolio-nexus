"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function Hero() {
    return (
        <div
            className="relative min-h-screen flex items-center overflow-hidden pt-20"
            style={{
                backgroundImage: "url('/new/bg2.png')",
                backgroundSize: "cover",
                backgroundPosition: "center",
            }}
        >
            {/* Optional dark gradient overlay to ensure text readability */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent z-0"></div>

            <div className="container mx-auto px-6 lg:px-8 relative z-10 w-full flex flex-col lg:flex-row items-center">

                {/* Left Content */}
                <motion.div
                    className="flex-1 space-y-8 text-left max-w-2xl"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm">
                        <span className="w-2 h-2 rounded-full bg-[#C2FF41] animate-pulse" />
                        <span className="text-xs font-bold text-[#C2FF41] uppercase tracking-widest">
                            Digital Excellence
                        </span>
                    </div>

                    <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.1]">
                        Your digital solution <span className="bg-gradient-to-r from-[#C2FF41] to-[#8CEAFF] bg-clip-text text-transparent">starts here.</span>
                    </h1>

                    <p className="text-lg md:text-xl text-white/90 max-w-lg leading-relaxed">
                        We believe great digital products are born at the intersection of beauty and function.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center gap-4 pt-4">
                        <Link
                            href="/contact"
                            className="w-full sm:w-auto px-8 py-4 bg-[#C2FF41] text-black font-bold rounded-full hover:bg-white transition-colors flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(194,255,65,0.3)] hover:shadow-[0_0_30px_rgba(194,255,65,0.6)]"
                        >
                            Get Quote
                        </Link>

                        <Link
                            href="/contact"
                            className="w-full sm:w-auto px-8 py-4 bg-white/5 backdrop-blur-md border border-white/20 text-white font-bold rounded-full hover:bg-white/10 transition-colors flex items-center justify-center gap-2"
                        >
                            Enquire Now
                            <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>
                </motion.div>

                {/* Right Content / Visual Placeholder */}
                {/* The visual is already handled by the background image /new/hero.png as requested, 
            but if an explicit right side element is needed, it goes here */}
                <div className="flex-1 hidden lg:block">
                    {/* Empty Space to let the background image shine on the right side */}
                </div>

            </div>
        </div>
    );
}
