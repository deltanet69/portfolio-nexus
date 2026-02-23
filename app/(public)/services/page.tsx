"use client";

import Link from "next/link";
import { useState, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import PageHeader from "@/components/PageHeader";
import {
    Code,
    Layout,
    Smartphone,
    Database,
    Cloud,
    BarChart3,
    ArrowRight,
    CheckCircle2,
    Users,
    Zap,
    Trophy,
    ChevronDown,
} from "lucide-react";

if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger, useGSAP);
}

// ─── Data ─────────────────────────────────────────────────────────────────────

const services = [
    {
        icon: Code,
        title: "Web Development",
        description:
            "We build fast, responsive, and SEO-optimised websites using cutting-edge frameworks like Next.js and React. Built to scale and to convert.",
    },
    {
        icon: Layout,
        title: "UI/UX Design",
        description:
            "We craft intuitive, pixel-perfect interfaces grounded in user research and brand strategy — design that works as beautifully as it looks.",
    },
    {
        icon: Smartphone,
        title: "Mobile App Development",
        description:
            "Cross-platform mobile apps for iOS and Android using Expo and React Native — performant, native-feeling, and production-ready.",
    },
    {
        icon: Database,
        title: "Database & Backend",
        description:
            "Robust backend systems and database schemas using PostgreSQL, Supabase, and Node.js — reliable, secure, and built for growth.",
    },
    {
        icon: Cloud,
        title: "Cloud & Deployment",
        description:
            "DevOps, CI/CD pipelines, and cloud deployments on Vercel, AWS, and GCP — keeping your product live, fast, and resilient.",
    },
    {
        icon: BarChart3,
        title: "Digital Strategy",
        description:
            "Beyond code and design — we help define your digital roadmap, optimise your funnel, and grow your business online measurably.",
    },
];

const features = [
    {
        icon: Users,
        title: "Expert & Dedicated Team",
        text: "A seasoned team of designers and engineers with deep cross-industry expertise. Every project receives our full, undivided focus.",
    },
    {
        icon: Zap,
        title: "Proactive & Fast Delivery",
        text: "Agile by default. We ship fast without cutting corners, iterating quickly so you're always ahead of the competition.",
    },
    {
        icon: Trophy,
        title: "Result-Driven Solutions",
        text: "Every decision — design or technical — is driven by your business goals. We measure our success by the impact we create for you.",
    },
];

const stats = [
    { number: "7+", label: "Years Experience", accent: true },
    { number: "50+", label: "Projects Completed", accent: false },
    { number: "20+", label: "Happy Clients", accent: false },
    { number: "100%", label: "Satisfaction Rate", dark: true },
];

const faqs = [
    {
        question: "What types of businesses do you work with?",
        answer:
            "We work with startups, SMEs, and enterprise clients across various industries — from e-commerce and SaaS to education, healthcare, and professional services.",
    },
    {
        question: "How long does a typical project take?",
        answer:
            "Project timelines vary based on scope. A landing page or simple web app typically takes 2–4 weeks. A full product build with design, development, and QA can range from 6–16 weeks.",
    },
    {
        question: "Do you offer ongoing support and maintenance?",
        answer:
            "Yes! We offer flexible post-launch support packages — ongoing updates, bug fixes, performance monitoring, or new feature development.",
    },
    {
        question: "What does your development process look like?",
        answer:
            "We follow a 4-stage process: Discovery & Planning → Design → Development → Launch & Support. We keep you in the loop at every stage with regular check-ins and staging previews.",
    },
];

// ─── FAQ Accordion ────────────────────────────────────────────────────────────
function FaqItem({
    question,
    answer,
    isOpen,
    onToggle,
}: {
    question: string;
    answer: string;
    isOpen: boolean;
    onToggle: () => void;
}) {
    return (
        <div className="border-b border-white/10 last:border-0">
            <button
                onClick={onToggle}
                className="w-full flex items-center justify-between py-5 text-left group"
            >
                <span className="font-semibold text-white text-base group-hover:text-[#C2FF41] transition-colors pr-4">
                    {question}
                </span>
                <ChevronDown
                    className={`w-5 h-5 flex-shrink-0 text-[#C2FF41] transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                />
            </button>
            <div className={`overflow-hidden transition-all duration-300 ${isOpen ? "max-h-48 pb-5" : "max-h-0"}`}>
                <p className="text-neutral-400 leading-relaxed">{answer}</p>
            </div>
        </div>
    );
}

// ─── Why Choose Us Section (with GSAP) ───────────────────────────────────────
function WhyChooseUsSection() {
    const sectionRef = useRef<HTMLElement>(null);

    useGSAP(() => {
        const ctx = gsap.context(() => {
            // Stagger entrance for feature cards
            gsap.from(".feature-card", {
                y: 50,
                opacity: 0,
                duration: 0.7,
                stagger: 0.15,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: ".feature-cards-wrap",
                    start: "top 80%",
                    toggleActions: "play none none none",
                },
            });

            // Stats tiles fly-in from right
            gsap.from(".stat-tile", {
                x: 60,
                opacity: 0,
                duration: 0.6,
                stagger: 0.12,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: ".stat-grid",
                    start: "top 80%",
                    toggleActions: "play none none none",
                },
            });

            // Heading words slide up
            gsap.from(".why-heading", {
                y: 40,
                opacity: 0,
                duration: 0.8,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: ".why-heading",
                    start: "top 85%",
                    toggleActions: "play none none none",
                },
            });

            // CTA button
            gsap.from(".why-cta", {
                y: 20,
                opacity: 0,
                duration: 0.6,
                ease: "back.out(1.5)",
                scrollTrigger: {
                    trigger: ".why-cta",
                    start: "top 90%",
                    toggleActions: "play none none none",
                },
            });
        }, sectionRef);

        return () => ctx.revert();
    }, { scope: sectionRef });

    return (
        <section ref={sectionRef} className="py-28 bg-[#0B0B0B] overflow-hidden">
            <div className="container mx-auto px-4 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">

                    {/* Left */}
                    <div className="space-y-8">
                        {/* Badge */}
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10">
                            <span className="w-2.5 h-2.5 rounded-full bg-[#C2FF41]" />
                            <span className="text-xs font-bold text-white uppercase tracking-widest">Why Choose Us</span>
                        </div>

                        <h2 className="why-heading text-4xl lg:text-5xl font-bold text-white leading-tight">
                            Reliable Solutions for{" "}
                            <span className="text-[#C2FF41]">Digital Excellence</span>
                        </h2>

                        <p className="text-neutral-400 text-lg leading-relaxed">
                            We bring together strategy, creativity, and engineering to deliver solutions that perform — from day one and beyond.
                        </p>

                        {/* Feature Cards */}
                        <div className="feature-cards-wrap space-y-4">
                            {features.map(({ icon: Icon, title, text }, i) => (
                                <div
                                    key={title}
                                    className="feature-card group flex gap-5 p-6 rounded-2xl bg-[#111111] border border-white/5 hover:border-[#C2FF41]/50 transition-colors duration-500 cursor-default"
                                >
                                    {/* Icon circle */}
                                    <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center rounded-full bg-white/5 group-hover:bg-[#C2FF41] border border-white/10 group-hover:border-[#C2FF41] transition-all duration-500">
                                        <Icon className="w-5 h-5 text-[#C2FF41] group-hover:text-black transition-colors duration-500" />
                                    </div>
                                    <div>
                                        <p className="font-bold text-white group-hover:text-[#C2FF41] text-sm uppercase tracking-widest mb-1.5 transition-colors duration-500">
                                            {title}
                                        </p>
                                        <p className="text-neutral-400 group-hover:text-white text-sm leading-relaxed transition-colors duration-500">
                                            {text}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <Link
                            href="/contact"
                            className="why-cta inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#C2FF41] hover:bg-[#a9e62b] text-black font-bold transition-all duration-300 group"
                        >
                            Start a Project
                            <span className="flex items-center justify-center w-8 h-8 rounded-full bg-black/20 group-hover:bg-black/30 transition-colors">
                                <ArrowRight className="w-4 h-4 text-black group-hover:-rotate-45 transition-transform duration-300" />
                            </span>
                        </Link>
                    </div>

                    {/* Right — Stats grid */}
                    <div className="stat-grid grid grid-cols-2 gap-5">
                        {stats.map(({ number, label, accent, dark }) => (
                            <div
                                key={label}
                                className={`stat-tile relative overflow-hidden rounded-3xl p-10 flex flex-col justify-end min-h-[180px] transition-transform duration-300 hover:-translate-y-1 ${accent
                                    ? "bg-[#C2FF41]"
                                    : dark
                                        ? "bg-[#111111]"
                                        : "bg-[#0B0B0B]"
                                    } border border-white/5`}
                            >
                                {/* Decorative circle */}
                                <div className={`absolute -top-6 -right-6 w-24 h-24 rounded-full opacity-10 ${accent || dark ? "bg-white" : "bg-[#C2FF41]"}`} />
                                <div className={`absolute -bottom-4 -left-4 w-16 h-16 rounded-full opacity-10 ${accent || dark ? "bg-white" : "bg-[#C2FF41]"}`} />

                                <span className={`relative z-10 text-5xl lg:text-6xl font-extrabold mb-1 leading-none ${accent ? "text-black" : "text-white group-hover:text-[#C2FF41] transition-colors"}`}>
                                    {number}
                                </span>
                                <span className={`relative z-10 text-xs uppercase tracking-widest font-semibold ${accent ? "text-black/70" : "text-neutral-500"}`}>
                                    {label}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function Services() {
    const [openFaq, setOpenFaq] = useState<number | null>(0);

    return (
        <div className="flex flex-col w-full bg-[#0B0B0B] min-h-screen">

            {/* 1. Page Header */}
            <PageHeader
                breadcrumb={[
                    { label: "Home", href: "/" },
                    { label: "Our Services", href: "/services" },
                ]}
                badge="What We Offer"
                title={<>Nexus Digital <br /><span className="text-[#C2FF41]">Services</span></>}
            />

            {/* ── 2. Services Grid ─────────────────────────────────────────────── */}
            <section className="py-24 bg-[#111111]">
                <div className="container mx-auto px-4 lg:px-8">

                    {/* Header */}
                    <div className="text-center max-w-4xl mx-auto mb-16">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-6 font-medium">
                            <CheckCircle2 className="w-4 h-4 text-[#C2FF41]" />
                            <span className="text-xs font-bold text-white uppercase tracking-widest">
                                Full Suite of Services
                            </span>
                        </div>
                        <h2 className="text-4xl lg:text-5xl font-bold text-white leading-tight mb-5">
                            Everything You Need,{" "}
                            <span className="text-[#C2FF41]">Under One Roof</span>
                        </h2>
                        <p className="text-neutral-400 text-lg leading-relaxed">
                            We cover the full digital lifecycle — from strategy and design,
                            through development and deployment, to growth and optimisation.
                        </p>
                    </div>

                    {/* 3-col grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {services.map(({ icon: Icon, title, description }, i) => (
                            <div
                                key={title}
                                className="group relative flex flex-col p-8 rounded-3xl border border-white/5 bg-[#0B0B0B]
                                           transition-all duration-500 ease-in-out
                                           hover:border-[#C2FF41]/50 hover:-translate-y-2
                                           hover:shadow-2xl hover:shadow-[#C2FF41]/5"
                            >
                                {/* Icon tile */}
                                <div className="relative w-20 h-20 mb-8 rounded-2xl flex items-center justify-center overflow-hidden
                                                bg-[#111111] border border-white/5 group-hover:bg-[#C2FF41] transition-colors duration-500">
                                    <Icon className="relative z-10 w-9 h-9 stroke-[1.5]
                                                     text-[#C2FF41] group-hover:text-black
                                                     transition-all duration-500
                                                     group-hover:scale-110 group-hover:-translate-y-1" />
                                </div>

                                {/* Title + circular arrow */}
                                <div className="flex items-start justify-between gap-4 mb-4">
                                    <h3 className="text-xl font-bold leading-snug
                                                   text-white group-hover:text-[#C2FF41]
                                                   transition-colors duration-500">
                                        {title}
                                    </h3>
                                    <Link
                                        href="/contact"
                                        className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center
                                                   bg-white/5 border border-white/10 group-hover:bg-[#C2FF41] group-hover:border-[#C2FF41]
                                                   transition-all duration-500 hover:scale-110"
                                    >
                                        <ArrowRight className="w-4 h-4 text-[#C2FF41] group-hover:text-black
                                                               transition-all duration-500 group-hover:-rotate-45" />
                                    </Link>
                                </div>

                                {/* Description */}
                                <p className="text-sm leading-relaxed flex-1
                                              text-neutral-400 group-hover:text-white/80
                                              transition-colors duration-500">
                                    {description}
                                </p>

                                {/* Expanding bottom line */}
                                <div className="mt-6 h-px w-10 bg-[#C2FF41]/30 group-hover:w-16
                                                transition-all duration-500 rounded-full" />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── 3. Why Choose Us (GSAP animated) ────────────────────────────── */}
            <WhyChooseUsSection />

            {/* ── 4. FAQ ───────────────────────────────────────────────────────── */}
            <section className="py-24 bg-[#111111] border-t border-white/5">
                <div className="container mx-auto px-4 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
                        <div className="lg:sticky lg:top-32 space-y-6">
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 font-medium tracking-wide">
                                <span className="w-2.5 h-2.5 rounded-full bg-[#C2FF41]" />
                                <span className="text-xs font-bold text-white uppercase tracking-widest">FAQ</span>
                            </div>
                            <h2 className="text-4xl lg:text-5xl font-bold text-white leading-tight">
                                Got <span className="text-[#C2FF41]">Questions?</span>
                                <br />We Have Answers.
                            </h2>
                            <p className="text-neutral-400 text-lg leading-relaxed">
                                Common questions from clients considering working with us. If yours isn't here — just reach out.
                            </p>
                            <Link
                                href="/contact"
                                className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#C2FF41] hover:bg-[#a9e62b] text-black font-bold transition-all duration-300 group shadow-[0_0_20px_rgba(194,255,65,0.3)]"
                            >
                                Ask Us Directly
                                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-black/20 group-hover:bg-black/30 transition-colors">
                                    <ArrowRight className="w-4 h-4 text-black group-hover:-rotate-45 transition-transform duration-300" />
                                </span>
                            </Link>
                        </div>
                        <div className="bg-[#0B0B0B] border border-white/10 rounded-3xl p-8 lg:p-10 shadow-sm backdrop-blur-sm">
                            {faqs.map((faq, i) => (
                                <FaqItem
                                    key={i}
                                    question={faq.question}
                                    answer={faq.answer}
                                    isOpen={openFaq === i}
                                    onToggle={() => setOpenFaq(openFaq === i ? null : i)}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* ── 5. CTA Banner ────────────────────────────────────────────────── */}
            <section
                className="relative w-full py-28 overflow-hidden"
                style={{
                    backgroundImage: "url('/new/bg2.png')",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                }}
            >
                <div className="absolute inset-0 bg-black/60" />
                <div className="absolute -bottom-20 -right-20 w-96 h-96 rounded-full bg-[#C2FF41]/10 blur-3xl pointer-events-none" />
                <div className="relative z-10 container mx-auto px-4 lg:px-8 text-center">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 mb-6 backdrop-blur-sm">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#C2FF41] animate-pulse" />
                        <span className="text-sm font-bold text-white uppercase tracking-widest">Free Consultation</span>
                    </div>
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6 mt-2">
                        Have a Project in Mind?
                    </h2>
                    <p className="text-neutral-300 text-lg leading-relaxed mb-10 max-w-xl mx-auto">
                        Let&apos;s talk about your goals and build something extraordinary together.
                        From concept to launch — we&apos;ve got you covered.
                    </p>
                    <Link
                        href="/contact"
                        className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#C2FF41] hover:bg-[#a9e62b] text-black font-bold transition-all duration-300 group shadow-[0_0_20px_rgba(194,255,65,0.3)]"
                    >
                        Get In Touch
                        <span className="flex items-center justify-center w-8 h-8 rounded-full bg-black/20 group-hover:bg-black/30 transition-colors">
                            <ArrowRight className="w-4 h-4 text-black group-hover:-rotate-45 transition-transform duration-300" />
                        </span>
                    </Link>
                </div>
            </section>

        </div>
    );
}
