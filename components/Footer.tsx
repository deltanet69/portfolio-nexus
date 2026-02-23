"use client";

import Link from "next/link";
import { Facebook, Instagram, Linkedin, ArrowRight, Send } from "lucide-react";

export default function Footer() {
    const quickLinks = [
        { name: "Home", href: "/" },
        { name: "About Nexus", href: "/about" },
        { name: "Our Services", href: "/services" },
        { name: "Portfolio / Projects", href: "/projects" },
        { name: "Get Quotes", href: "/contact" },
    ];

    return (
        <footer className="bg-[#0C0C0C] text-white relative border-t border-white/10 z-10 w-full overflow-hidden pt-10 pb-10">
            <div className="container mx-auto px-6 lg:px-8">

                <div className="flex flex-col lg:flex-row gap-5 lg:gap-5 mb-20">

                    {/* Left Column (30%) - Brand Info */}
                    <div
                        className=" bg-black lg:w-[65%] flex flex-col justify-between p-12 rounded-4xl relative overflow-hidden"
                        style={{
                            backgroundImage: "url('/new/bgfooter.png')",
                            backgroundSize: "cover",
                            backgroundPosition: "center",
                        }}
                    >
                        {/* Optional overlay for better text readability */}
                        <div className="absolute inset-0 bg-black/20 z-0"></div>

                        <div className="relative z-10 border-b border-white/10">
                            <h2 className="text-4xl md:text-5xl text-white/50 font-medium mb-10 tracking-tight leading-tight">
                                Let&apos;s Build <br /> <span className="text-white">Something Amazing!</span>
                            </h2>
                        </div>
                        <div className="relative z-10">
                            <Link href="/" className="inline-block mb-8">
                                <div className="relative h-12 w-40 overflow-hidden">
                                    <img src="/new/logo.png" alt="Nexus Digital" className="object-contain h-full w-full" />
                                </div>
                            </Link>

                            <p className="text-white/60 text-md leading-relaxed max-w-sm">
                                Your digital solution partner. We believe great digital products are born at the intersection of beauty and function.
                            </p>
                        </div>
                    </div>

                    {/* Right Column (70%) - Links & CTA */}
                    <div className=" bg-black lg:w-[35%] grid grid-cols-1 md:grid-cols-1 gap-12 rounded-4xl p-12">

                        {/* Quick Links */}
                        <div>
                            <h3 className="text-2xl font-bold mb-4 text-white">Quick Links</h3>
                            <ul className="space-y-2">
                                {quickLinks.map((link, idx) => (
                                    <li key={idx}>
                                        <Link
                                            href={link.href}
                                            className="group text-lg flex items-center gap-3 text-white/70 hover:text-white transition-colors"
                                        >
                                            <span className="w-1.5 h-1.5 rounded-full bg-[#C2FF41] group-hover:scale-150 transition-transform"></span>
                                            <span className="font-medium">{link.name}</span>
                                        </Link>
                                    </li>
                                ))}
                            </ul>

                            {/* Social Media */}
                            <div className="mt-12 flex gap-4">
                                {[
                                    { icon: Facebook, label: "Facebook" },
                                    { icon: Instagram, label: "Instagram" },
                                    { icon: Linkedin, label: "LinkedIn" },
                                ].map((social, idx) => {
                                    const Icon = social.icon;
                                    return (
                                        <a
                                            key={idx}
                                            href="#"
                                            rel="noreferrer"
                                            target="_blank"
                                            className="w-13 h-13 justify-center text-[#C2FF41] hover:bg-[#C2FF41] hover:text-black hover:border-[#C2FF41] transition-all"
                                        >
                                            <span className="sr-only">{social.label}</span>
                                            <Icon className="w-8 h-8" />
                                        </a>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Newsletter */}
                        <div>
                            <h3 className="text-xl font-bold mb-4 text-white">Don&apos;t Miss an Update</h3>

                            <form className="relative flex items-center w-full mb-6" onSubmit={(e) => e.preventDefault()}>
                                <input
                                    type="email"
                                    placeholder="Insert your Email Address"
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white placeholder-white/40 focus:outline-none focus:border-[#C2FF41]/50 backdrop-blur-sm transition-colors"
                                    required
                                />
                                <button
                                    type="submit"
                                    className="absolute right-3 p-2 bg-transparent text-[#C2FF41] hover:text-white transition-colors"
                                >
                                    <Send className="w-5 h-5" />
                                </button>
                            </form>

                            <p className="text-xs text-white/40">
                                Subscribe to out newsletter on Nexus Digital
                            </p>


                        </div>

                    </div>
                </div>

                {/* Bottom Banner */}
                <div className="flex flex-col md:flex-row justify-between items-center py-6 border-t border-white/10 text-md text-white/50">
                    <p>Privacy & Terms</p>
                    <p className="mt-4 md:mt-0">&copy; 2024 Nexus Digital. All rights reserved.</p>
                </div>

            </div>
        </footer>
    );
}
