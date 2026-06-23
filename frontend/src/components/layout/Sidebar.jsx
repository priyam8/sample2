import { NavLink } from "react-router-dom";
import {
    LayoutDashboard,
    LineChart,
    ShieldCheck,
    FileBarChart2,
    Settings,
    Zap,
    ArrowUpRight,
} from "lucide-react";

const NAV = [
    {
        to: "/dashboard",
        label: "Dashboard",
        icon: LayoutDashboard,
        testId: "sidebar-dashboard",
    },
    {
        to: "/analytics",
        label: "Analytics",
        icon: LineChart,
        testId: "sidebar-analytics",
    },
    {
        to: "/business-status",
        label: "Business Status",
        icon: ShieldCheck,
        testId: "sidebar-business-status",
    },
    {
        to: "/reports",
        label: "Reports",
        icon: FileBarChart2,
        testId: "sidebar-reports",
    },
    {
        to: "/settings",
        label: "Settings",
        icon: Settings,
        testId: "sidebar-settings",
    },
];

export default function Sidebar() {
    return (
        <aside
            className="hidden lg:flex fixed inset-y-0 left-0 z-40 w-64 flex-col border-r border-zinc-200 bg-white"
            data-testid="sidebar"
        >
            {/* Brand */}
            <div className="px-6 pt-7 pb-9">
                <div
                    className="flex items-center gap-2.5"
                    data-testid="sidebar-brand"
                >
                    <div className="relative h-9 w-9 rounded-lg bg-volt flex items-center justify-center shadow-[0_4px_18px_-4px_rgba(132,204,22,0.55)] ring-1 ring-lime-300">
                        <Zap
                            className="h-5 w-5 text-zinc-950"
                            strokeWidth={2.5}
                        />
                    </div>
                    <div className="leading-tight">
                        <div className="font-display text-[17px] font-extrabold text-zinc-900 tracking-tight">
                            VOLT/COMMERCE
                        </div>
                        <div className="text-[10px] uppercase tracking-[0.22em] text-zinc-500">
                            Operator Console
                        </div>
                    </div>
                </div>
            </div>

            {/* Workspace switcher */}
            <div className="px-4 pb-6">
                <button
                    className="group w-full flex items-center justify-between gap-3 rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2.5 hover:border-zinc-300 hover:bg-white transition-colors"
                    data-testid="workspace-switcher"
                >
                    <div className="flex items-center gap-2.5">
                        <div className="h-7 w-7 rounded-md bg-gradient-to-br from-volt to-emerald-400 flex items-center justify-center text-[11px] font-bold text-zinc-950 shadow-sm">
                            HV
                        </div>
                        <div className="text-left">
                            <div className="text-[13px] font-medium text-zinc-900 leading-tight">
                                Hoist & Vine
                            </div>
                            <div className="text-[10px] text-zinc-500 leading-tight">
                                Pro plan · 4 stores
                            </div>
                        </div>
                    </div>
                    <ArrowUpRight className="h-3.5 w-3.5 text-zinc-400 group-hover:text-lime-600 transition-colors" />
                </button>
            </div>

            {/* Nav */}
            <nav
                className="flex-1 px-3 space-y-0.5"
                data-testid="sidebar-nav"
            >
                <div className="px-3 pb-2 text-[10px] uppercase tracking-[0.22em] text-zinc-400">
                    Workspace
                </div>
                {NAV.map(({ to, label, icon: Icon, testId }) => (
                    <NavLink
                        key={to}
                        to={to}
                        data-testid={testId}
                        className={({ isActive }) =>
                            `group relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-all duration-200 ${
                                isActive
                                    ? "bg-zinc-100 text-zinc-900"
                                    : "text-zinc-600 hover:text-zinc-900 hover:bg-zinc-50"
                            }`
                        }
                    >
                        {({ isActive }) => (
                            <>
                                <span
                                    className={`absolute left-0 top-1/2 -translate-y-1/2 h-5 w-[3px] rounded-r-full transition-all ${
                                        isActive
                                            ? "bg-volt shadow-[0_0_12px_rgba(132,204,22,0.6)]"
                                            : "bg-transparent"
                                    }`}
                                />
                                <Icon
                                    className={`h-[18px] w-[18px] transition-colors ${
                                        isActive
                                            ? "text-lime-600"
                                            : "text-zinc-400 group-hover:text-zinc-700"
                                    }`}
                                    strokeWidth={2}
                                />
                                <span
                                    className={`font-medium ${isActive ? "text-zinc-900" : ""}`}
                                >
                                    {label}
                                </span>
                                {label === "Analytics" && (
                                    <span className="ml-auto text-[10px] font-mono text-zinc-400 group-hover:text-zinc-600">
                                        live
                                    </span>
                                )}
                                {label === "Reports" && (
                                    <span className="ml-auto rounded-full bg-lime-100 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-lime-700">
                                        New
                                    </span>
                                )}
                            </>
                        )}
                    </NavLink>
                ))}
            </nav>

            {/* Footer card */}
            <div className="p-4 mt-4">
                <div className="rounded-xl border border-zinc-200 bg-gradient-to-br from-lime-50 via-white to-white p-4 relative overflow-hidden">
                    <div className="absolute -top-10 -right-10 h-28 w-28 rounded-full bg-volt/30 blur-2xl" />
                    <div className="relative">
                        <div className="text-[10px] uppercase tracking-[0.22em] text-lime-700 mb-2 font-bold">
                            Volt Insight
                        </div>
                        <div className="text-[13px] text-zinc-700 leading-snug mb-3">
                            Weekend traffic up{" "}
                            <span className="font-display font-bold text-zinc-900">
                                +24%
                            </span>
                            . Consider boosting ad spend on top SKUs.
                        </div>
                        <button
                            className="text-[11px] font-medium text-lime-700 hover:text-lime-800 hover:underline underline-offset-4"
                            data-testid="sidebar-insight-cta"
                        >
                            Review opportunities →
                        </button>
                    </div>
                </div>
            </div>
        </aside>
    );
}
