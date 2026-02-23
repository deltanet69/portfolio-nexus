"use client";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import Link from "next/link";
import { Plus, Pencil, Trash2, Star, StarOff, Search, RefreshCw } from "lucide-react";
import { formatDate, truncate } from "@/lib/admin-utils";
import type { Project } from "@/lib/types/admin";

export default function ProjectsListPage() {
    const [projects, setProjects] = useState<Project[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [deleting, setDeleting] = useState<string | null>(null);

    async function load() {
        setLoading(true);
        const { data, error } = await supabase
            .from("projects")
            .select("*")
            .order("created_at", { ascending: false });

        if (error) {
            console.error("Error fetching projects:", error);
        } else {
            console.log("Projects loaded:", data?.length || 0);
            setProjects((data ?? []) as Project[]);
        }
        setLoading(false);
    }

    useEffect(() => { load(); }, []);

    async function handleDelete(id: string, title: string) {
        if (!confirm(`Delete "${title}"? This cannot be undone.`)) return;
        setDeleting(id);
        await supabase.from("projects").delete().eq("id", id);
        setProjects((prev) => prev.filter((p) => p.id !== id));
        setDeleting(null);
    }

    async function toggleFeatured(project: Project) {
        await supabase.from("projects").update({ featured: !project.featured }).eq("id", project.id);
        setProjects((prev) => prev.map((p) => p.id === project.id ? { ...p, featured: !p.featured } : p));
    }

    const filtered = projects.filter((p) =>
        p.title.toLowerCase().includes(search.toLowerCase()) ||
        (p.category ?? "").toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-extrabold text-neutral-900">Projects</h1>
                    <p className="text-sm text-neutral-400">Manage your portfolio projects</p>
                </div>
                <Link href="/cihuy/projects/new"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#FD0001] hover:bg-[#C01718] text-white text-sm font-semibold transition-all shadow-sm shadow-[#FD0001]/25"
                >
                    <Plus className="w-4 h-4" /> Add Project
                </Link>
            </div>

            {/* Table card */}
            <div className="bg-white rounded-2xl border border-neutral-100 overflow-hidden">
                {/* Toolbar */}
                <div className="flex items-center gap-3 px-5 py-4 border-b border-neutral-100">
                    <div className="relative flex-1 max-w-xs">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                        <input
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search projects…"
                            className="w-full pl-9 pr-4 py-2 text-sm border border-neutral-200 rounded-xl bg-neutral-50 focus:outline-none focus:ring-2 focus:ring-[#FD0001]/20 focus:border-[#FD0001]/40 transition-all"
                        />
                    </div>
                    <button onClick={load} className="p-2 rounded-xl hover:bg-neutral-100 text-neutral-500 transition-colors" title="Refresh">
                        <RefreshCw className="w-4 h-4" />
                    </button>
                    <span className="text-xs text-neutral-400 font-medium">{filtered.length} project{filtered.length !== 1 ? "s" : ""}</span>
                </div>

                {/* Table */}
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="border-b border-neutral-100">
                                <th className="px-5 py-3 text-left text-xs font-bold text-neutral-400 uppercase tracking-widest">Title</th>
                                <th className="px-4 py-3 text-left text-xs font-bold text-neutral-400 uppercase tracking-widest">Category</th>
                                <th className="px-4 py-3 text-left text-xs font-bold text-neutral-400 uppercase tracking-widest">Year</th>
                                <th className="px-4 py-3 text-left text-xs font-bold text-neutral-400 uppercase tracking-widest">Featured</th>
                                <th className="px-4 py-3 text-left text-xs font-bold text-neutral-400 uppercase tracking-widest">Updated</th>
                                <th className="px-4 py-3 text-right text-xs font-bold text-neutral-400 uppercase tracking-widest">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-neutral-50">
                            {loading ? (
                                <tr><td colSpan={6} className="px-5 py-10 text-center text-neutral-400 text-sm">Loading…</td></tr>
                            ) : filtered.length === 0 ? (
                                <tr><td colSpan={6} className="px-5 py-10 text-center text-neutral-400 text-sm">No projects found.</td></tr>
                            ) : filtered.map((p) => (
                                <tr key={p.id} className="hover:bg-neutral-50/70 transition-colors">
                                    <td className="px-5 py-3.5">
                                        <div>
                                            <p className="font-semibold text-neutral-900">{truncate(p.title, 50)}</p>
                                            <p className="text-[11px] text-neutral-400 mt-0.5">/{p.slug}</p>
                                        </div>
                                    </td>
                                    <td className="px-4 py-3.5">
                                        <span className="px-2.5 py-1 rounded-full bg-neutral-100 text-neutral-600 text-xs font-medium">
                                            {p.category ?? "—"}
                                        </span>
                                    </td>
                                    <td className="px-4 py-3.5 text-neutral-600">{p.year ?? "—"}</td>
                                    <td className="px-4 py-3.5">
                                        <button onClick={() => toggleFeatured(p)} title={p.featured ? "Remove featured" : "Set featured"}>
                                            {p.featured
                                                ? <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                                                : <StarOff className="w-4 h-4 text-neutral-300 hover:text-amber-400 transition-colors" />}
                                        </button>
                                    </td>
                                    <td className="px-4 py-3.5 text-neutral-400 text-xs">{formatDate(p.updated_at)}</td>
                                    <td className="px-4 py-3.5">
                                        <div className="flex items-center justify-end gap-2">
                                            <Link href={`/cihuy/projects/${p.id}`}
                                                className="p-1.5 rounded-lg hover:bg-blue-50 text-blue-500 transition-colors"
                                                title="Edit"
                                            >
                                                <Pencil className="w-3.5 h-3.5" />
                                            </Link>
                                            <button
                                                onClick={() => handleDelete(p.id, p.title)}
                                                disabled={deleting === p.id}
                                                className="p-1.5 rounded-lg hover:bg-red-50 text-red-400 transition-colors disabled:opacity-50"
                                                title="Delete"
                                            >
                                                <Trash2 className="w-3.5 h-3.5" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
