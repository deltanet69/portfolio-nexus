"use client";

import Link from "next/link";

export default function ServicesBar() {
    return (
        <div className="w-full  relative z-20">
            <div className="container mx-auto px-6 lg:px-8 lg:py-7">
                <div className="flex flex-col md:flex-row items-center justify-between py-6 gap-6">
                    <div className="flex flex-wrap items-center gap-4">
                        {["UI UX Design", "Web Development", "Apps Development"].map((service, idx) => (
                            <div
                                key={idx}
                                className="px-6 py-2 rounded-full border border-white/30 text-white/90 text-sm font-medium hover:bg-white/10 transition-colors cursor-pointer"
                            >
                                {service}
                            </div>
                        ))}
                    </div>

                    <Link
                        href="/projects"
                        className="text-[#C2FF41] text-sm font-bold hover:text-white transition-colors tracking-wide"
                    >
                        See Our Portfolio
                    </Link>
                </div>
            </div>
        </div>
    );
}
