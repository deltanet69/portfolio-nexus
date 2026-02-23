"use client";
import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { supabase } from "@/lib/supabase";
import AdminSidebar from "@/components/admin/AdminSidebar";
import AdminTopbar from "@/components/admin/AdminTopbar";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    const router = useRouter();
    const pathname = usePathname();
    const [checking, setChecking] = useState(true);
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [collapsed, setCollapsed] = useState(false);

    const isLoginPage = pathname === "/cihuy/login";

    useEffect(() => {
        async function checkAuth() {
            const { data: { session } } = await supabase.auth.getSession();

            if (!session && !isLoginPage) {
                router.replace("/cihuy/login");
                setChecking(false);
                return;
            }

            if (session && isLoginPage) {
                router.replace("/cihuy/dashboard");
                setChecking(false);
                return;
            }

            // Sync profile if logged in
            if (session?.user) {
                const { data: profile } = await supabase
                    .from("admin_users")
                    .select("id")
                    .eq("id", session.user.id)
                    .single();

                if (!profile) {
                    console.log("No profile found for current user, creating one...");
                    const { error: insertErr } = await supabase.from("admin_users").insert([{
                        id: session.user.id,
                        email: session.user.email,
                        full_name: session.user.user_metadata?.full_name || session.user.email?.split("@")[0],
                        role: "superadmin" // Default as superadmin
                    }]);

                    if (insertErr) {
                        console.error("Failed to sync profile. Check RLS policies:", insertErr.message);
                    } else {
                        console.log("Profile synced successfully! Refreshing data...");
                        router.refresh();
                    }
                }
            }

            setChecking(false);
        }

        checkAuth();
    }, [isLoginPage, router]);

    if (checking) {
        return (
            <div className="min-h-screen bg-[#F0F3F9] flex items-center justify-center">
                <div className="flex flex-col items-center gap-4">
                    <div className="w-10 h-10 border-4 border-[#FD0001]/20 border-t-[#FD0001] rounded-full animate-spin" />
                    <p className="text-sm text-neutral-500">Loading…</p>
                </div>
            </div>
        );
    }

    if (isLoginPage) {
        return <>{children}</>;
    }

    return (
        <div className="min-h-screen bg-[#F0F3F9] flex overflow-hidden">
            {/* Sidebar */}
            <AdminSidebar
                open={sidebarOpen}
                onClose={() => setSidebarOpen(false)}
                collapsed={collapsed}
                onToggleCollapse={() => setCollapsed(!collapsed)}
            />

            {/* Mobile overlay */}
            {sidebarOpen && (
                <div
                    className="fixed inset-0 bg-black/40 z-20 lg:hidden"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            {/* Main content */}
            <div className="flex-1 min-w-0 flex flex-col h-screen overflow-hidden">
                <AdminTopbar onMenuClick={() => setSidebarOpen(true)} />
                <main className="flex-1 p-4 lg:p-7 overflow-y-auto" data-lenis-prevent>
                    {children}
                </main>
            </div>
        </div>
    );
}
