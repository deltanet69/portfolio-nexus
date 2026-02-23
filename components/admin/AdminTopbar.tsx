"use client";
import { useEffect, useState } from "react";
import { Menu, Bell, ChevronDown } from "lucide-react";
import { supabase } from "@/lib/supabase";
import Link from "next/link";
import type { AdminUser } from "@/lib/types/admin";

interface Props { onMenuClick: () => void; }

export default function AdminTopbar({ onMenuClick }: Props) {
    const [profile, setProfile] = useState<AdminUser | null>(null);
    const [unreadCount, setUnreadCount] = useState(0);

    useEffect(() => {
        async function load() {
            const { data: { user } } = await supabase.auth.getUser();
            if (user) {
                const { data: profile } = await supabase.from("admin_users").select("*").eq("id", user.id).single();
                setProfile(profile as AdminUser);
            }

            const { count } = await supabase.from("contact_messages").select("*", { count: "exact", head: true }).eq("read", false);
            setUnreadCount(count ?? 0);
        }
        load();
    }, []);

    const email = profile?.email ?? "admin@nexus.id";
    const displayName = profile?.full_name ?? email.split("@")[0];
    const initials = (profile?.full_name ? profile.full_name.slice(0, 2) : email.slice(0, 2)).toUpperCase();

    return (
        <header className="bg-white border-b border-neutral-100 px-4 lg:px-7 py-3.5 flex items-center gap-4">
            {/* Hamburger (mobile) */}
            <button
                onClick={onMenuClick}
                className="lg:hidden p-2 rounded-xl hover:bg-neutral-100 text-neutral-600 transition-colors"
            >
                <Menu className="w-5 h-5" />
            </button>

            {/* Title / Search area */}
            <div className="flex-1 hidden sm:block">
                <h2 className="text-sm font-bold text-neutral-800 uppercase tracking-widest opacity-30">Management Console</h2>
            </div>

            {/* Right actions */}
            <div className="flex items-center gap-2 lg:gap-4">
                {/* Notification bell */}
                <Link
                    href="/cihuy/messages"
                    className="relative p-2.5 rounded-xl hover:bg-neutral-100 text-neutral-500 transition-all hover:scale-105"
                >
                    <Bell className="w-5 h-5" />
                    {unreadCount > 0 && (
                        <span className="absolute top-2 right-2 w-4 h-4 bg-[#FD0001] border-2 border-white rounded-full text-[10px] font-bold text-white flex items-center justify-center">
                            {unreadCount > 9 ? "9+" : unreadCount}
                        </span>
                    )}
                </Link>

                {/* User Info */}
                <Link
                    href="/cihuy/profile"
                    className="flex items-center gap-3 p-1 pl-2 rounded-2xl hover:bg-neutral-50 transition-all group"
                >
                    <div className="hidden lg:block text-right">
                        <p className="text-xs font-extrabold text-neutral-900 leading-none group-hover:text-[#FD0001] transition-colors">{displayName}</p>
                        <p className="text-[10px] text-neutral-400 mt-1 capitalize">{profile?.role ?? "Admin"}</p>
                    </div>
                    <div className="w-10 h-10 rounded-xl bg-[#FD0001] flex items-center justify-center shadow-lg shadow-[#FD0001]/20 group-hover:scale-105 transition-transform">
                        <span className="text-white text-xs font-extrabold">{initials}</span>
                    </div>
                    <ChevronDown className="w-4 h-4 text-neutral-400 group-hover:text-neutral-600 transition-colors hidden sm:block" />
                </Link>
            </div>
        </header>
    );
}
