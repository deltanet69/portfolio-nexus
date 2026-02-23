"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { ArrowLeft, Save } from "lucide-react";
import Link from "next/link";
import type { UserRole } from "@/lib/types/admin";

const INPUT = "w-full px-4 py-3 rounded-xl border border-neutral-200 bg-white text-sm text-neutral-800 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#FD0001]/20 focus:border-[#FD0001]/50 transition-all";
const LABEL = "block text-sm font-semibold text-neutral-700 mb-1.5";

export default function NewAdminUserPage() {
    const router = useRouter();
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [form, setForm] = useState({
        full_name: "", email: "", phone: "",
        password: "", role: "editor" as UserRole,
    });

    function set<K extends keyof typeof form>(key: K, val: typeof form[K]) {
        setForm((prev) => ({ ...prev, [key]: val }));
    }

    async function handleSave(e: React.FormEvent) {
        e.preventDefault();
        setSaving(true);
        setError("");

        try {
            // 1. Create auth user
            const { data: signUpData, error: signUpErr } = await supabase.auth.signUp({
                email: form.email,
                password: form.password,
                options: {
                    data: {
                        full_name: form.full_name,
                        role: form.role,
                    }
                }
            });

            if (signUpErr || !signUpData.user) throw signUpErr || new Error("Failed to create user.");

            // 2. Insert profile into admin_users table
            const { error: insertErr } = await supabase.from("admin_users").insert([{
                id: signUpData.user.id,
                full_name: form.full_name,
                email: form.email,
                phone: form.phone,
                role: form.role,
            }]);

            if (insertErr) throw insertErr;

            alert("Admin user created successfully! If email confirmation is enabled, they will need to check their inbox.");
            router.push("/cihuy/users");
        } catch (err: any) {
            setError(err.message || "An unexpected error occurred.");
            setSaving(false);
        }
    }

    return (
        <div className="space-y-6 max-w-xl">
            <div className="flex items-center gap-4">
                <Link href="/cihuy/users" className="p-2 rounded-xl hover:bg-neutral-200 transition-colors"><ArrowLeft className="w-4 h-4 text-neutral-600" /></Link>
                <div>
                    <h1 className="text-2xl font-extrabold text-neutral-900">New Admin User</h1>
                    <p className="text-sm text-neutral-400">Add a new user to the admin panel</p>
                </div>
            </div>

            <form onSubmit={handleSave} className="bg-white rounded-2xl border border-neutral-100 p-7 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                        <label className={LABEL}>Full Name *</label>
                        <input required value={form.full_name} onChange={(e) => set("full_name", e.target.value)} placeholder="Budi Santoso" className={INPUT} />
                    </div>
                    <div>
                        <label className={LABEL}>Phone</label>
                        <input type="tel" value={form.phone} onChange={(e) => set("phone", e.target.value)} placeholder="+62 8xx" className={INPUT} />
                    </div>
                </div>
                <div>
                    <label className={LABEL}>Email *</label>
                    <input required type="email" value={form.email} onChange={(e) => set("email", e.target.value)} placeholder="admin@nexusdigital.id" className={INPUT} />
                </div>
                <div>
                    <label className={LABEL}>Password *</label>
                    <input required type="password" minLength={8} value={form.password} onChange={(e) => set("password", e.target.value)} placeholder="Min 8 characters" className={INPUT} />
                </div>
                <div>
                    <label className={LABEL}>Role *</label>
                    <select required value={form.role} onChange={(e) => set("role", e.target.value as UserRole)} className={INPUT + " cursor-pointer"}>
                        <option value="editor">Editor</option>
                        <option value="superadmin">Superadmin</option>
                    </select>
                </div>

                {error && (
                    <div className="px-4 py-3 rounded-xl bg-red-50 border border-red-100 text-sm text-red-600">{error}</div>
                )}

                <div className="flex items-center gap-4 pt-2">
                    <button type="submit" disabled={saving}
                        className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#FD0001] hover:bg-[#C01718] text-white font-semibold text-sm transition-all shadow-md shadow-[#FD0001]/25 disabled:opacity-60">
                        {saving ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <Save className="w-4 h-4" />}
                        Create User
                    </button>
                    <Link href="/cihuy/users" className="text-sm text-neutral-400 hover:text-neutral-700">Cancel</Link>
                </div>
            </form>
        </div>
    );
}
