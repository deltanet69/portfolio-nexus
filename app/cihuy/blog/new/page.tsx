"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { generateSlug } from "@/lib/admin-utils";
import TagsInput from "@/components/admin/TagsInput";
import RichTextEditor from "@/components/admin/RichTextEditor";
import { ArrowLeft, Save } from "lucide-react";
import Link from "next/link";
import ImageUpload from "@/components/admin/ImageUpload";

const CATEGORIES = ["Technology", "Design", "Business", "Tutorial", "News", "Other"];
const INPUT = "w-full px-4 py-3 rounded-xl border border-neutral-200 bg-white text-sm text-neutral-800 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#FD0001]/20 focus:border-[#FD0001]/50 transition-all";
const LABEL = "block text-sm font-semibold text-neutral-700 mb-1.5";

export default function NewBlogPostPage() {
    const router = useRouter();
    const [saving, setSaving] = useState(false);
    const [form, setForm] = useState({
        title: "", slug: "", excerpt: "", content: "",
        cover_image: "", thumbnail: "", category: "", tags: [] as string[],
        author: "", author_role: "", gallery: [] as string[],
        quote_text: "", quote_author: "", read_time: 5,
        is_published: false,
        published_at: new Date().toISOString().slice(0, 16),
        meta_title: "", meta_description: "",
    });

    function set<K extends keyof typeof form>(key: K, val: typeof form[K]) {
        setForm((prev) => {
            const next = { ...prev, [key]: val };
            if (key === "title") next.slug = generateSlug(val as string);
            return next;
        });
    }

    async function handleSave(e: React.FormEvent) {
        e.preventDefault();
        setSaving(true);
        const { error } = await supabase.from("blog_posts").insert([{
            ...form,
            gallery: form.gallery.filter(Boolean),
            published_at: form.is_published ? new Date(form.published_at).toISOString() : null,
        }]);
        if (error) { alert(error.message); setSaving(false); return; }
        router.push("/cihuy/blog");
    }

    return (
        <div className="space-y-6 max-w-4xl">
            <div className="flex items-center gap-4">
                <Link href="/cihuy/blog" className="p-2 rounded-xl hover:bg-neutral-200 transition-colors"><ArrowLeft className="w-4 h-4 text-neutral-600" /></Link>
                <div>
                    <h1 className="text-2xl font-extrabold text-neutral-900">New Blog Post</h1>
                    <p className="text-sm text-neutral-400">Create a new article</p>
                </div>
            </div>

            <form onSubmit={handleSave} className="space-y-5">
                {/* Core */}
                <div className="bg-white rounded-2xl border border-neutral-100 p-6 space-y-5">
                    <h2 className="font-extrabold text-sm uppercase tracking-widest text-[#FD0001]">Post Details</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                            <label className={LABEL}>Title *</label>
                            <input required value={form.title} onChange={(e) => set("title", e.target.value)} placeholder="Post title…" className={INPUT} />
                        </div>
                        <div>
                            <label className={LABEL}>Slug *</label>
                            <input required value={form.slug} onChange={(e) => set("slug", e.target.value)} className={INPUT} />
                        </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                            <label className={LABEL}>Category</label>
                            <select value={form.category} onChange={(e) => set("category", e.target.value)} className={INPUT + " cursor-pointer"}>
                                <option value="">Select…</option>
                                {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
                            </select>
                        </div>
                        <div>
                            <label className={LABEL}>Read Time (min)</label>
                            <input type="number" min={1} value={form.read_time} onChange={(e) => set("read_time", Number(e.target.value))} className={INPUT} />
                        </div>
                    </div>
                    <div>
                        <label className={LABEL}>Excerpt</label>
                        <textarea value={form.excerpt} onChange={(e) => set("excerpt", e.target.value)} rows={2} placeholder="Short summary…" className={INPUT + " resize-none"} />
                    </div>
                    <div>
                        <label className={LABEL}>Tags</label>
                        <TagsInput value={form.tags} onChange={(v) => set("tags", v)} />
                    </div>
                </div>

                {/* Author */}
                <div className="bg-white rounded-2xl border border-neutral-100 p-6 space-y-5">
                    <h2 className="font-extrabold text-sm uppercase tracking-widest text-[#FD0001]">Author</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                            <label className={LABEL}>Author Name</label>
                            <input value={form.author} onChange={(e) => set("author", e.target.value)} placeholder="Full name" className={INPUT} />
                        </div>
                        <div>
                            <label className={LABEL}>Author Role</label>
                            <input value={form.author_role} onChange={(e) => set("author_role", e.target.value)} placeholder="e.g. CEO, Designer" className={INPUT} />
                        </div>
                    </div>
                </div>

                {/* Content */}
                <div className="bg-white rounded-2xl border border-neutral-100 p-6 space-y-5">
                    <h2 className="font-extrabold text-sm uppercase tracking-widest text-[#FD0001]">Content</h2>
                    <div>
                        <label className={LABEL}>Full Content (Rich Text)</label>
                        <RichTextEditor value={form.content} onChange={(v) => set("content", v)} />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                            <label className={LABEL}>Pull Quote</label>
                            <textarea value={form.quote_text} onChange={(e) => set("quote_text", e.target.value)} rows={2} className={INPUT + " resize-none"} placeholder="Memorable quote…" />
                        </div>
                        <div>
                            <label className={LABEL}>Quote Author</label>
                            <input value={form.quote_author} onChange={(e) => set("quote_author", e.target.value)} className={INPUT} placeholder="— Name, Role" />
                        </div>
                    </div>
                </div>

                {/* Media */}
                <div className="bg-white rounded-2xl border border-neutral-100 p-6 space-y-6">
                    <h2 className="font-extrabold text-sm uppercase tracking-widest text-[#FD0001]">Media</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <ImageUpload
                            label="Thumbnail Image *"
                            value={form.thumbnail}
                            onChange={(url) => set("thumbnail", url)}
                            folder="blog/thumbnails"
                        />
                        <ImageUpload
                            label="Cover Image *"
                            value={form.cover_image}
                            onChange={(url) => set("cover_image", url)}
                            folder="blog/covers"
                        />
                    </div>
                    <div>
                        <label className={LABEL}>Gallery URLs (one per line)</label>
                        <textarea value={form.gallery.join("\n")} onChange={(e) => set("gallery", e.target.value.split("\n"))} rows={3} className={INPUT + " resize-none font-mono text-xs"} placeholder="https://..." />
                    </div>
                </div>

                {/* Publish + SEO */}
                <div className="bg-white rounded-2xl border border-neutral-100 p-6 space-y-5">
                    <h2 className="font-extrabold text-sm uppercase tracking-widest text-[#FD0001]">Publish & SEO</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                            <label className={LABEL}>Published Date</label>
                            <input type="datetime-local" value={form.published_at} onChange={(e) => set("published_at", e.target.value)} className={INPUT} />
                        </div>
                        <div className="flex items-center gap-3 self-end pb-1">
                            <button type="button" onClick={() => set("is_published", !form.is_published)}
                                className={`relative w-11 h-6 rounded-full transition-colors duration-300 ${form.is_published ? "bg-emerald-500" : "bg-neutral-300"}`}>
                                <div className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-all duration-300 ${form.is_published ? "left-6" : "left-1"}`} />
                            </button>
                            <span className="text-sm font-semibold text-neutral-700">{form.is_published ? "Published" : "Draft"}</span>
                        </div>
                    </div>
                    <div>
                        <label className={LABEL}>Meta Title (SEO)</label>
                        <input value={form.meta_title} onChange={(e) => set("meta_title", e.target.value)} placeholder="Defaults to post title" className={INPUT} />
                    </div>
                    <div>
                        <label className={LABEL}>Meta Description (SEO)</label>
                        <textarea value={form.meta_description} onChange={(e) => set("meta_description", e.target.value)} rows={2} placeholder="160 character max" className={INPUT + " resize-none"} />
                    </div>
                </div>

                <div className="flex items-center gap-4 pb-6">
                    <button type="submit" disabled={saving}
                        className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#FD0001] hover:bg-[#C01718] text-white font-semibold text-sm transition-all shadow-md shadow-[#FD0001]/25 disabled:opacity-60"
                    >
                        {saving ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <Save className="w-4 h-4" />}
                        Publish Post
                    </button>
                    <Link href="/cihuy/blog" className="text-sm text-neutral-400 hover:text-neutral-700">Cancel</Link>
                </div>
            </form>
        </div>
    );
}
