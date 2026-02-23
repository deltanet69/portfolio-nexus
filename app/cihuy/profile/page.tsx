"use client";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import type { AdminUser } from "@/lib/types/admin";
import { User, Mail, Phone, Shield, Calendar, Clock, Save, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { toast } from "react-hot-toast";

export default function ProfilePage() {
    const [profile, setProfile] = useState<AdminUser | null>(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [formData, setFormData] = useState({
        full_name: "",
        phone: "",
    });

    useEffect(() => {
        async function loadProfile() {
            const { data: { user } } = await supabase.auth.getUser();
            if (user) {
                const { data } = await supabase
                    .from("admin_users")
                    .select("*")
                    .eq("id", user.id)
                    .single();

                if (data) {
                    setProfile(data as AdminUser);
                    setFormData({
                        full_name: data.full_name || "",
                        phone: data.phone || "",
                    });
                }
            }
            setLoading(false);
        }
        loadProfile();
    }, []);

    async function handleSave(e: React.FormEvent) {
        e.preventDefault();
        setSaving(true);
        try {
            const { error } = await supabase
                .from("admin_users")
                .update({
                    full_name: formData.full_name,
                    phone: formData.phone,
                })
                .eq("id", profile?.id);

            if (error) throw error;
            toast.success("Profile updated successfully");
            setProfile(prev => prev ? { ...prev, ...formData } : null);
        } catch (error: any) {
            toast.error(error.message);
        } finally {
            setSaving(false);
        }
    }

    if (loading) {
        return (
            <div className="flex items-center justify-center h-[60vh]">
                <div className="w-8 h-8 border-4 border-[#FD0001]/20 border-t-[#FD0001] rounded-full animate-spin" />
            </div>
        );
    }

    if (!profile) {
        return (
            <div className="text-center py-10">
                <p className="text-neutral-500">Profile not found.</p>
                <Link href="/cihuy/dashboard" className="text-[#FD0001] hover:underline mt-2 inline-block">Back to Dashboard</Link>
            </div>
        );
    }

    const initials = (profile.full_name || profile.email || "A").slice(0, 2).toUpperCase();

    return (
        <div className="max-w-4xl mx-auto space-y-6">
            <div className="flex items-center gap-4 mb-2">
                <Link href="/cihuy/dashboard" className="p-2 rounded-xl hover:bg-white transition-colors text-neutral-400 hover:text-neutral-600">
                    <ArrowLeft className="w-5 h-5" />
                </Link>
                <div>
                    <h1 className="text-2xl font-bold text-neutral-900 tracking-tight">Account Settings</h1>
                    <p className="text-sm text-neutral-500">Manage your profile and account preferences</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Profile Card */}
                <div className="lg:col-span-1 space-y-6">
                    <div className="bg-white rounded-3xl p-6 shadow-sm border border-neutral-100 flex flex-col items-center text-center">
                        <div className="w-24 h-24 rounded-2xl bg-[#FD0001] flex items-center justify-center shadow-xl shadow-[#FD0001]/20 mb-4">
                            <span className="text-white text-3xl font-extrabold">{initials}</span>
                        </div>
                        <h2 className="text-lg font-bold text-neutral-900">{profile.full_name || "Admin User"}</h2>
                        <p className="text-sm text-neutral-500 mb-4">{profile.email}</p>
                        <div className="flex items-center gap-1.5 px-3 py-1 bg-red-50 text-[#FD0001] rounded-full text-[10px] font-bold uppercase tracking-wider">
                            <Shield className="w-3 h-3" />
                            {profile.role}
                        </div>
                    </div>

                    <div className="bg-white rounded-3xl p-6 shadow-sm border border-neutral-100 space-y-4">
                        <h3 className="text-sm font-bold text-neutral-900 flex items-center gap-2">
                            <Clock className="w-4 h-4 text-neutral-400" />
                            Account Activity
                        </h3>
                        <div className="space-y-3">
                            <div>
                                <p className="text-[10px] text-neutral-400 font-bold uppercase tracking-widest">Joined On</p>
                                <p className="text-sm text-neutral-600 font-medium">{new Date(profile.created_at).toLocaleDateString()}</p>
                            </div>
                            <div>
                                <p className="text-[10px] text-neutral-400 font-bold uppercase tracking-widest">Last Login</p>
                                <p className="text-sm text-neutral-600 font-medium">
                                    {profile.last_login_at ? new Date(profile.last_login_at).toLocaleString() : "First session"}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Edit Form */}
                <div className="lg:col-span-2">
                    <form onSubmit={handleSave} className="bg-white rounded-3xl p-8 shadow-sm border border-neutral-100 space-y-8">
                        <div className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-neutral-400 uppercase tracking-widest px-1">Full Name</label>
                                    <div className="relative group">
                                        <User className="absolute left-4 top-3.5 w-5 h-5 text-neutral-400 group-focus-within:text-[#FD0001] transition-colors" />
                                        <input
                                            type="text"
                                            value={formData.full_name}
                                            onChange={e => setFormData({ ...formData, full_name: e.target.value })}
                                            className="w-full pl-12 pr-4 py-3.5 bg-neutral-50 border-none rounded-2xl focus:ring-2 focus:ring-[#FD0001]/20 font-medium text-neutral-900 transition-all"
                                            placeholder="Enter your name"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-neutral-400 uppercase tracking-widest px-1">Phone Number</label>
                                    <div className="relative group">
                                        <Phone className="absolute left-4 top-3.5 w-5 h-5 text-neutral-400 group-focus-within:text-[#FD0001] transition-colors" />
                                        <input
                                            type="tel"
                                            value={formData.phone}
                                            onChange={e => setFormData({ ...formData, phone: e.target.value })}
                                            className="w-full pl-12 pr-4 py-3.5 bg-neutral-50 border-none rounded-2xl focus:ring-2 focus:ring-[#FD0001]/20 font-medium text-neutral-900 transition-all"
                                            placeholder="e.g +62 812..."
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-bold text-neutral-400 uppercase tracking-widest px-1">Email Address</label>
                                <div className="relative opacity-60">
                                    <Mail className="absolute left-4 top-3.5 w-5 h-5 text-neutral-400" />
                                    <input
                                        type="email"
                                        value={profile.email || ""}
                                        disabled
                                        className="w-full pl-12 pr-4 py-3.5 bg-neutral-100 border-none rounded-2xl font-medium text-neutral-600 cursor-not-allowed"
                                    />
                                </div>
                                <p className="text-[10px] text-neutral-400 px-1 mt-1">Email cannot be changed directly for security reasons.</p>
                            </div>
                        </div>

                        <div className="flex items-center justify-end pt-4 border-t border-neutral-100">
                            <button
                                type="submit"
                                disabled={saving}
                                className="px-8 py-3.5 bg-[#FD0001] text-white text-sm font-bold rounded-2xl flex items-center gap-2 hover:bg-[#D90000] disabled:opacity-50 transition-all shadow-lg shadow-[#FD0001]/30 active:scale-95"
                            >
                                {saving ? (
                                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                ) : (
                                    <Save className="w-4 h-4" />
                                )}
                                Save Changes
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
