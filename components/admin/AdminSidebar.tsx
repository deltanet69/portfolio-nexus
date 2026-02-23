"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import {
    LayoutDashboard, FolderKanban, FileText, Mail,
    Users, LogOut, ChevronRight, X,
} from "lucide-react";

const NAV = [
    { href: "/cihuy/dashboard", icon: LayoutDashboard, label: "Dashboard" },
    { href: "/cihuy/projects", icon: FolderKanban, label: "Projects" },
    { href: "/cihuy/blog", icon: FileText, label: "Blog Posts" },
    { href: "/cihuy/messages", icon: Mail, label: "Messages" },
    { href: "/cihuy/users", icon: Users, label: "Admin Users" },
];

interface Props {
    open: boolean;
    onClose: () => void;
    collapsed: boolean;
    onToggleCollapse: () => void;
}

export default function AdminSidebar({ open, onClose, collapsed, onToggleCollapse }: Props) {
    const pathname = usePathname();
    const router = useRouter();

    async function handleLogout() {
        await supabase.auth.signOut();
        router.replace("/cihuy/login");
    }

    return (
        <aside className={`
            fixed top-0 left-0 h-screen bg-white shadow-xl z-30 flex flex-col
            transition-all duration-300 ease-in-out
            ${open ? "translate-x-0" : "-translate-x-full"}
            ${collapsed ? "lg:w-20" : "lg:w-64"}
            lg:relative lg:translate-x-0 lg:shadow-none lg:z-auto
        `}>
            {/* Logo area */}
            <div className={`flex items-center justify-between border-b border-neutral-100 transition-all duration-300 ${collapsed ? "px-4 py-5" : "px-6 py-6"}`}>
                <Link href="/cihuy/dashboard" className="flex items-center gap-4 overflow-hidden group/logo">
                    <div className={`relative shrink-0 transition-all duration-300 flex items-center justify-center ${collapsed ? "w-12 h-12" : "w-10 h-10"}`}>
                        <img src="/logo.png" alt="Logo" className="w-full h-full object-contain" />
                    </div>
                </Link>
                {/* Mobile Close */}
                <button onClick={onClose} className="lg:hidden text-neutral-400 hover:text-neutral-700">
                    <X className="w-5 h-5" />
                </button>
            </div>

            {/* Nav */}
            <nav className="flex-1 px-3 py-6 space-y-1 overflow-y-auto no-scrollbar">
                {!collapsed && (
                    <p className="px-3 text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-4">Menu</p>
                )}
                {NAV.map(({ href, icon: Icon, label }) => {
                    const active = pathname.startsWith(href);
                    return (
                        <Link
                            key={href}
                            href={href}
                            onClick={onClose}
                            title={collapsed ? label : ""}
                            className={`flex items-center gap-3 px-4 py-3.5 rounded-xl text-sm font-semibold transition-all duration-200 group relative ${active
                                ? "bg-[#FD0001] text-white shadow-md shadow-[#FD0001]/25"
                                : "text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900"
                                }`}
                        >
                            <Icon className={`w-4 h-4 shrink-0 transition-transform group-hover:scale-110 ${active ? "animate-pulse" : ""}`} />
                            {!collapsed && <span className="truncate whitespace-nowrap">{label}</span>}
                            {active && !collapsed && <ChevronRight className="absolute right-3 w-3.5 h-3.5 opacity-70" />}
                        </Link>
                    );
                })}
            </nav>

            {/* Footer */}
            <div className={`py-4 border-t border-neutral-100 space-y-1 ${collapsed ? "px-2" : "px-3"}`}>
                {/* Desktop Collapse Toggle (Moved here) */}
                <button
                    onClick={onToggleCollapse}
                    className={`hidden lg:flex w-full items-center gap-3 py-2.5 rounded-xl text-sm font-medium text-neutral-500 hover:bg-neutral-100 hover:text-neutral-800 transition-all duration-200 ${collapsed ? "justify-center" : "px-4"}`}
                >
                    <div className={`transition-transform duration-300 ${collapsed ? "rotate-0" : "rotate-180"}`}>
                        <ChevronRight className="w-4 h-4 shrink-0" />
                    </div>
                    {!collapsed && <span className="truncate">Collapse Sidebar</span>}
                </button>

                <Link
                    href="/"
                    target="_blank"
                    className={`flex items-center gap-3 py-2.5 rounded-xl text-sm font-medium text-neutral-500 hover:bg-neutral-100 hover:text-neutral-800 transition-all duration-200 ${collapsed ? "justify-center" : "px-4"}`}
                >
                    <ChevronRight className={`w-4 h-4 shrink-0 ${collapsed ? "" : "rotate-180 text-neutral-400"}`} />
                    {!collapsed && <span className="truncate">View Public Site</span>}
                </Link>
                <button
                    onClick={handleLogout}
                    className={`w-full flex items-center gap-3 py-2.5 rounded-xl text-sm font-medium text-red-500 hover:bg-red-50 transition-all duration-200 ${collapsed ? "justify-center" : "px-4"}`}
                >
                    <LogOut className="w-4 h-4 shrink-0" />
                    {!collapsed && <span className="truncate">Logout</span>}
                </button>
            </div>
        </aside>
    );
}
