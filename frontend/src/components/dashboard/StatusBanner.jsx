import { CheckCircle2, ArrowUpRight, Activity } from "lucide-react";

export default function StatusBanner() {
    return (
        <div
            className="relative overflow-hidden rounded-2xl border border-emerald-500/15 bg-gradient-to-br from-emerald-500/[0.06] via-zinc-950 to-zinc-950 px-5 sm:px-7 py-5"
            data-testid="status-banner"
        >
            {/* glow */}
            <div className="absolute -top-24 -left-24 h-64 w-64 rounded-full bg-emerald-500/10 blur-3xl pointer-events-none" />
            <div className="absolute -bottom-32 right-10 h-72 w-72 rounded-full bg-volt/[0.06] blur-3xl pointer-events-none" />

            <div className="relative flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5">
                <div className="flex items-center gap-4">
                    {/* Pulse */}
                    <div className="relative flex h-3 w-3" data-testid="status-pulse">
                        <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 animate-ping-soft" />
                        <span className="relative inline-flex h-3 w-3 rounded-full bg-emerald-400 ring-4 ring-emerald-400/15" />
                    </div>
                    <div>
                        <div className="flex items-center gap-2.5">
                            <span className="text-[10px] uppercase tracking-[0.24em] font-bold text-emerald-400">
                                Live status
                            </span>
                            <span className="h-1 w-1 rounded-full bg-zinc-700" />
                            <span className="text-[10px] uppercase tracking-[0.22em] text-zinc-500 font-mono">
                                checked 18s ago
                            </span>
                        </div>
                        <h2
                            className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-50 mt-1"
                            data-testid="status-banner-title"
                        >
                            All systems operational
                        </h2>
                        <p className="text-sm text-zinc-400 mt-1 max-w-xl">
                            Storefront, payments and inventory are nominal.
                            Shipping carriers report mild latency.
                        </p>
                    </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 sm:gap-5 w-full lg:w-auto">
                    <div className="rounded-xl border border-zinc-900 bg-zinc-950/60 px-4 py-2.5">
                        <div className="text-[10px] uppercase tracking-[0.18em] text-zinc-500">
                            Uptime · 30d
                        </div>
                        <div className="font-display text-lg font-bold text-zinc-50 tabular-nums">
                            99.992%
                        </div>
                    </div>
                    <div className="rounded-xl border border-zinc-900 bg-zinc-950/60 px-4 py-2.5">
                        <div className="text-[10px] uppercase tracking-[0.18em] text-zinc-500">
                            Avg. latency
                        </div>
                        <div className="font-display text-lg font-bold text-zinc-50 tabular-nums flex items-center gap-1.5">
                            <Activity className="h-4 w-4 text-volt" />
                            142ms
                        </div>
                    </div>
                    <button
                        className="ml-auto lg:ml-0 inline-flex items-center gap-1.5 text-[12px] font-medium text-emerald-400 hover:text-emerald-300 transition-colors"
                        data-testid="status-banner-cta"
                    >
                        <CheckCircle2 className="h-4 w-4" />
                        Status page
                        <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                </div>
            </div>
        </div>
    );
}
