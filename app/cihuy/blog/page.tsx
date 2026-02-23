"use client";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import Link from "next/link";
import { Plus, Pencil, Trash2, Search, RefreshCw, ToggleLeft, ToggleRight } from "lucide-react";
import { formatDate, truncate } from "@/lib/admin-utils";
import type { BlogPost } from "@/lib/types/admin";

export default function BlogListPage() {
    const [posts, setPosts] = useState<BlogPost[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [deleting, setDeleting] = useState<string | null>(null);

    async function load() {
        setLoading(true);
        const { data } = await supabase.from("blog_posts").select("*").order("created_at", { ascending: false });
        setPosts((data ?? []) as BlogPost[]);
        setLoading(false);
    }

    useEffect(() => { load(); }, []);

    async function handleDelete(id: string, title: string) {
        if (!confirm(`Delete "${title}"?`)) return;
        setDeleting(id);
        await supabase.from("blog_posts").delete().eq("id", id);
        setPosts((prev) => prev.filter((p) => p.id !== id));
        setDeleting(null);
    }

    async function togglePublish(post: BlogPost) {
        await supabase.from("blog_posts").update({ is_published: !post.is_published }).eq("id", post.id);
        setPosts((prev) => prev.map((p) => p.id === post.id ? { ...p, is_published: !p.is_published } : p));
    }

    const filtered = posts.filter((p) =>
        p.title.toLowerCase().includes(search.toLowerCase()) ||
        (p.category ?? "").toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-extrabold text-neutral-900">Blog Posts</h1>
                    <p className="text-sm text-neutral-400">Manage your blog content</p>
                </div>
                <Link href="/cihuy/blog/new"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#FD0001] hover:bg-[#C01718] text-white text-sm font-semibold transition-all shadow-sm shadow-[#FD0001]/25"
                >
                    <Plus className="w-4 h-4" /> New Post
                </Link>
            </div>

            <div className="bg-white rounded-2xl border border-neutral-100 overflow-hidden">
                <div className="flex items-center gap-3 px-5 py-4 border-b border-neutral-100">
                    <div className="relative flex-1 max-w-xs">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search posts…"
                            className="w-full pl-9 pr-4 py-2 text-sm border border-neutral-200 rounded-xl bg-neutral-50 focus:outline-none focus:ring-2 focus:ring-[#FD0001]/20 focus:border-[#FD0001]/40 transition-all" />
                    </div>
                    <button onClick={load} className="p-2 rounded-xl hover:bg-neutral-100 text-neutral-500 transition-colors"><RefreshCw className="w-4 h-4" /></button>
                    <span className="text-xs text-neutral-400 font-medium">{filtered.length} post{filtered.length !== 1 ? "s" : ""}</span>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="border-b border-neutral-100">
                                <th className="px-5 py-3 text-left text-xs font-bold text-neutral-400 uppercase tracking-widest">Title</th>
                                <th className="px-4 py-3 text-left text-xs font-bold text-neutral-400 uppercase tracking-widest">Category</th>
                                <th className="px-4 py-3 text-left text-xs font-bold text-neutral-400 uppercase tracking-widest">Status</th>
                                <th className="px-4 py-3 text-left text-xs font-bold text-neutral-400 uppercase tracking-widest">Published</th>
                                <th className="px-4 py-3 text-right text-xs font-bold text-neutral-400 uppercase tracking-widest">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-neutral-50">
                            {loading ? (
                                <tr><td colSpan={5} className="px-5 py-10 text-center text-neutral-400 text-sm">Loading…</td></tr>
                            ) : filtered.length === 0 ? (
                                <tr><td colSpan={5} className="px-5 py-10 text-center text-neutral-400 text-sm">No posts found.</td></tr>
                            ) : filtered.map((p) => (
                                <tr key={p.id} className="hover:bg-neutral-50/70 transition-colors">
                                    <td className="px-5 py-3.5">
                                        <div>
                                            <p className="font-semibold text-neutral-900">{truncate(p.title, 52)}</p>
                                            <p className="text-[11px] text-neutral-400 mt-0.5">/{p.slug}</p>
                                        </div>
                                    </td>
                                    <td className="px-4 py-3.5">
                                        <span className="px-2.5 py-1 rounded-full bg-neutral-100 text-neutral-600 text-xs font-medium">{p.category ?? "—"}</span>
                                    </td>
                                    <td className="px-4 py-3.5">
                                        <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${p.is_published ? "bg-emerald-50 text-emerald-600" : "bg-neutral-100 text-neutral-500"}`}>
                                            {p.is_published ? "Published" : "Draft"}
                                        </span>
                                    </td>
                                    <td className="px-4 py-3.5 text-neutral-400 text-xs">
                                        {p.published_at ? formatDate(p.published_at) : "—"}
                                    </td>
                                    <td className="px-4 py-3.5">
                                        <div className="flex items-center justify-end gap-1">
                                            <button onClick={() => togglePublish(p)} title={p.is_published ? "Unpublish" : "Publish"} className="p-1.5 rounded-lg hover:bg-neutral-100 transition-colors">
                                                {p.is_published
                                                    ? <ToggleRight className="w-4 h-4 text-emerald-500" />
                                                    : <ToggleLeft className="w-4 h-4 text-neutral-400" />}
                                            </button>
                                            <Link href={`/cihuy/blog/${p.id}`} className="p-1.5 rounded-lg hover:bg-blue-50 text-blue-500 transition-colors" title="Edit">
                                                <Pencil className="w-3.5 h-3.5" />
                                            </Link>
                                            <button onClick={() => handleDelete(p.id, p.title)} disabled={deleting === p.id}
                                                className="p-1.5 rounded-lg hover:bg-red-50 text-red-400 transition-colors disabled:opacity-50" title="Delete">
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
