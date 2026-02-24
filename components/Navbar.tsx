"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Menu, X, BotMessageSquare } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
    const pathname = usePathname();
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navLinks = [
        { name: "Home", href: "/" },
        { name: "About Us", href: "/about" }, // According to the screenshot
        { name: "Our Services", href: "/services" },
        { name: "Portfolio", href: "/projects" },
        { name: "Blog", href: "/blog" },
    ];

    const isActive = (path: string) => {
        if (path === "/") {
            return pathname === "/";
        }
        return pathname?.startsWith(path);
    };

    return (
        <div
            className={`fixed top-0 w-full z-[150] transition-all duration-300 ${isScrolled ? "py-4" : "py-7"
                }`}
        >
            <div className="container mx-auto px-6 lg:px-6 flex items-center justify-between">
                {/* Logo Section */}
                <Link href="/" className="flex items-center cursor-pointer z-50 bg-white/5 border border-white/10 backdrop-blur-md px-6 py-2 rounded-xl shadow-lg">
                    <div className="relative h-10 w-32 md:h-12 md:w-30 overflow-hidden">
                        <img
                            src="/new/logo.png"
                            alt="Nexus Digital"
                            className="object-contain h-full w-full"
                        />
                    </div>
                </Link>

                {/* Desktop Navigation (Floating Pills Glassmorphism) */}
                <div className="hidden lg:flex flex-1 justify-center">
                    <nav className="flex items-center gap-8 bg-white/5 border border-white/10 backdrop-blur-md px-12 py-5 rounded-xl shadow-lg">
                        {navLinks.map((link) => {
                            const active = isActive(link.href);
                            return (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    className={`text-lg transition-colors ${active
                                        ? "text-[#C2FF41] font-bold"
                                        : "text-white font-normal hover:text-[#C2FF41]"
                                        }`}
                                >
                                    {link.name}
                                </Link>
                            );
                        })}
                    </nav>
                </div>

                {/* Desktop CTA */}
                <div className="hidden lg:flex items-center z-50">
                    <Link
                        href="/contact"
                        className="p-4 bg-transparent border border-white/20 text-[#C2FF41] rounded-full hover:bg-[#C2FF41] hover:text-black hover:border-[#C2FF41] transition-all shadow-lg"
                        title="Contact Us"
                    >
                        <BotMessageSquare className="w-6 h-6" />
                    </Link>
                </div>

                {/* Mobile Menu Toggle */}
                <button
                    className={`lg:hidden flex items-center justify-center z-50 transition-all ${isMobileMenuOpen ? "text-white" : "text-[#C2FF41] bg-white/5 border border-white/10 backdrop-blur-md px-3 py-2 rounded-xl shadow-lg"}`}
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    {isMobileMenuOpen ? <X className="w-10 h-10 mr-1 " /> : <Menu className="w-7 h-7" />}
                </button>

                {/* Mobile Navigation Dropdown */}
                <AnimatePresence>
                    {isMobileMenuOpen && (
                        <motion.div
                            initial={{ opacity: 0, y: -20, filter: "blur(10px)" }}
                            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                            exit={{ opacity: 0, y: -20, filter: "blur(10px)" }}
                            transition={{ duration: 0.4, ease: "easeOut" }}
                            className="lg:hidden fixed inset-0 bg-black/50 backdrop-blur-xl z-40 flex flex-col items-center justify-start pt-36"
                        >
                            <nav className="flex flex-col items-center gap-8 w-full">
                                {navLinks.map((link, i) => {
                                    const active = isActive(link.href);
                                    return (
                                        <motion.div
                                            key={link.name}
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: 20 }}
                                            transition={{ duration: 0.3, delay: 0.1 + i * 0.05, ease: "easeOut" }}
                                        >
                                            <Link
                                                href={link.href}
                                                onClick={() => setIsMobileMenuOpen(false)}
                                                className={`text-4xl transition-colors block text-center ${active
                                                    ? "text-[#C2FF41] font-bold"
                                                    : "text-white font-normal hover:text-[#C2FF41]"
                                                    }`}
                                            >
                                                {link.name}
                                            </Link>
                                        </motion.div>
                                    );
                                })}
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: 20 }}
                                    transition={{ duration: 0.3, delay: 0.1 + navLinks.length * 0.05, ease: "easeOut" }}
                                    className="mt-10 w-full flex justify-center px-6"
                                >
                                    <Link
                                        href="/contact"
                                        onClick={() => setIsMobileMenuOpen(false)}
                                        className="flex items-center justify-center mt-60 gap-3 w-full max-w-[280px] py-4 bg-transparent border border-[#C2FF41] text-[#C2FF41] text-lg font-bold rounded-full hover:bg-[#C2FF41] hover:text-black transition-colors"
                                    >
                                        <BotMessageSquare className="w-6 h-6" />
                                        Contact Us
                                    </Link>
                                </motion.div>
                            </nav>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}
