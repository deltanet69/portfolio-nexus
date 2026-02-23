"use client";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import Link from "next/link";
import { Plus, Pencil, Trash2, RefreshCw } from "lucide-react";
import { formatDate } from "@/lib/admin-utils";
import type { AdminUser } from "@/lib/types/admin";

const ROLE_BADGE: Record<string, string> = {
    superadmin: "bg-[#FD0001]/10 text-[#FD0001]",
    editor: "bg-blue-50 text-blue-600",
};

export default function UsersListPage() {
    const [users, setUsers] = useState<AdminUser[]>([]);
    const [loading, setLoading] = useState(true);

    async function load() {
        setLoading(true);
        const { data, error } = await supabase.from("admin_users").select("*").order("created_at", { ascending: false });
        if (error) {
            console.error("Error loading admin users:", error);
        } else {
            console.log("Admin users loaded:", data?.length || 0);
            setUsers((data ?? []) as AdminUser[]);
        }
        setLoading(false);
    }

    useEffect(() => { load(); }, []);

    async function handleDelete(id: string, name: string) {
        if (!confirm(`Remove admin user "${name}"?`)) return;
        await supabase.from("admin_users").delete().eq("id", id);
        setUsers((prev) => prev.filter((u) => u.id !== id));
    }

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-extrabold text-neutral-900">Admin Users</h1>
                    <p className="text-sm text-neutral-400">Manage who has access to this admin panel</p>
                </div>
                <Link href="/cihuy/users/new"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#FD0001] hover:bg-[#C01718] text-white text-sm font-semibold transition-all shadow-sm shadow-[#FD0001]/25">
                    <Plus className="w-4 h-4" /> Add User
                </Link>
            </div>

            <div className="bg-white rounded-2xl border border-neutral-100 overflow-hidden">
                <div className="flex items-center justify-between px-5 py-4 border-b border-neutral-100">
                    <p className="text-xs font-bold text-neutral-400">{users.length} user{users.length !== 1 ? "s" : ""}</p>
                    <button onClick={load} className="p-2 rounded-xl hover:bg-neutral-100 text-neutral-500 transition-colors"><RefreshCw className="w-4 h-4" /></button>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="border-b border-neutral-100">
                                <th className="px-5 py-3 text-left text-xs font-bold text-neutral-400 uppercase tracking-widest">User</th>
                                <th className="px-4 py-3 text-left text-xs font-bold text-neutral-400 uppercase tracking-widest">Role</th>
                                <th className="px-4 py-3 text-left text-xs font-bold text-neutral-400 uppercase tracking-widest">Last Login</th>
                                <th className="px-4 py-3 text-left text-xs font-bold text-neutral-400 uppercase tracking-widest">Joined</th>
                                <th className="px-4 py-3 text-right text-xs font-bold text-neutral-400 uppercase tracking-widest">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-neutral-50">
                            {loading ? (
                                <tr><td colSpan={5} className="px-5 py-10 text-center text-neutral-400 text-sm">Loading…</td></tr>
                            ) : users.length === 0 ? (
                                <tr><td colSpan={5} className="px-5 py-10 text-center text-neutral-400 text-sm">No admin users found.</td></tr>
                            ) : users.map((u) => (
                                <tr key={u.id} className="hover:bg-neutral-50/70 transition-colors">
                                    <td className="px-5 py-3.5">
                                        <div className="flex items-center gap-3">
                                            <div className="w-9 h-9 rounded-full bg-[#FD0001]/10 flex items-center justify-center flex-shrink-0">
                                                <span className="text-xs font-extrabold text-[#FD0001]">
                                                    {(u.full_name ?? u.email ?? "?")[0].toUpperCase()}
                                                </span>
                                            </div>
                                            <div>
                                                <p className="font-semibold text-neutral-900">{u.full_name ?? "—"}</p>
                                                <p className="text-[11px] text-neutral-400">{u.email}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-4 py-3.5">
                                        <span className={`px-2.5 py-1 rounded-full text-xs font-bold capitalize ${ROLE_BADGE[u.role] ?? "bg-neutral-100 text-neutral-500"}`}>
                                            {u.role}
                                        </span>
                                    </td>
                                    <td className="px-4 py-3.5 text-neutral-400 text-xs">{u.last_login_at ? formatDate(u.last_login_at) : "Never"}</td>
                                    <td className="px-4 py-3.5 text-neutral-400 text-xs">{formatDate(u.created_at)}</td>
                                    <td className="px-4 py-3.5">
                                        <div className="flex items-center justify-end gap-2">
                                            <Link href={`/cihuy/users/${u.id}`} className="p-1.5 rounded-lg hover:bg-blue-50 text-blue-500 transition-colors" title="Edit">
                                                <Pencil className="w-3.5 h-3.5" />
                                            </Link>
                                            <button onClick={() => handleDelete(u.id, u.full_name ?? u.email ?? u.id)}
                                                className="p-1.5 rounded-lg hover:bg-red-50 text-red-400 transition-colors" title="Delete">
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
