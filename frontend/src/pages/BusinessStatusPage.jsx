import { SYSTEM_SERVICES } from "@/lib/mockData";
import StatusBanner from "@/components/dashboard/StatusBanner";
import {
    CheckCircle2,
    AlertTriangle,
    Activity,
    Server,
    Globe,
    Shield,
} from "lucide-react";

const STATUS_META = {
    operational: {
        label: "Operational",
        dot: "bg-emerald-400",
        text: "text-emerald-400",
        ring: "ring-emerald-400/15",
    },
    degraded: {
        label: "Degraded",
        dot: "bg-amber-400",
        text: "text-amber-400",
        ring: "ring-amber-400/15",
    },
    down: {
        label: "Outage",
        dot: "bg-rose-500",
        text: "text-rose-500",
        ring: "ring-rose-500/15",
    },
};

// Mock 90-day uptime bars per service
function UptimeBars({ degraded }) {
    const days = Array.from({ length: 60 }).map((_, i) => {
        if (degraded && (i === 12 || i === 27 || i === 41)) return "degraded";
        if (!degraded && i === 38) return "degraded";
        return "ok";
    });
    return (
        <div className="flex items-end gap-[2px]">
            {days.map((d, i) => (
                <div
                    key={i}
                    className={`h-7 w-1 rounded-sm transition-all duration-200 hover:scale-y-110 ${
                        d === "ok"
                            ? "bg-emerald-500/70 hover:bg-emerald-400"
                            : "bg-amber-400/80 hover:bg-amber-300"
                    }`}
                    title={`Day -${60 - i}`}
                />
            ))}
        </div>
    );
}

const INCIDENTS = [
    {
        time: "Today · 09:42",
        title: "Shipping API elevated latency",
        body: "FedEx & UPS adapters reporting p95 above 400ms. Mitigation in progress.",
        severity: "monitoring",
    },
    {
        time: "Yesterday · 16:18",
        title: "Checkout deploy v4.18",
        body: "Released address autocomplete v2. No customer-facing impact.",
        severity: "resolved",
    },
    {
        time: "Feb 04 · 03:12",
        title: "Inventory sync delay",
        body: "Backfill completed in 14 minutes. Root cause: warehouse webhook backlog.",
        severity: "resolved",
    },
];

export default function BusinessStatusPage() {
    return (
        <div
            className="space-y-6 animate-fade-up"
            data-testid="business-status-page"
        >
            <div>
                <div className="text-[11px] uppercase tracking-[0.22em] text-zinc-500 font-bold mb-1.5">
                    Business status
                </div>
                <h1 className="font-display text-3xl font-bold tracking-tight text-zinc-50">
                    System health
                </h1>
                <p className="text-[13px] text-zinc-500 mt-1.5">
                    Live operational status of every customer-facing service.
                </p>
            </div>

            <StatusBanner />

            {/* Top metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                    {
                        icon: Globe,
                        label: "Global availability",
                        value: "99.992%",
                        sub: "Last 30 days",
                    },
                    {
                        icon: Activity,
                        label: "Median response",
                        value: "142ms",
                        sub: "p50 across services",
                    },
                    {
                        icon: Shield,
                        label: "Security posture",
                        value: "A+",
                        sub: "0 active threats",
                    },
                ].map(({ icon: Icon, label, value, sub }) => (
                    <div
                        key={label}
                        className="rounded-2xl border border-zinc-900 bg-zinc-950 p-5 flex items-center gap-4"
                        data-testid={`status-stat-${label}`}
                    >
                        <div className="h-11 w-11 rounded-xl bg-volt/10 ring-1 ring-volt/20 flex items-center justify-center">
                            <Icon
                                className="h-5 w-5 text-volt"
                                strokeWidth={2}
                            />
                        </div>
                        <div>
                            <div className="text-[10px] uppercase tracking-[0.2em] text-zinc-500 font-bold">
                                {label}
                            </div>
                            <div className="font-display text-2xl font-bold text-zinc-50 tabular-nums mt-0.5">
                                {value}
                            </div>
                            <div className="text-[11px] text-zinc-500">
                                {sub}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Services */}
            <div
                className="rounded-2xl border border-zinc-900 bg-zinc-950 overflow-hidden"
                data-testid="services-list"
            >
                <div className="px-5 sm:px-6 py-5 border-b border-zinc-900 flex items-center justify-between">
                    <div>
                        <div className="text-[10px] uppercase tracking-[0.22em] text-zinc-500 font-bold">
                            Services
                        </div>
                        <h3 className="font-display text-lg font-bold tracking-tight text-zinc-50 mt-0.5">
                            All systems · 60-day history
                        </h3>
                    </div>
                    <Server className="h-4 w-4 text-zinc-600" />
                </div>
                <ul className="divide-y divide-zinc-900">
                    {SYSTEM_SERVICES.map((s) => {
                        const meta = STATUS_META[s.status];
                        return (
                            <li
                                key={s.name}
                                className="px-5 sm:px-6 py-4 hover:bg-zinc-900/30 transition-colors"
                                data-testid={`service-${s.name}`}
                            >
                                <div className="flex items-center justify-between gap-4">
                                    <div className="flex items-center gap-3 min-w-0">
                                        <span
                                            className={`h-2.5 w-2.5 rounded-full ring-4 ${meta.dot} ${meta.ring}`}
                                        />
                                        <div className="min-w-0">
                                            <div className="text-[13.5px] font-medium text-zinc-100 truncate">
                                                {s.name}
                                            </div>
                                            <div className="flex items-center gap-3 text-[11px] text-zinc-500 font-mono mt-0.5">
                                                <span>
                                                    {s.latency} · {s.uptime}{" "}
                                                    uptime
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="hidden md:block">
                                        <UptimeBars
                                            degraded={s.status === "degraded"}
                                        />
                                    </div>
                                    <div
                                        className={`inline-flex items-center gap-1.5 ${meta.text} text-[11px] font-semibold uppercase tracking-wider`}
                                    >
                                        {s.status === "operational" ? (
                                            <CheckCircle2 className="h-3.5 w-3.5" />
                                        ) : (
                                            <AlertTriangle className="h-3.5 w-3.5" />
                                        )}
                                        {meta.label}
                                    </div>
                                </div>
                            </li>
                        );
                    })}
                </ul>
            </div>

            {/* Incident history */}
            <div
                className="rounded-2xl border border-zinc-900 bg-zinc-950 p-5 sm:p-6"
                data-testid="incident-history"
            >
                <div className="flex items-center justify-between mb-5">
                    <div>
                        <div className="text-[10px] uppercase tracking-[0.22em] text-zinc-500 font-bold">
                            Incident log
                        </div>
                        <h3 className="font-display text-lg font-bold tracking-tight text-zinc-50 mt-0.5">
                            Recent events
                        </h3>
                    </div>
                </div>
                <ol className="relative border-l border-zinc-800 ml-1.5 space-y-6">
                    {INCIDENTS.map((inc, i) => (
                        <li key={i} className="pl-6">
                            <span
                                className={`absolute -left-[7px] mt-1.5 h-3 w-3 rounded-full ring-4 ${
                                    inc.severity === "monitoring"
                                        ? "bg-amber-400 ring-amber-400/15"
                                        : "bg-emerald-400 ring-emerald-400/15"
                                }`}
                            />
                            <div className="text-[11px] font-mono text-zinc-500">
                                {inc.time}
                            </div>
                            <div className="text-[14px] font-medium text-zinc-100 mt-0.5">
                                {inc.title}
                            </div>
                            <div className="text-[12.5px] text-zinc-400 mt-0.5">
                                {inc.body}
                            </div>
                        </li>
                    ))}
                </ol>
            </div>
        </div>
    );
}
