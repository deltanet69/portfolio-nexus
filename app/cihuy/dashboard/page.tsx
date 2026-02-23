"use client";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import Link from "next/link";
import {
    FolderKanban, FileText, Mail, Users,
    TrendingUp, Eye, ArrowRight, Clock, Plus,
} from "lucide-react";
import { formatDate } from "@/lib/admin-utils";

interface Stats { projects: number; posts: number; messages: number; unread: number; }
interface RecentProject { id: string; title: string; category: string | null; updated_at: string; }
interface RecentPost { id: string; title: string; is_published: boolean; updated_at: string; }
interface RecentMsg { id: string; first_name: string | null; last_name: string | null; email: string | null; service: string | null; created_at: string; read: boolean; }

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function MiniBarChart({ data }: { data: number[] }) {
    const max = Math.max(...data, 1);
    return (
        <div className="flex items-end gap-1 h-16">
            {data.map((v, i) => (
                <div key={i} className="flex-1 flex flex-col items-center justify-end gap-1">
                    <div
                        style={{ height: `${Math.round((v / max) * 100)}%` }}
                        className={`w-full rounded-sm transition-all duration-500 ${i === data.length - 1 ? "bg-[#FD0001]" : "bg-neutral-200"}`}
                    />
                </div>
            ))}
        </div>
    );
}

export default function DashboardPage() {
    const [stats, setStats] = useState<Stats>({ projects: 0, posts: 0, messages: 0, unread: 0 });
    const [recentProjects, setRecentProjects] = useState<RecentProject[]>([]);
    const [recentPosts, setRecentPosts] = useState<RecentPost[]>([]);
    const [recentMsgs, setRecentMsgs] = useState<RecentMsg[]>([]);
    const [chartData] = useState([12, 19, 8, 25, 17, 30, 22, 28, 35, 42, 31, 50]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function load() {
            const [
                { count: projectsCount, error: err1 },
                { count: postsCount, error: err2 },
                { count: messagesCount, error: err3 },
                { count: unreadCount, error: err4 },
                { data: proj, error: err5 },
                { data: posts, error: err6 },
                { data: msgs, error: err7 },
            ] = await Promise.all([
                supabase.from("projects").select("*", { count: "exact", head: true }),
                supabase.from("blog_posts").select("*", { count: "exact", head: true }),
                supabase.from("contact_messages").select("*", { count: "exact", head: true }),
                supabase.from("contact_messages").select("*", { count: "exact", head: true }).eq("read", false),
                supabase.from("projects").select("id,title,category,created_at").order("created_at", { ascending: false }).limit(5),
                supabase.from("blog_posts").select("id,title,is_published,created_at").order("created_at", { ascending: false }).limit(5),
                supabase.from("contact_messages").select("id,first_name,last_name,email,service,created_at,read").order("created_at", { ascending: false }).limit(5),
            ]);

            if (err1 || err2 || err3 || err4 || err5 || err6 || err7) {
                console.error("Dashboard Load Errors:", { err1, err2, err3, err4, err5, err6, err7 });
            }

            setStats({
                projects: projectsCount ?? 0,
                posts: postsCount ?? 0,
                messages: messagesCount ?? 0,
                unread: unreadCount ?? 0,
            });

            // Map created_at to updated_at for UI compatibility if needed
            setRecentProjects((proj?.map(p => ({ ...p, updated_at: p.created_at })) ?? []) as RecentProject[]);
            setRecentPosts((posts?.map(p => ({ ...p, updated_at: p.created_at })) ?? []) as RecentPost[]);
            setRecentMsgs((msgs ?? []) as RecentMsg[]);
            setLoading(false);
        }
        load();
    }, []);

    const statCards = [
        { icon: FolderKanban, label: "Total Projects", value: stats.projects, color: "text-blue-600", bg: "bg-blue-50", href: "/cihuy/projects" },
        { icon: FileText, label: "Blog Posts", value: stats.posts, color: "text-violet-600", bg: "bg-violet-50", href: "/cihuy/blog" },
        { icon: Mail, label: "Messages", value: stats.messages, color: "text-amber-600", bg: "bg-amber-50", href: "/cihuy/messages" },
        { icon: Eye, label: "Unread Messages", value: stats.unread, color: "text-[#FD0001]", bg: "bg-red-50", href: "/cihuy/messages" },
    ];

    return (
        <div className="space-y-7">
            {/* Page header */}
            <div>
                <h1 className="text-2xl font-extrabold text-neutral-900">Dashboard</h1>
                <p className="text-sm text-neutral-400 mt-0.5">Welcome back! Here&apos;s what&apos;s going on.</p>
            </div>

            {/* Stat cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {statCards.map(({ icon: Icon, label, value, color, bg, href }) => (
                    <Link key={label} href={href}
                        className="bg-white rounded-2xl p-5 border border-neutral-100 hover:border-neutral-200 hover:shadow-md transition-all duration-300 group"
                    >
                        <div className={`w-10 h-10 ${bg} rounded-xl flex items-center justify-center mb-4`}>
                            <Icon className={`w-5 h-5 ${color}`} />
                        </div>
                        <p className="text-2xl font-extrabold text-neutral-900">
                            {loading ? "—" : value}
                        </p>
                        <p className="text-xs text-neutral-400 mt-1 font-medium">{label}</p>
                    </Link>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                {/* Chart */}
                <div className="lg:col-span-2 bg-white rounded-2xl p-6 border border-neutral-100">
                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <h2 className="font-extrabold text-neutral-900">Site Activity</h2>
                            <p className="text-xs text-neutral-400 mt-0.5">Monthly visitors overview</p>
                        </div>
                        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-600">
                            <TrendingUp className="w-3 h-3" />
                            <span className="text-xs font-bold">+24%</span>
                        </div>
                    </div>
                    {/* Simple bar chart (SVG) */}
                    <div className="space-y-2">
                        <MiniBarChart data={chartData} />
                        <div className="flex gap-1">
                            {MONTHS.map((m, i) => (
                                <div key={m} className={`flex-1 text-center text-[9px] ${i === chartData.length - 1 ? "text-[#FD0001] font-bold" : "text-neutral-400"}`}>{m}</div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Recent messages */}
                <div className="bg-white rounded-2xl p-6 border border-neutral-100">
                    <div className="flex items-center justify-between mb-5">
                        <h2 className="font-extrabold text-neutral-900 text-sm">Recent Messages</h2>
                        <Link href="/cihuy/messages" className="text-[10px] text-[#FD0001] font-bold flex items-center gap-1">
                            View all <ArrowRight className="w-3 h-3" />
                        </Link>
                    </div>
                    <div className="space-y-3">
                        {loading ? (
                            <p className="text-sm text-neutral-400">Loading…</p>
                        ) : recentMsgs.length === 0 ? (
                            <p className="text-sm text-neutral-400">No messages yet.</p>
                        ) : recentMsgs.map((m) => (
                            <div key={m.id} className={`flex items-start gap-3 p-3 rounded-xl ${!m.read ? "bg-red-50 border border-red-100" : "hover:bg-neutral-50"} transition-colors`}>
                                <div className="w-8 h-8 rounded-full bg-[#FD0001]/10 flex items-center justify-center flex-shrink-0">
                                    <span className="text-[10px] font-bold text-[#FD0001]">
                                        {(m.first_name ?? m.email ?? "?")[0].toUpperCase()}
                                    </span>
                                </div>
                                <div className="min-w-0">
                                    <p className="text-xs font-bold text-neutral-800 truncate">
                                        {m.first_name} {m.last_name}
                                    </p>
                                    <p className="text-[10px] text-neutral-400 truncate">{m.service ?? m.email}</p>
                                </div>
                                {!m.read && <span className="flex-shrink-0 w-2 h-2 rounded-full bg-[#FD0001] mt-1.5" />}
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Recent projects + posts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                {/* Projects */}
                <div className="bg-white rounded-2xl p-6 border border-neutral-100">
                    <div className="flex items-center justify-between mb-5">
                        <h2 className="font-extrabold text-neutral-900 text-sm">Recent Projects</h2>
                        <Link href="/cihuy/projects/new" className="flex items-center gap-1.5 text-xs text-[#FD0001] font-bold">
                            <Plus className="w-3 h-3" /> Add
                        </Link>
                    </div>
                    <div className="space-y-2">
                        {loading ? <p className="text-sm text-neutral-400">Loading…</p>
                            : recentProjects.length === 0 ? <p className="text-sm text-neutral-400">No projects yet.</p>
                                : recentProjects.map((p) => (
                                    <Link key={p.id} href={`/cihuy/projects/${p.id}`}
                                        className="flex items-center justify-between p-3 rounded-xl hover:bg-neutral-50 transition-colors group"
                                    >
                                        <div>
                                            <p className="text-sm font-semibold text-neutral-800 group-hover:text-[#FD0001] transition-colors">{p.title}</p>
                                            <p className="text-[10px] text-neutral-400">{p.category ?? "—"}</p>
                                        </div>
                                        <div className="flex items-center gap-1.5 text-[10px] text-neutral-400">
                                            <Clock className="w-3 h-3" />
                                            {formatDate(p.updated_at)}
                                        </div>
                                    </Link>
                                ))}
                    </div>
                </div>

                {/* Blog posts */}
                <div className="bg-white rounded-2xl p-6 border border-neutral-100">
                    <div className="flex items-center justify-between mb-5">
                        <h2 className="font-extrabold text-neutral-900 text-sm">Recent Blog Posts</h2>
                        <Link href="/cihuy/blog/new" className="flex items-center gap-1.5 text-xs text-[#FD0001] font-bold">
                            <Plus className="w-3 h-3" /> Add
                        </Link>
                    </div>
                    <div className="space-y-2">
                        {loading ? <p className="text-sm text-neutral-400">Loading…</p>
                            : recentPosts.length === 0 ? <p className="text-sm text-neutral-400">No posts yet.</p>
                                : recentPosts.map((p) => (
                                    <Link key={p.id} href={`/cihuy/blog/${p.id}`}
                                        className="flex items-center justify-between p-3 rounded-xl hover:bg-neutral-50 transition-colors group"
                                    >
                                        <div className="min-w-0">
                                            <p className="text-sm font-semibold text-neutral-800 group-hover:text-[#FD0001] transition-colors truncate">{p.title}</p>
                                        </div>
                                        <span className={`flex-shrink-0 text-[10px] font-bold px-2 py-1 rounded-full ${p.is_published ? "bg-emerald-50 text-emerald-600" : "bg-neutral-100 text-neutral-500"}`}>
                                            {p.is_published ? "Published" : "Draft"}
                                        </span>
                                    </Link>
                                ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
