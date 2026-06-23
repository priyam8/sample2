import { useState } from "react";
import {
    ResponsiveContainer,
    AreaChart,
    Area,
    XAxis,
    YAxis,
    Tooltip,
    CartesianGrid,
} from "recharts";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { REVENUE_WEEKLY, REVENUE_MONTHLY } from "@/lib/mockData";

const RANGES = [
    { key: "weekly", label: "Weekly" },
    { key: "monthly", label: "Monthly" },
];

function CustomTooltip({ active, payload, label }) {
    if (!active || !payload || !payload.length) return null;
    const revenue = payload[0]?.value ?? 0;
    const orders = payload[0]?.payload?.orders ?? 0;
    return (
        <div className="rounded-lg border border-zinc-800 bg-zinc-950/95 backdrop-blur px-3.5 py-2.5 shadow-xl">
            <div className="text-[10px] uppercase tracking-[0.18em] text-zinc-500 mb-1">
                {label}
            </div>
            <div className="font-display text-lg font-bold text-zinc-50 tabular-nums">
                ${revenue.toLocaleString()}
            </div>
            <div className="mt-1 flex items-center gap-2 text-[11px] text-zinc-400">
                <span className="h-1.5 w-1.5 rounded-full bg-volt" />
                {orders.toLocaleString()} orders
            </div>
        </div>
    );
}

export default function RevenueChart() {
    const [range, setRange] = useState("weekly");
    const data = range === "weekly" ? REVENUE_WEEKLY : REVENUE_MONTHLY;
    const total = data.reduce((s, d) => s + d.revenue, 0);
    const delta = range === "weekly" ? "+18.2%" : "+24.6%";

    return (
        <div
            className="rounded-2xl border border-zinc-900 bg-zinc-950 p-5 sm:p-6"
            data-testid="revenue-chart"
        >
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
                <div>
                    <div className="flex items-center gap-2">
                        <span className="text-[10px] uppercase tracking-[0.22em] text-zinc-500 font-bold">
                            Performance
                        </span>
                        <span className="h-1 w-1 rounded-full bg-zinc-700" />
                        <span className="inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.18em] text-volt font-bold">
                            <Sparkles className="h-3 w-3" />
                            Forecast on
                        </span>
                    </div>
                    <h3 className="font-display text-xl font-bold tracking-tight text-zinc-50 mt-1">
                        Revenue overview
                    </h3>
                    <div className="mt-3 flex items-baseline gap-3">
                        <div
                            className="font-display text-3xl font-bold text-zinc-50 tabular-nums tracking-tight"
                            data-testid="revenue-chart-total"
                        >
                            ${total.toLocaleString()}
                        </div>
                        <div className="inline-flex items-center gap-1 rounded-full bg-volt/10 px-2 py-0.5 text-[11px] font-semibold text-volt">
                            <ArrowUpRight className="h-3 w-3" />
                            {delta}
                        </div>
                    </div>
                </div>

                <div
                    className="inline-flex items-center gap-1 rounded-lg border border-zinc-900 bg-zinc-950 p-1 self-start"
                    data-testid="revenue-chart-range-toggle"
                >
                    {RANGES.map((r) => (
                        <button
                            key={r.key}
                            onClick={() => setRange(r.key)}
                            data-testid={`range-${r.key}`}
                            className={`px-3.5 py-1.5 text-[12px] font-medium rounded-md transition-all ${
                                range === r.key
                                    ? "bg-zinc-900 text-zinc-50 shadow-[inset_0_0_0_1px_rgba(204,255,0,0.25)]"
                                    : "text-zinc-500 hover:text-zinc-200"
                            }`}
                        >
                            {r.label}
                        </button>
                    ))}
                </div>
            </div>

            <div className="h-[280px] sm:h-[320px] -ml-2" data-testid="revenue-chart-canvas">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart
                        data={data}
                        margin={{ top: 10, right: 12, left: 0, bottom: 0 }}
                    >
                        <defs>
                            <linearGradient
                                id="colorRevenue"
                                x1="0"
                                y1="0"
                                x2="0"
                                y2="1"
                            >
                                <stop
                                    offset="0%"
                                    stopColor="#CCFF00"
                                    stopOpacity={0.35}
                                />
                                <stop
                                    offset="100%"
                                    stopColor="#CCFF00"
                                    stopOpacity={0}
                                />
                            </linearGradient>
                        </defs>
                        <CartesianGrid
                            stroke="#18181b"
                            strokeDasharray="3 6"
                            vertical={false}
                        />
                        <XAxis
                            dataKey="label"
                            axisLine={false}
                            tickLine={false}
                            tick={{
                                fill: "#71717a",
                                fontSize: 11,
                                fontFamily: "IBM Plex Sans",
                            }}
                            dy={8}
                        />
                        <YAxis
                            axisLine={false}
                            tickLine={false}
                            tick={{
                                fill: "#52525b",
                                fontSize: 11,
                                fontFamily: "IBM Plex Sans",
                            }}
                            tickFormatter={(v) =>
                                v >= 1000 ? `${(v / 1000).toFixed(0)}k` : v
                            }
                            width={48}
                        />
                        <Tooltip
                            content={<CustomTooltip />}
                            cursor={{
                                stroke: "#CCFF00",
                                strokeOpacity: 0.35,
                                strokeWidth: 1,
                                strokeDasharray: "3 4",
                            }}
                        />
                        <Area
                            type="monotone"
                            dataKey="revenue"
                            stroke="#CCFF00"
                            strokeWidth={2.25}
                            fill="url(#colorRevenue)"
                            activeDot={{
                                r: 5,
                                fill: "#CCFF00",
                                stroke: "#0a0a0a",
                                strokeWidth: 3,
                            }}
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}
