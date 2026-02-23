import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
    ArrowLeft,
    ArrowRight,
    Globe,
    MapPin,
    Calendar,
    User,
    Tag,
    CheckCircle2,
    ArrowUpRight,
} from "lucide-react";
import { supabase } from "@/lib/supabase";
import { ProjectGallery } from "@/components/ProjectGallery";

export const revalidate = 0;

// Static generation
export async function generateStaticParams() {
    const { data } = await supabase.from("projects").select("slug");
    return (data || []).map((p) => ({ id: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
    const { id: slug } = await params;
    const { data: project } = await supabase.from("projects").select("*").eq("slug", slug).single();

    return {
        title: project
            ? `${project.title} — Portfolio | Nexus Digital`
            : "Project Not Found | Nexus Digital",
        description: project?.description ?? "",
    };
}

export default async function ProjectDetail({ params }: { params: Promise<{ id: string }> }) {
    const { id: slug } = await params;

    // Fetch main project
    const { data: rawProject } = await supabase.from("projects").select("*").eq("slug", slug).single();
    if (!rawProject) notFound();

    // Fetch all for navigation
    const { data: allProjectsData } = await supabase
        .from("projects")
        .select("title, slug, category")
        .order("created_at", { ascending: true });

    const allProjects = allProjectsData || [];
    const idx = allProjects.findIndex((p) => p.slug === slug);
    const prev = idx > 0 ? allProjects[idx - 1] : null;
    const next = idx < allProjects.length - 1 ? allProjects[idx + 1] : null;

    // Map DB to UI model
    const project = {
        ...rawProject,
        id: rawProject.slug,
        image: rawProject.cover_image || "/bghero.png",
        subTitle: rawProject.description, // brief desc as subtitle
        description: rawProject.description, // paragraph
        tags: rawProject.tech_stack || [],
        deliverables: (rawProject.deliverables && rawProject.deliverables.length > 0) ? rawProject.deliverables : ["Design Concept", "Development", "Deployment"],
        challenge: rawProject.challenge || "We tackled significant technical and design hurdles to ensure the best possible outcome for the client.",
        solution: rawProject.solution || "Our team implemented a custom-engineered solution focused on performance, accessibility, and user experience.",
    };

    return (
        <div className="flex flex-col">

            {/* ── Hero ─────────────────────────────────────────────────────────── */}
            <section
                className="relative w-full min-h-[520px] flex items-end pb-20 pt-40 overflow-hidden"
                style={{
                    backgroundImage: "url('/new/pageheader.png')",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                }}
            >
                <div className="relative z-10 container mx-auto px-4 lg:px-8">
                    <div className="flex items-center gap-2 text-md text-neutral-400 mb-5">
                        <Link href="/" className="hover:text-[#C2FF41] transition-colors">Home</Link>
                        <span>/</span>
                        <Link href="/projects" className="hover:text-[#C2FF41] transition-colors">Portfolio</Link>
                        <span>/</span>
                        <span className="text-white">{project.title}</span>
                    </div>
                    <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between gap-8 mt-16">
                        <div>
                            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 mb-5 backdrop-blur-sm">
                                <span className="w-2 h-2 rounded-full bg-[#C2FF41] animate-pulse" />
                                <span className="text-xs font-semibold text-neutral-300 uppercase tracking-widest">{project.category}</span>
                            </div>
                            <h1 className="text-4xl md:text-5xl lg:text-7xl font-extrabold text-white leading-tight max-w-5xl">
                                {project.title.split(' ').slice(0, -2).join(' ')} <span className="bg-gradient-to-r from-[#C2FF41] to-[#8CEAFF] bg-clip-text text-transparent">{project.title.split(' ').slice(-2).join(' ')}</span>
                                <span className="text-[#C2FF41]"> Case Study</span>
                            </h1>
                        </div>
                        <p className="text-neutral-400 text-lg leading-relaxed max-w-md lg:text-right">
                            {project.subTitle}
                        </p>
                    </div>
                </div>
            </section>

            {/* ── Main Content ──────────────────────────────────────────────────── */}
            <section className="py-20 bg-[#0B0B0B]">
                <div className="container mx-auto px-4 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">

                        {/* Left — main content */}
                        <div className="lg:col-span-2 space-y-14">

                            {/* Cover image */}
                            <div className="relative w-full aspect-[16/9] rounded-3xl overflow-hidden border border-white/5">
                                <Image
                                    src={project.image}
                                    alt={project.title}
                                    fill
                                    className="object-cover"
                                    priority
                                />
                                <div className="absolute bottom-5 right-5 px-4 py-2 bg-black/50 backdrop-blur-md border border-white/10 rounded-xl">
                                    <span className="text-white font-bold text-sm">{project.year}</span>
                                </div>
                            </div>

                            {/* Overview */}
                            <div>
                                <div className="flex items-center gap-3 mb-5">
                                    <span className="w-5 h-0.5 bg-[#C2FF41]" />
                                    <span className="text-md font-bold text-[#C2FF41] uppercase tracking-widest">Project Overview</span>
                                </div>
                                <h2 className="text-3xl lg:text-4xl font-bold text-white mb-5 leading-tight">
                                    About This Project
                                </h2>
                                <p className="text-neutral-200 text-lg leading-relaxed mb-10">
                                    {project.description}
                                </p>

                                {project.content && (
                                    <div
                                        className="prose prose-lg prose-invert max-w-none [&_*]:!text-white prose-headings:!text-white prose-headings:font-bold prose-p:leading-relaxed prose-a:!text-[#C2FF41] prose-strong:!text-white"
                                        dangerouslySetInnerHTML={{ __html: project.content }}
                                    />
                                )}
                            </div>



                            {/* Challenge + Solution */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="p-8 rounded-3xl bg-[#111111] border border-white/5 text-white">
                                    <div className="flex items-center gap-2 mb-4">
                                        <span className="w-6 h-0.5 bg-[#C2FF41]" />
                                        <span className="text-md font-bold text-[#C2FF41] uppercase tracking-widest">The Challenge</span>
                                    </div>
                                    <div
                                        className="prose prose-sm prose-invert max-w-none [&_*]:!text-white"
                                        dangerouslySetInnerHTML={{ __html: project.challenge }}
                                    />
                                </div>
                                <div className="p-8 rounded-3xl bg-[#C2FF41] text-black border border-[#C2FF41]/50">
                                    <div className="flex items-center gap-2 mb-4">
                                        <span className="w-5 h-0.5 bg-black/30" />
                                        <span className="text-md font-bold text-black uppercase tracking-widest">Our Solution</span>
                                    </div>
                                    <div
                                        className="prose prose-sm prose-neutral [&_*]:!text-black font-medium leading-relaxed"
                                        dangerouslySetInnerHTML={{ __html: project.solution }}
                                    />
                                </div>
                            </div>

                            {/* Gallery */}
                            <ProjectGallery images={project.gallery} title={project.title} />

                            {/* Deliverables */}
                            <div>
                                <div className="flex items-center gap-3 mb-6">
                                    <span className="w-10 h-0.5 bg-[#C2FF41]" />
                                    <span className="text-md font-bold text-[#C2FF41] uppercase tracking-widest">Deliverables</span>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                    {project.deliverables.map((item: string) => (
                                        <div key={item} className="flex items-start gap-3 p-4 rounded-2xl bg-[#0a0a0a] border border-white/10">
                                            <CheckCircle2 className="w-5 h-5 text-[#C2FF41] flex-shrink-0 mt-0.5" />
                                            <span className="text-neutral-200 text-md leading-relaxed">{item}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Right — sticky sidebar */}
                        <div className="lg:col-span-1">
                            <div className="sticky top-28 space-y-4">

                                {/* ── Project Info Card ────────────────────────── */}
                                <div className="bg-[#111111] rounded-3xl overflow-hidden border border-white/5 ">
                                    {/* Thin green top accent */}
                                    <div className="h-1 bg-[#C2FF41]" />
                                    <div className="p-7">
                                        <p className="text-md font-bold text-[#C2FF41] uppercase tracking-widest mb-1">Project Info</p>
                                        <h3 className="text-2xl font-extrabold text-white mb-6 leading-tight">{project.title}</h3>

                                        {/* Client */}
                                        <div className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all duration-300 mb-3">
                                            <div className="flex items-center gap-4">
                                                <div className="p-2.5 rounded-xl bg-[#C2FF41]/10 text-[#C2FF41]">
                                                    <User className="w-5 h-5" />
                                                </div>
                                                <div className="flex flex-col">
                                                    <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-1">Client</span>
                                                    <span className="text-white font-semibold">{project.client}</span>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Category */}
                                        <div className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all duration-300 mb-3">
                                            <div className="flex items-center gap-4">
                                                <div className="p-2.5 rounded-xl bg-[#C2FF41]/10 text-[#C2FF41]">
                                                    <Tag className="w-5 h-5" />
                                                </div>
                                                <div className="flex flex-col">
                                                    <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-1">Category</span>
                                                    <span className="text-white font-semibold">{project.category}</span>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Location */}
                                        <div className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all duration-300 mb-3">
                                            <div className="flex items-center gap-4">
                                                <div className="p-2.5 rounded-xl bg-[#C2FF41]/10 text-[#C2FF41]">
                                                    <MapPin className="w-5 h-5" />
                                                </div>
                                                <div className="flex flex-col">
                                                    <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-1">Location</span>
                                                    <span className="text-white font-semibold">{project.location}</span>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Year */}
                                        <div className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all duration-300 mb-3">
                                            <div className="flex items-center gap-4">
                                                <div className="p-2.5 rounded-xl bg-[#C2FF41]/10 text-[#C2FF41]">
                                                    <Calendar className="w-5 h-5" />
                                                </div>
                                                <div className="flex flex-col">
                                                    <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-1">Year</span>
                                                    <span className="text-white font-semibold">{project.year}</span>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Website */}
                                        <div className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all duration-300">
                                            <div className="flex items-center gap-4">
                                                <div className="p-2.5 rounded-xl bg-[#C2FF41]/10 text-[#C2FF41]">
                                                    <Globe className="w-5 h-5" />
                                                </div>
                                                <div className="flex flex-col">
                                                    <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-1">Website</span>
                                                    <a href={project.url} target="_blank" rel="noopener noreferrer" className="text-[#C2FF41] font-semibold hover:underline">
                                                        {project.url?.replace('https://', '').replace('/', '')}
                                                    </a>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* ── Tech Stack ───────────────────────────────── */}
                                <div className="bg-[#111111] border border-white/5 rounded-3xl p-6 ">
                                    <p className="text-md font-bold text-[#C2FF41] uppercase tracking-widest mb-4">Tech Stack</p>
                                    <div className="flex flex-wrap gap-2">
                                        {project.tags.map((tag: string) => (
                                            <span
                                                key={tag}
                                                className="px-3 py-1.5 text-xs font-semibold rounded-full bg-white/5 text-neutral-300 border border-white/10 hover:bg-[#C2FF41]/10 hover:text-[#C2FF41] hover:border-[#C2FF41]/20 transition-colors duration-200 cursor-default"
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                {/* ── CTAs ─────────────────────────────────────── */}
                                <a
                                    href={project.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center justify-center gap-3 w-full px-6 py-4 rounded-2xl bg-[#C2FF41] hover:bg-[#a9e62b] text-black font-bold transition-all duration-300 group shadow-[0_0_20px_rgba(194,255,65,0.2)]"
                                >
                                    Visit Live Site
                                    <ArrowUpRight className="w-5 h-5 group-hover:scale-110 transition-transform text-black" />
                                </a>

                                <Link
                                    href="/projects"
                                    className="flex items-center justify-center gap-2 w-full px-6 py-4 rounded-2xl bg-white/5 hover:bg-white/10 text-white font-medium transition-all duration-300 group border border-white/5 hover:border-white/10"
                                >
                                    <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                                    Back to Portfolio
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── Prev / Next ───────────────────────────────────────────────────── */}
            {(prev || next) && (
                <section className="py-16 bg-[#111111] border-y border-white/5">
                    <div className="container mx-auto px-4 lg:px-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {prev ? (
                                <Link href={`/projects/${prev.slug}`} className="group flex items-center gap-5 p-6 rounded-3xl border border-white/5 bg-white/5 hover:border-[#C2FF41]/30 hover:bg-white/10 transition-all duration-300">
                                    <ArrowLeft className="w-6 h-6 text-neutral-500 group-hover:text-[#C2FF41] group-hover:-translate-x-1 transition-all duration-300 flex-shrink-0" />
                                    <div className="min-w-0">
                                        <p className="text-xs font-bold uppercase text-neutral-500 tracking-widest mb-1">Previous</p>
                                        <p className="font-bold text-white group-hover:text-[#C2FF41] transition-colors truncate">{prev.title}</p>
                                        <p className="text-xs text-neutral-400 truncate">{prev.category}</p>
                                    </div>
                                </Link>
                            ) : <div />}
                            {next && (
                                <Link href={`/projects/${next.slug}`} className="group flex items-center justify-end gap-5 p-6 rounded-3xl border border-white/5 bg-white/5 hover:border-[#C2FF41]/30 hover:bg-white/10 transition-all duration-300 text-right">
                                    <div className="min-w-0">
                                        <p className="text-xs font-bold uppercase text-neutral-500 tracking-widest mb-1">Next</p>
                                        <p className="font-bold text-white group-hover:text-[#C2FF41] transition-colors truncate">{next.title}</p>
                                        <p className="text-xs text-neutral-400 truncate">{next.category}</p>
                                    </div>
                                    <ArrowRight className="w-6 h-6 text-neutral-500 group-hover:text-[#C2FF41] group-hover:translate-x-1 transition-all duration-300 flex-shrink-0" />
                                </Link>
                            )}
                        </div>
                    </div>
                </section>
            )}

            {/* ── Related Projects ──────────────────────────────────────────────── */}
            <section className="py-20 bg-[#0B0B0B]">
                <div className="container mx-auto px-4 lg:px-8">
                    <div className="flex items-center justify-between mb-10">
                        <h2 className="text-2xl lg:text-3xl font-bold text-white">
                            More in <span className="text-[#C2FF41]">{project.category}</span>
                        </h2>
                        <Link href="/projects" className="flex items-center gap-2 text-sm font-semibold text-neutral-400 hover:text-[#C2FF41] transition-colors group">
                            View All
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {(() => {
                            const sameCategory = allProjects.filter((p: any) => p.category === project.category && p.slug !== slug);
                            const others = allProjects.filter((p: any) => p.category !== project.category && p.slug !== slug);
                            return [...sameCategory, ...others].slice(0, 3).map((related: any) => (
                                <Link key={related.slug} href={`/projects/${related.slug}`} className="group relative rounded-[2rem] overflow-hidden aspect-[4/3] border border-white/5">
                                    <Image src={related.cover_image || "/bghero.png"} alt={related.title} fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
                                    <div className="absolute inset-0 bg-black/10 group-hover:bg-black/40 transition-colors duration-500" />
                                    <div className="absolute top-5 left-5 px-3 py-1.5 bg-black/50 backdrop-blur-md border border-white/10 rounded-full">
                                        <span className="text-[10px] font-bold text-white uppercase tracking-wide">{related.category}</span>
                                    </div>
                                    <div className="absolute bottom-5 left-5 right-5 p-5 rounded-2xl bg-gradient-to-r from-[#111111] to-[#0A0A0A] border border-white/10 opacity-0 translate-y-6 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 ease-out">
                                        <div className="flex justify-between items-center">
                                            <div>
                                                <h4 className="font-bold text-base text-white">{related.title}</h4>
                                                <p className="text-xs text-neutral-400 mt-0.5 line-clamp-1">{related.description}</p>
                                            </div>
                                            <div className="w-8 h-8 flex items-center justify-center rounded-full bg-[#C2FF41] flex-shrink-0">
                                                <ArrowUpRight className="w-4 h-4 text-black" />
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            ));
                        })()}
                    </div>
                </div>
            </section>

        </div>
    );
}
