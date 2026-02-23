"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { generateSlug } from "@/lib/admin-utils";
import TagsInput from "@/components/admin/TagsInput";
import RichTextEditor from "@/components/admin/RichTextEditor";
import { ArrowLeft, Save, Trash2 } from "lucide-react";
import Link from "next/link";
import ImageUpload from "@/components/admin/ImageUpload";
import GalleryUpload from "@/components/admin/GalleryUpload";
import type { Project } from "@/lib/types/admin";

const CATEGORIES = ["Web Development", "Mobile App", "UI/UX Design", "Branding", "Digital Marketing", "E-Commerce", "Other"];
const INPUT = "w-full px-4 py-3 rounded-xl border border-neutral-200 bg-white text-sm text-neutral-800 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#FD0001]/20 focus:border-[#FD0001]/50 transition-all";
const LABEL = "block text-sm font-semibold text-neutral-700 mb-1.5";

export default function EditProjectPage() {
    const { id } = useParams<{ id: string }>();
    const router = useRouter();
    const [saving, setSaving] = useState(false);
    const [loading, setLoading] = useState(true);
    const [form, setForm] = useState<Partial<Project>>({});

    useEffect(() => {
        supabase.from("projects").select("*").eq("id", id).single().then(({ data }) => {
            if (data) setForm(data as Project);
            setLoading(false);
        });
    }, [id]);

    function set<K extends keyof Project>(key: K, val: Project[K]) {
        setForm((prev) => {
            const next = { ...prev, [key]: val };
            if (key === "title") next.slug = generateSlug(val as string);
            return next;
        });
    }

    async function handleSave(e: React.FormEvent) {
        e.preventDefault();
        setSaving(true);
        const { error } = await supabase.from("projects").update({
            ...form,
            gallery: (form.gallery ?? []).filter(Boolean),
            updated_at: new Date().toISOString(),
        }).eq("id", id);
        if (error) { alert(error.message); setSaving(false); return; }
        router.push("/cihuy/projects");
    }

    async function handleDelete() {
        if (!confirm(`Delete "${form.title}"? Cannot be undone.`)) return;
        await supabase.from("projects").delete().eq("id", id);
        router.push("/cihuy/projects");
    }

    if (loading) return <div className="flex items-center justify-center py-32"><div className="w-8 h-8 border-4 border-[#FD0001]/20 border-t-[#FD0001] rounded-full animate-spin" /></div>;

    return (
        <div className="space-y-6 max-w-4xl">
            <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                    <Link href="/cihuy/projects" className="p-2 rounded-xl hover:bg-neutral-200 transition-colors">
                        <ArrowLeft className="w-4 h-4 text-neutral-600" />
                    </Link>
                    <div>
                        <h1 className="text-2xl font-extrabold text-neutral-900">Edit Project</h1>
                        <p className="text-sm text-neutral-400">{form.title}</p>
                    </div>
                </div>
                <button onClick={handleDelete} className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-red-500 hover:bg-red-50 transition-colors border border-red-100">
                    <Trash2 className="w-4 h-4" /> Delete
                </button>
            </div>

            <form onSubmit={handleSave} className="space-y-5">
                <div className="bg-white rounded-2xl border border-neutral-100 p-6 space-y-5">
                    <h2 className="font-extrabold text-neutral-800 text-sm uppercase tracking-widest text-[#FD0001]">Basic Info</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                            <label className={LABEL}>Title *</label>
                            <input required value={form.title ?? ""} onChange={(e) => set("title", e.target.value)} className={INPUT} />
                        </div>
                        <div>
                            <label className={LABEL}>Slug *</label>
                            <input required value={form.slug ?? ""} onChange={(e) => set("slug", e.target.value)} className={INPUT} />
                        </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                        <div>
                            <label className={LABEL}>Year</label>
                            <input type="number" value={form.year ?? ""} onChange={(e) => set("year", Number(e.target.value))} className={INPUT} />
                        </div>
                        <div>
                            <label className={LABEL}>Client</label>
                            <input value={form.client ?? ""} onChange={(e) => set("client", e.target.value)} className={INPUT} />
                        </div>
                        <div>
                            <label className={LABEL}>Category *</label>
                            <select required value={form.category ?? ""} onChange={(e) => set("category", e.target.value)} className={INPUT + " cursor-pointer"}>
                                <option value="" disabled>Select…</option>
                                {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
                            </select>
                        </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                            <label className={LABEL}>Location</label>
                            <input value={form.location ?? ""} onChange={(e) => set("location", e.target.value)} className={INPUT} />
                        </div>
                        <div>
                            <label className={LABEL}>Project URL</label>
                            <input type="url" value={form.url ?? ""} onChange={(e) => set("url", e.target.value)} className={INPUT} />
                        </div>
                    </div>
                    <div>
                        <label className={LABEL}>Tech Stack</label>
                        <TagsInput value={form.tech_stack ?? []} onChange={(v) => set("tech_stack", v)} />
                    </div>
                    <div className="flex items-center gap-3">
                        <input type="checkbox" id="featured" checked={form.featured ?? false} onChange={(e) => set("featured", e.target.checked)} className="w-4 h-4 accent-[#FD0001]" />
                        <label htmlFor="featured" className="text-sm font-semibold text-neutral-700 cursor-pointer">Mark as Featured</label>
                    </div>
                </div>

                <div className="bg-white rounded-2xl border border-neutral-100 p-6 space-y-5">
                    <h2 className="font-extrabold text-neutral-800 text-sm uppercase tracking-widest text-[#FD0001]">Description & Content</h2>
                    <div>
                        <label className={LABEL}>Short Description</label>
                        <textarea value={form.description ?? ""} onChange={(e) => set("description", e.target.value)} rows={3} className={INPUT + " resize-none"} />
                    </div>
                    <div>
                        <label className={LABEL}>Full Content</label>
                        <RichTextEditor value={form.content ?? ""} onChange={(v) => set("content", v)} />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div>
                            <label className={LABEL}>The Challenge</label>
                            <RichTextEditor
                                value={form.challenge ?? ""}
                                onChange={(v) => set("challenge", v)}
                            />
                        </div>
                        <div>
                            <label className={LABEL}>Our Solution</label>
                            <RichTextEditor
                                value={form.solution ?? ""}
                                onChange={(v) => set("solution", v)}
                            />
                        </div>
                    </div>

                    <div>
                        <label className={LABEL}>Deliverables (one per line)</label>
                        <textarea
                            value={(form.deliverables ?? []).join("\n")}
                            onChange={(e) => set("deliverables", e.target.value.split("\n"))}
                            rows={3}
                            className={INPUT + " resize-none"}
                            placeholder={"Final Design\nMobile App\nBackend System"}
                        />
                    </div>
                </div>

                <div className="bg-white rounded-2xl border border-neutral-100 p-6 space-y-6">
                    <h2 className="font-extrabold text-neutral-800 text-sm uppercase tracking-widest text-[#FD0001]">Media</h2>
                    <ImageUpload
                        label="Cover Image *"
                        value={form.cover_image ?? ""}
                        onChange={(url) => set("cover_image", url)}
                        folder="projects/covers"
                    />
                    <GalleryUpload
                        label="Project Gallery"
                        value={form.gallery ?? []}
                        onChange={(urls) => set("gallery", urls)}
                    />
                </div>

                <div className="bg-white rounded-2xl border border-neutral-100 p-6">
                    <h2 className="font-extrabold text-neutral-800 text-sm uppercase tracking-widest text-[#FD0001] mb-4">Testimonial</h2>
                    <textarea value={form.testimonial ?? ""} onChange={(e) => set("testimonial", e.target.value)} rows={3} className={INPUT + " resize-none"} />
                </div>

                <div className="flex items-center gap-4 pb-6">
                    <button type="submit" disabled={saving}
                        className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#FD0001] hover:bg-[#C01718] text-white font-semibold text-sm transition-all shadow-md shadow-[#FD0001]/25 disabled:opacity-60"
                    >
                        {saving ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <Save className="w-4 h-4" />}
                        Save Changes
                    </button>
                    <Link href="/cihuy/projects" className="text-sm text-neutral-400 hover:text-neutral-700 transition-colors">Cancel</Link>
                </div>
            </form>
        </div>
    );
}
