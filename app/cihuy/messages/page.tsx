"use client";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { formatDate } from "@/lib/admin-utils";
import { Mail, MailOpen, Trash2, Search, RefreshCw, ChevronDown, ChevronUp } from "lucide-react";
import type { ContactMessage } from "@/lib/types/admin";

export default function MessagesPage() {
    const [messages, setMessages] = useState<ContactMessage[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [expanded, setExpanded] = useState<string | null>(null);

    async function load() {
        setLoading(true);
        const { data } = await supabase.from("contact_messages").select("*").order("created_at", { ascending: false });
        setMessages((data ?? []) as ContactMessage[]);
        setLoading(false);
    }

    useEffect(() => { load(); }, []);

    async function markRead(id: string, read: boolean) {
        await supabase.from("contact_messages").update({ read }).eq("id", id);
        setMessages((prev) => prev.map((m) => m.id === id ? { ...m, read } : m));
    }

    async function handleDelete(id: string) {
        if (!confirm("Delete this message?")) return;
        await supabase.from("contact_messages").delete().eq("id", id);
        setMessages((prev) => prev.filter((m) => m.id !== id));
    }

    function toggleExpand(id: string) {
        if (expanded === id) {
            setExpanded(null);
        } else {
            setExpanded(id);
            markRead(id, true);
        }
    }

    const filtered = messages.filter((m) =>
        `${m.first_name} ${m.last_name} ${m.email} ${m.service}`.toLowerCase().includes(search.toLowerCase())
    );
    const unread = messages.filter((m) => !m.read).length;

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-extrabold text-neutral-900">Messages</h1>
                    <p className="text-sm text-neutral-400">
                        Contact form inbox{unread > 0 && <span className="ml-2 px-2 py-0.5 rounded-full bg-[#FD0001] text-white text-xs font-bold">{unread} unread</span>}
                    </p>
                </div>
            </div>

            <div className="bg-white rounded-2xl border border-neutral-100 overflow-hidden">
                <div className="flex items-center gap-3 px-5 py-4 border-b border-neutral-100">
                    <div className="relative flex-1 max-w-xs">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search messages…"
                            className="w-full pl-9 pr-4 py-2 text-sm border border-neutral-200 rounded-xl bg-neutral-50 focus:outline-none focus:ring-2 focus:ring-[#FD0001]/20 focus:border-[#FD0001]/40 transition-all" />
                    </div>
                    <button onClick={load} className="p-2 rounded-xl hover:bg-neutral-100 text-neutral-500 transition-colors"><RefreshCw className="w-4 h-4" /></button>
                </div>

                <div className="divide-y divide-neutral-50">
                    {loading ? (
                        <div className="px-5 py-10 text-center text-neutral-400 text-sm">Loading…</div>
                    ) : filtered.length === 0 ? (
                        <div className="px-5 py-10 text-center text-neutral-400 text-sm">No messages yet.</div>
                    ) : filtered.map((m) => (
                        <div key={m.id} className={`transition-colors ${!m.read ? "bg-red-50/40" : "hover:bg-neutral-50/60"}`}>
                            {/* Row */}
                            <div
                                className="flex items-center gap-4 px-5 py-4 cursor-pointer"
                                onClick={() => toggleExpand(m.id)}
                            >
                                <div className={`flex-shrink-0 ${!m.read ? "text-[#FD0001]" : "text-neutral-300"}`}>
                                    {!m.read ? <Mail className="w-4 h-4" /> : <MailOpen className="w-4 h-4" />}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2 flex-wrap">
                                        <span className={`text-sm font-semibold ${!m.read ? "text-neutral-900" : "text-neutral-600"}`}>
                                            {m.first_name} {m.last_name}
                                        </span>
                                        {!m.read && <span className="w-2 h-2 rounded-full bg-[#FD0001] flex-shrink-0" />}
                                        {m.service && (
                                            <span className="px-2 py-0.5 rounded-full bg-neutral-100 text-neutral-500 text-[10px] font-medium">{m.service}</span>
                                        )}
                                    </div>
                                    <p className="text-xs text-neutral-400 truncate">{m.email} {m.budget ? `· ${m.budget}` : ""}</p>
                                </div>
                                <div className="flex items-center gap-3 flex-shrink-0">
                                    <span className="text-xs text-neutral-400 hidden sm:block">{formatDate(m.created_at)}</span>
                                    {expanded === m.id ? <ChevronUp className="w-4 h-4 text-neutral-400" /> : <ChevronDown className="w-4 h-4 text-neutral-400" />}
                                </div>
                            </div>

                            {/* Expanded content */}
                            {expanded === m.id && (
                                <div className="px-5 pb-5 space-y-4">
                                    <div className="bg-white rounded-2xl p-5 border border-neutral-100 space-y-3">
                                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
                                            <div><p className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-0.5">From</p><p className="text-neutral-800 font-medium">{m.first_name} {m.last_name}</p></div>
                                            <div><p className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-0.5">Email</p><p className="text-neutral-800">{m.email}</p></div>
                                            <div><p className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-0.5">Phone</p><p className="text-neutral-800">{m.phone ?? "—"}</p></div>
                                            <div><p className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-0.5">Budget</p><p className="text-neutral-800">{m.budget ?? "—"}</p></div>
                                        </div>
                                        <div className="pt-3 border-t border-neutral-100">
                                            <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-2">Message</p>
                                            <p className="text-sm text-neutral-700 leading-relaxed whitespace-pre-wrap">{m.message}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <a href={`mailto:${m.email}`}
                                            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#FD0001] text-white text-xs font-semibold hover:bg-[#C01718] transition-colors">
                                            <Mail className="w-3.5 h-3.5" /> Reply via Email
                                        </a>
                                        <button onClick={() => markRead(m.id, !m.read)}
                                            className="px-4 py-2 rounded-xl border border-neutral-200 text-xs font-medium text-neutral-600 hover:bg-neutral-100 transition-colors">
                                            Mark as {m.read ? "Unread" : "Read"}
                                        </button>
                                        <button onClick={() => handleDelete(m.id)}
                                            className="p-2 rounded-xl hover:bg-red-50 text-red-400 transition-colors" title="Delete">
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
