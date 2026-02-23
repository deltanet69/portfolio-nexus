"use client";

import Link from "next/link";
import { motion } from "framer-motion";

interface BreadcrumbItem {
    label: string;
    href?: string;
}

interface PageHeaderProps {
    breadcrumb: BreadcrumbItem[];
    badge?: string;
    title: React.ReactNode;
}

export default function PageHeader({ breadcrumb, badge, title }: PageHeaderProps) {
    return (
        <section
            className="relative w-full overflow-hidden pt-40 pb-20"
            style={{
                backgroundImage: "url('/new/pageheader.png')",
                backgroundSize: "cover",
                backgroundPosition: "center",
            }}
        >
            <div className="absolute inset-0 bg-black/40 z-0"></div>

            <div className="container mx-auto px-6 lg:px-8 relative z-10 w-full">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="flex flex-col items-start gap-8"
                >
                    {/* Breadcrumbs */}
                    <nav className="flex items-center gap-2 text-sm font-medium">
                        {breadcrumb.map((item, idx) => {
                            const isLast = idx === breadcrumb.length - 1;
                            return (
                                <div key={idx} className="flex items-center gap-2">
                                    {isLast ? (
                                        <span className="text-[#C2FF41] font-bold">{item.label}</span>
                                    ) : (
                                        <>
                                            <Link href={item.href || "/"} className="text-white hover:text-[#C2FF41] transition-colors">
                                                {item.label}
                                            </Link>
                                            <span className="text-white/40">/</span>
                                        </>
                                    )}
                                </div>
                            );
                        })}
                    </nav>

                    {/* Badge */}
                    {badge && (
                        <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full border border-white/20 backdrop-blur-sm bg-transparent">
                            <span className="w-2.5 h-2.5 rounded-full bg-[#C2FF41]"></span>
                            <span className="text-sm font-bold text-white tracking-wide">{badge}</span>
                        </div>
                    )}

                    {/* Title */}
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
                        {title}
                    </h1>
                </motion.div>
            </div>
        </section>
    );
}
