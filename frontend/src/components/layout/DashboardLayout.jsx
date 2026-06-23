import { Outlet } from "react-router-dom";
import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";

export default function DashboardLayout() {
    return (
        <div
            className="min-h-screen w-full bg-background text-foreground"
            data-testid="dashboard-layout"
        >
            <Sidebar />
            <div className="lg:pl-64">
                <Header />
                <main
                    className="px-4 sm:px-6 lg:px-10 py-6 lg:py-8 max-w-[1600px] mx-auto"
                    data-testid="main-content"
                >
                    <Outlet />
                </main>
                <footer className="px-4 sm:px-6 lg:px-10 pb-8 pt-4 text-[11px] uppercase tracking-[0.2em] text-zinc-600 max-w-[1600px] mx-auto">
                    <div className="border-t border-zinc-900 pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                        <span>VOLT/COMMERCE — Operator Console v2.4</span>
                        <span className="font-mono text-zinc-700">
                            uptime · 312d 04h 21m · region us-east-1
                        </span>
                    </div>
                </footer>
            </div>
        </div>
    );
}
