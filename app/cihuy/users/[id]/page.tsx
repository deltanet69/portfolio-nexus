"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { ArrowLeft, Save, Trash2 } from "lucide-react";
import Link from "next/link";
import { formatDate } from "@/lib/admin-utils";
import type { AdminUser, UserRole } from "@/lib/types/admin";

const INPUT = "w-full px-4 py-3 rounded-xl border border-neutral-200 bg-white text-sm text-neutral-800 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#FD0001]/20 focus:border-[#FD0001]/50 transition-all";
const LABEL = "block text-sm font-semibold text-neutral-700 mb-1.5";

export default function EditAdminUserPage() {
    const { id } = useParams<{ id: string }>();
    const router = useRouter();
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [user, setUser] = useState<Partial<AdminUser>>({});
    const [newPassword, setNewPassword] = useState("");

    useEffect(() => {
        supabase.from("admin_users").select("*").eq("id", id).single().then(({ data }) => {
            if (data) setUser(data as AdminUser);
            setLoading(false);
        });
    }, [id]);

    function set<K extends keyof AdminUser>(key: K, val: AdminUser[K]) {
        setUser((prev) => ({ ...prev, [key]: val }));
    }

    async function handleSave(e: React.FormEvent) {
        e.preventDefault();
        setSaving(true);
        const { error } = await supabase.from("admin_users").update({
            full_name: user.full_name,
            phone: user.phone,
            role: user.role,
        }).eq("id", id);
        if (error) { alert(error.message); setSaving(false); return; }
        alert("User profile updated successfully!");
        router.push("/cihuy/users");
    }

    async function handleDelete() {
        if (!confirm("Remove this admin user? They will lose access.")) return;
        await supabase.from("admin_users").delete().eq("id", id);
        router.push("/cihuy/users");
    }

    if (loading) return <div className="flex items-center justify-center py-32"><div className="w-8 h-8 border-4 border-[#FD0001]/20 border-t-[#FD0001] rounded-full animate-spin" /></div>;

    return (
        <div className="space-y-6 max-w-xl">
            <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                    <Link href="/cihuy/users" className="p-2 rounded-xl hover:bg-neutral-200 transition-colors"><ArrowLeft className="w-4 h-4 text-neutral-600" /></Link>
                    <div>
                        <h1 className="text-2xl font-extrabold text-neutral-900">Edit User</h1>
                        <p className="text-sm text-neutral-400">{user.email}</p>
                    </div>
                </div>
                <button onClick={handleDelete} className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-red-500 hover:bg-red-50 border border-red-100 transition-colors">
                    <Trash2 className="w-4 h-4" /> Remove
                </button>
            </div>

            {/* Profile info card */}
            <div className="bg-white rounded-2xl border border-neutral-100 p-6">
                <div className="flex items-center gap-5 mb-6">
                    <div className="w-16 h-16 rounded-2xl bg-[#FD0001]/10 flex items-center justify-center">
                        <span className="text-2xl font-extrabold text-[#FD0001]">
                            {(user.full_name ?? user.email ?? "?")[0].toUpperCase()}
                        </span>
                    </div>
                    <div>
                        <p className="font-extrabold text-neutral-900 text-lg">{user.full_name ?? "—"}</p>
                        <p className="text-sm text-neutral-400">{user.email}</p>
                        <p className="text-xs text-neutral-400 mt-0.5">
                            Joined {user.created_at ? formatDate(user.created_at) : "—"}
                            {user.last_login_at ? ` · Last login ${formatDate(user.last_login_at)}` : ""}
                        </p>
                    </div>
                </div>

                <form onSubmit={handleSave} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                            <label className={LABEL}>Full Name *</label>
                            <input required value={user.full_name ?? ""} onChange={(e) => set("full_name", e.target.value)} className={INPUT} />
                        </div>
                        <div>
                            <label className={LABEL}>Phone</label>
                            <input type="tel" value={user.phone ?? ""} onChange={(e) => set("phone", e.target.value)} className={INPUT} />
                        </div>
                    </div>
                    <div>
                        <label className={LABEL}>Role</label>
                        <select value={user.role ?? "editor"} onChange={(e) => set("role", e.target.value as UserRole)} className={INPUT + " cursor-pointer"}>
                            <option value="editor">Editor</option>
                            <option value="superadmin">Superadmin</option>
                        </select>
                    </div>

                    <div className="pt-2 border-t border-neutral-100">
                        <label className={LABEL}>New Password <span className="text-neutral-400 font-normal">(leave blank to keep current)</span></label>
                        <input type="password" minLength={8} value={newPassword} onChange={(e) => setNewPassword(e.target.value)} placeholder="Min 8 characters" className={INPUT} />
                        <p className="text-xs text-neutral-400 mt-1.5">Password update requires Supabase service role key — contact system admin.</p>
                    </div>

                    <div className="flex items-center gap-4">
                        <button type="submit" disabled={saving}
                            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#FD0001] hover:bg-[#C01718] text-white font-semibold text-sm transition-all shadow-md shadow-[#FD0001]/25 disabled:opacity-60">
                            {saving ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <Save className="w-4 h-4" />}
                            Save Changes
                        </button>
                        <Link href="/cihuy/users" className="text-sm text-neutral-400 hover:text-neutral-700">Cancel</Link>
                    </div>
                </form>
            </div>
        </div>
    );
}
