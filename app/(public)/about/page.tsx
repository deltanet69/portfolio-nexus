import Link from "next/link";
import Image from "next/image";
import PageHeader from "@/components/PageHeader";
import { BentoGrid, BentoGridItem } from "@/components/ui/bento-grid";
import {
    ArrowRight,
    CheckCircle2,
    Lightbulb,
    Target,
    Heart,
    Users,
    Trophy,
    Star,
    Zap,
    Search,
    PenTool,
    Code2,
    Rocket,
    Phone,
    Mail,
} from "lucide-react";

export const metadata = {
    title: "About Us | Nexus Digital",
    description:
        "Learn more about Nexus Digital — your trusted partner for web design, development, and digital marketing solutions.",
};

// ─── Data ─────────────────────────────────────────────────────────────────────

const values = [
    {
        icon: Lightbulb,
        label: "Our Mission",
        text: "To empower businesses with cutting-edge digital solutions that drive growth, enhance presence, and deliver measurable results.",
    },
    {
        icon: Target,
        label: "Our Vision",
        text: "To be the most trusted digital partner for ambitious brands — recognized for creativity, precision, and long-term impact.",
    },
    {
        icon: Heart,
        label: "Our Values",
        text: "We lead with integrity, move with agility, and treat every client project as our own. Transparency and craftsmanship are non-negotiable.",
    },
];

const stats = [
    { number: "7+", label: "Years Experience" },
    { number: "50+", label: "Projects Completed" },
    { number: "20+", label: "Happy Clients" },
    { number: "100%", label: "Satisfaction Rate" },
];

const features = [
    {
        icon: Users,
        title: "Expert & Dedicated Team",
        text: "A team of seasoned designers and developers with deep expertise across industries — each project gets our full, undivided attention.",
    },
    {
        icon: Zap,
        title: "Proactive & Fast Approach",
        text: "We ship fast without cutting corners. Our agile workflow means your product is always evolving, improving, and ahead of the curve.",
    },
    {
        icon: Trophy,
        title: "Result-Driven Solutions",
        text: "Every pixel and every line of code is designed with one goal: your business outcome. We measure success by your success.",
    },
];

const steps = [
    {
        number: "01",
        image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80",
        title: "Discovery & Planning",
        text: "We deep-dive into your goals, users, and competition to craft a bulletproof strategy and roadmap.",
    },
    {
        number: "02",
        image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=800&q=80",
        title: "Design",
        text: "We design intuitive, stunning interfaces that reflect your brand identity and captivate your audience.",
    },
    {
        number: "03",
        image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80",
        title: "Development",
        text: "Our engineers build performant, scalable, and maintainable code using modern technology stacks.",
    },
    {
        number: "04",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
        title: "Launch & Support",
        text: "We handle deployment with precision and stay on hand to support, iterate, and grow with you post-launch.",
    },
];

// ─── Component ────────────────────────────────────────────────────────────────

export default function About() {
    return (
        <div className="flex flex-col w-full bg-[#0B0B0B] min-h-screen">
            {/* 1. Page Header */}
            <PageHeader
                breadcrumb={[
                    { label: "Home", href: "/" },
                    { label: "About Us", href: "/about" },
                ]}
                badge="Who We Are"
                title={<>Your Trusted <span className="text-[#C2FF41]">Digital Partner</span></>}
            />

            {/* ── 2. About Intro (2-col) ─────────────────────────────────────────── */}
            <section className="py-24 bg-[#0B0B0B]">
                <div className="container mx-auto px-4 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        {/* Left — Image */}
                        <div className="relative">
                            <div className="relative rounded-4xl overflow-hidden aspect-[4/4] max-h-[630px] border border-white/10">
                                <img
                                    src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=80"
                                    alt="Nexus Digital Team"
                                    className="w-full h-full object-cover opacity-80"
                                />
                                {/* Overlay gradient */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent mix-blend-multiply" />
                            </div>

                            {/* Floating Experience Badge */}
                            <div className="absolute -bottom-10 -right-6 lg:-right-10 bg-[#111111] border border-white/10 rounded-2xl shadow-2xl p-6 flex items-center gap-4 backdrop-blur-md">
                                <div className="flex-shrink-0 w-14 h-14 flex items-center justify-center rounded-full bg-[#C2FF41]">
                                    <Star className="w-7 h-7 text-black fill-black" />
                                </div>
                                <div>
                                    <p className="text-3xl font-extrabold text-white leading-none">7+</p>
                                    <p className="text-sm text-neutral-400 mt-1">Years of Excellence</p>
                                </div>
                            </div>
                        </div>

                        {/* Right — Content */}
                        <div className="space-y-8">
                            <h2 className="text-4xl lg:text-5xl font-bold text-white leading-tight">
                                Strengthening Brands, <br />
                                <span className="text-[#C2FF41]">Shaping Futures</span>
                            </h2>

                            <p className="text-neutral-400 text-lg leading-relaxed">
                                We are a dedicated digital agency built for brands that refuse to
                                settle. With 7+ years of experience, we've partnered with
                                startups, SMEs, and enterprises to design, develop, and grow
                                digital products that people love to use.
                            </p>

                            {/* Mission / Vision / Values */}
                            <div className="space-y-4">
                                {values.map(({ icon: Icon, label, text }) => (
                                    <div
                                        key={label}
                                        className="flex gap-4 p-5 rounded-2xl bg-[#111111] border border-white/5 hover:border-[#C2FF41]/30 transition-colors group"
                                    >
                                        <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center rounded-full bg-white/5 border border-white/10 group-hover:bg-[#C2FF41] group-hover:border-[#C2FF41] transition-colors">
                                            <Icon className="w-5 h-5 text-[#C2FF41] group-hover:text-black transition-colors" />
                                        </div>
                                        <div>
                                            <p className="font-bold text-white text-sm uppercase tracking-widest mb-1">
                                                {label}
                                            </p>
                                            <p className="text-neutral-400 text-sm leading-relaxed">{text}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <Link
                                href="/contact"
                                className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#C2FF41] hover:bg-[#a9e62b] text-black font-bold transition-all duration-300 group"
                            >
                                Get In Touch
                                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-black/20 group-hover:bg-black/30 transition-colors">
                                    <ArrowRight className="w-4 h-4 text-black group-hover:-rotate-45 transition-transform duration-300" />
                                </span>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── 3. Stats Row ────────────────────────────────────────────────────── */}
            <section className="py-20 bg-[#111111] border-y border-white/5">
                <div className="container mx-auto px-4 lg:px-8">
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/5 rounded-3xl overflow-hidden">
                        {stats.map(({ number, label }, i) => (
                            <div
                                key={label}
                                className="flex flex-col items-center justify-center py-14 px-6 bg-[#111111] hover:bg-white/5 transition-colors group"
                            >
                                <span className="text-5xl lg:text-6xl font-extrabold text-white mb-3 group-hover:text-[#C2FF41] transition-colors">
                                    {number}
                                </span>
                                <span className="text-neutral-500 text-sm uppercase tracking-widest text-center">
                                    {label}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── 4. Feature Cards ────────────────────────────────────────────────── */}
            <section className="py-24 bg-[#0B0B0B]">
                <div className="container mx-auto px-4 lg:px-8">
                    {/* Header */}
                    <div className="text-center max-w-2xl mx-auto mb-16">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-6 font-medium">
                            <CheckCircle2 className="w-4 h-4 text-[#C2FF41]" />
                            <span className="text-sm text-white uppercase tracking-widest">
                                Why Choose Us
                            </span>
                        </div>
                        <h2 className="text-4xl lg:text-5xl font-bold text-white leading-tight mb-5">
                            Reliable Solutions for{" "}
                            <span className="text-[#C2FF41]">Digital Excellence</span>
                        </h2>
                        <p className="text-neutral-400 text-lg leading-relaxed">
                            From strategy to execution, we bring the expertise, speed, and
                            partnership that modern businesses need to thrive online.
                        </p>
                    </div>

                    {/* Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {features.map(({ icon: Icon, title, text }) => (
                            <div
                                key={title}
                                className="group bg-[#111111] border border-white/5 rounded-3xl p-10 transition-all duration-500 hover:border-[#C2FF41]/50 hover:bg-white/5 hover:-translate-y-2"
                            >
                                <div className="mb-8 inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white/5 border border-white/10 group-hover:bg-[#C2FF41] transition-colors">
                                    <Icon className="w-8 h-8 text-[#C2FF41] group-hover:text-black transition-colors" />
                                </div>
                                <h3 className="text-xl font-bold text-white mb-4">
                                    {title}
                                </h3>
                                <p className="text-neutral-400 leading-relaxed">
                                    {text}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── 5. Process Steps (Aceternity Bento Grid) ────────────────────────── */}
            <section className="py-24 bg-[#111111] border-t border-white/5">
                <div className="container mx-auto px-4 lg:px-8">
                    {/* Header */}
                    <div className="text-center max-w-2xl mx-auto mb-16">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-6 font-medium">
                            <span className="w-2.5 h-2.5 rounded-full bg-[#C2FF41]" />
                            <span className="text-sm text-white uppercase tracking-widest">
                                How We Work
                            </span>
                        </div>
                        <h2 className="text-4xl lg:text-5xl font-bold text-white leading-tight mb-5">
                            Streamlined Process,{" "}
                            <span className="text-[#C2FF41]">Exceptional Results</span>
                        </h2>
                        <p className="text-neutral-400 text-lg leading-relaxed">
                            Our proven 4-step process ensures every project is delivered on
                            time, on budget, and beyond expectations.
                        </p>
                    </div>

                    {/* Bento Grid layout */}
                    <BentoGrid className="w-full lg:auto-rows-[22rem]">
                        {steps.map(({ number, image, title, text }, i) => (
                            <BentoGridItem
                                key={title}
                                title={title}
                                description={text}
                                className={i === 0 || i === 3 ? "md:col-span-2" : ""}
                                header={
                                    <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-gradient-to-br from-[#1a1a1a] to-[#0A0A0A] border border-white/5 relative overflow-hidden group-hover/bento:border-[#C2FF41]/20 transition-all duration-500">
                                        <div className="absolute inset-0">
                                            <Image
                                                src={image}
                                                alt={title}
                                                fill
                                                className="object-cover opacity-60 group-hover/bento:opacity-80 group-hover/bento:scale-105 transition-all duration-700"
                                            />
                                        </div>
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                                        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                                            <span className="text-[100px] font-black text-white/20 group-hover/bento:text-[#C2FF41]/30 transition-colors duration-500">
                                                {number}
                                            </span>
                                        </div>
                                    </div>
                                }
                            />
                        ))}
                    </BentoGrid>
                </div>
            </section>

            {/* ── 6. CTA Banner ───────────────────────────────────────────────────── */}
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

                <div className="relative z-10 container mx-auto px-4 lg:px-8">
                    <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
                        {/* Left */}
                        <div className="max-w-2xl">
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 mb-6 backdrop-blur-sm">
                                <span className="w-2.5 h-2.5 rounded-full bg-[#C2FF41] animate-pulse" />
                                <span className="text-sm font-bold text-white uppercase tracking-widest">
                                    Free Consultation
                                </span>
                            </div>

                            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
                                Ready To Start <br />
                                <span className="text-[#C2FF41]">
                                    Your Next Project?
                                </span>
                            </h2>

                            <p className="text-neutral-300 text-lg leading-relaxed mb-8 max-w-xl">
                                Let&apos;s collaborate and build something amazing together. From
                                concept to launch — we&apos;ve got you covered.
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

                        {/* Right — Contact Cards */}
                        <div className="flex flex-col gap-4 w-full lg:w-auto lg:min-w-[300px]">
                            <div className="flex items-center gap-5 p-6 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm hover:border-[#C2FF41]/50 transition-colors group">
                                <div className="flex-shrink-0 w-14 h-14 flex items-center justify-center rounded-full bg-white/10 border border-white/20 group-hover:bg-[#C2FF41] group-hover:border-[#C2FF41] transition-colors">
                                    <Phone className="w-6 h-6 text-[#C2FF41] group-hover:text-black transition-colors" />
                                </div>
                                <div>
                                    <p className="text-neutral-400 text-xs uppercase tracking-widest mb-1">Call Us</p>
                                    <a
                                        href="tel:+6281234567890"
                                        className="text-white font-semibold text-lg hover:text-[#C2FF41] transition-colors"
                                    >
                                        +62 812 3456 7890
                                    </a>
                                </div>
                            </div>

                            <div className="flex items-center gap-5 p-6 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm hover:border-[#C2FF41]/50 transition-colors group">
                                <div className="flex-shrink-0 w-14 h-14 flex items-center justify-center rounded-full bg-white/10 border border-white/20 group-hover:bg-[#C2FF41] group-hover:border-[#C2FF41] transition-colors">
                                    <Mail className="w-6 h-6 text-[#C2FF41] group-hover:text-black transition-colors" />
                                </div>
                                <div>
                                    <p className="text-neutral-400 text-xs uppercase tracking-widest mb-1">Drop a Line</p>
                                    <a
                                        href="mailto:hello@nexusdigital.id"
                                        className="text-white font-semibold text-lg hover:text-[#C2FF41] transition-colors"
                                    >
                                        hello@nexusdigital.id
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
