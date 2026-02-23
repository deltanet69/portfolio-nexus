"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { Eye, EyeOff, LogIn } from "lucide-react";

export default function AdminLoginPage() {
    const router = useRouter();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPw, setShowPw] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    async function handleLogin(e: React.FormEvent) {
        e.preventDefault();
        setLoading(true);
        setError("");
        const { error: err } = await supabase.auth.signInWithPassword({ email, password });
        if (err) {
            setError("Invalid email or password.");
            setLoading(false);
        } else {
            router.replace("/cihuy/dashboard");
        }
    }

    return (
        <div className="min-h-screen bg-[#F0F3F9] flex items-center justify-center px-4">
            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-[#FD0001]/5 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#FD0001]/5 rounded-full blur-3xl pointer-events-none" />

            <div className="relative w-full max-w-md">
                {/* Card */}
                <div className="bg-white rounded-3xl shadow-xl shadow-neutral-200/60 p-10">
                    {/* Logo */}
                    <div className="flex justify-center mb-8">
                        <div className="flex flex-col items-center gap-3">
                            <div className="w-14 h-14 bg-[#FD0001] rounded-2xl flex items-center justify-center shadow-lg shadow-[#FD0001]/30">
                                <span className="text-white font-extrabold text-xl">N</span>
                            </div>
                            <div className="text-center">
                                <p className="font-extrabold text-neutral-900 text-lg leading-none">Nexus Digital</p>
                                <p className="text-xs text-neutral-400 mt-1">Admin Panel</p>
                            </div>
                        </div>
                    </div>

                    <h1 className="text-2xl font-extrabold text-neutral-900 text-center mb-1">Welcome back</h1>
                    <p className="text-sm text-neutral-400 text-center mb-8">Sign in to your admin account</p>

                    <form onSubmit={handleLogin} className="space-y-5">
                        {/* Email */}
                        <div>
                            <label className="block text-sm font-semibold text-neutral-700 mb-1.5">Email Address</label>
                            <input
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="admin@nexusdigital.id"
                                className="w-full px-4 py-3 rounded-xl border border-neutral-200 bg-neutral-50 text-sm text-neutral-800 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#FD0001]/20 focus:border-[#FD0001]/50 transition-all"
                            />
                        </div>

                        {/* Password */}
                        <div>
                            <label className="block text-sm font-semibold text-neutral-700 mb-1.5">Password</label>
                            <div className="relative">
                                <input
                                    type={showPw ? "text" : "password"}
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="••••••••"
                                    className="w-full px-4 py-3 pr-11 rounded-xl border border-neutral-200 bg-neutral-50 text-sm text-neutral-800 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#FD0001]/20 focus:border-[#FD0001]/50 transition-all"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPw(!showPw)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-700"
                                >
                                    {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                </button>
                            </div>
                        </div>

                        {/* Error */}
                        {error && (
                            <div className="px-4 py-3 rounded-xl bg-red-50 border border-red-100 text-sm text-red-600 font-medium">
                                {error}
                            </div>
                        )}

                        {/* Submit */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full flex items-center justify-center gap-3 px-6 py-3.5 rounded-xl bg-[#FD0001] hover:bg-[#C01718] text-white font-semibold text-sm transition-all duration-300 shadow-md shadow-[#FD0001]/25 disabled:opacity-60 disabled:cursor-not-allowed"
                        >
                            {loading ? (
                                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            ) : (
                                <>
                                    <LogIn className="w-4 h-4" />
                                    Sign In
                                </>
                            )}
                        </button>
                    </form>
                </div>

                <p className="text-center text-xs text-neutral-400 mt-6">
                    © {new Date().getFullYear()} Nexus Digital. All rights reserved.
                </p>
            </div>
        </div>
    );
}
