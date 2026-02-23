"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Menu, X, BotMessageSquare } from "lucide-react";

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
            <div className="container mx-auto px-6 lg:px-8 flex items-center justify-between">
                {/* Logo Section */}
                <Link href="/" className="flex items-center cursor-pointer z-50 bg-white/5 border border-white/10 backdrop-blur-md px-6 py-2 rounded-xl shadow-lg">
                    <div className="relative h-10 w-32 md:h-12 md:w-36 overflow-hidden">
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
                    className="lg:hidden text-white z-50"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6 text-[#C2FF41]" />}
                </button>

                {/* Mobile Navigation Dropdown */}
                <div
                    className={`lg:hidden fixed inset-0 bg-black/95 backdrop-blur-xl z-40 flex flex-col items-center justify-center transition-all duration-300 ${isMobileMenuOpen
                        ? "opacity-100 pointer-events-auto"
                        : "opacity-0 pointer-events-none"
                        }`}
                >
                    <nav className="flex flex-col items-center gap-8">
                        {navLinks.map((link) => {
                            const active = isActive(link.href);
                            return (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className={`text-2xl transition-colors ${active
                                            ? "text-[#C2FF41] font-bold"
                                            : "text-white font-normal hover:text-[#C2FF41]"
                                        }`}
                                >
                                    {link.name}
                                </Link>
                            );
                        })}
                        <Link
                            href="/contact"
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="flex items-center gap-3 px-8 py-3 bg-transparent border border-[#C2FF41] text-[#C2FF41] text-lg font-bold rounded-full mt-4 hover:bg-[#C2FF41] hover:text-black transition-colors"
                        >
                            <BotMessageSquare className="w-6 h-6" />
                            Contact Us
                        </Link>
                    </nav>
                </div>
            </div>
        </div>
    );
}
