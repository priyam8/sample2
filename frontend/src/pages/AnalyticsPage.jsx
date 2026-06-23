import { useState } from "react";
import {
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    CartesianGrid,
    Cell,
    LineChart,
    Line,
    Legend,
} from "recharts";
import { REVENUE_MONTHLY, REVENUE_WEEKLY, KPI_METRICS } from "@/lib/mockData";
import MetricCard from "@/components/dashboard/MetricCard";
import { Sparkles, Filter, Download } from "lucide-react";

function CustomTooltip({ active, payload, label }) {
    if (!active || !payload || !payload.length) return null;
    return (
        <div className="rounded-lg border border-zinc-800 bg-zinc-950/95 backdrop-blur px-3.5 py-2.5 shadow-xl">
            <div className="text-[10px] uppercase tracking-[0.18em] text-zinc-500 mb-1">
                {label}
            </div>
            {payload.map((p) => (
                <div key={p.dataKey} className="flex items-center gap-2 text-[12px]">
                    <span
                        className="h-2 w-2 rounded-full"
                        style={{ background: p.color }}
                    />
                    <span className="text-zinc-400 capitalize">
                        {p.dataKey}
                    </span>
                    <span className="ml-auto font-display font-bold text-zinc-50 tabular-nums">
                        {p.value.toLocaleString()}
                    </span>
                </div>
            ))}
        </div>
    );
}

const COHORTS = [
    { week: "W1", new: 1240, returning: 820, churn: 92 },
    { week: "W2", new: 1380, returning: 940, churn: 110 },
    { week: "W3", new: 1620, returning: 1050, churn: 84 },
    { week: "W4", new: 1480, returning: 1180, churn: 132 },
    { week: "W5", new: 1750, returning: 1320, churn: 96 },
    { week: "W6", new: 1920, returning: 1490, churn: 88 },
];

export default function AnalyticsPage() {
    const [range, setRange] = useState("monthly");
    const data = range === "weekly" ? REVENUE_WEEKLY : REVENUE_MONTHLY;

    return (
        <div
            className="space-y-6 animate-fade-up"
            data-testid="analytics-page"
        >
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <div>
                    <div className="text-[11px] uppercase tracking-[0.22em] text-zinc-500 font-bold mb-1.5">
                        Analytics
                    </div>
                    <h1 className="font-display text-3xl font-bold tracking-tight text-zinc-50">
                        Performance &amp; cohorts
                    </h1>
                    <p className="text-[13px] text-zinc-500 mt-1.5">
                        Deep-dive into revenue drivers, retention and channel
                        efficiency.
                    </p>
                </div>
                <div className="flex items-center gap-2">
                    <button
                        className="h-9 px-3 inline-flex items-center gap-1.5 rounded-lg border border-zinc-900 bg-zinc-950 text-[12.5px] text-zinc-300 hover:border-zinc-800 hover:text-zinc-100 transition-colors"
                        data-testid="analytics-filter"
                    >
                        <Filter className="h-3.5 w-3.5" />
                        Filters
                    </button>
                    <button
                        className="h-9 px-3 inline-flex items-center gap-1.5 rounded-lg bg-volt hover:bg-volt-300 text-zinc-950 font-semibold text-[12.5px] transition-all hover:shadow-[0_0_18px_-4px_rgba(204,255,0,0.55)]"
                        data-testid="analytics-export"
                    >
                        <Download className="h-3.5 w-3.5" strokeWidth={2.5} />
                        Export CSV
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {KPI_METRICS.map((m) => (
                    <MetricCard key={m.id} metric={m} />
                ))}
            </div>

            {/* Revenue + Orders bar chart */}
            <div
                className="rounded-2xl border border-zinc-900 bg-zinc-950 p-5 sm:p-6"
                data-testid="orders-bar-chart"
            >
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-5">
                    <div>
                        <div className="flex items-center gap-2">
                            <span className="text-[10px] uppercase tracking-[0.22em] text-zinc-500 font-bold">
                                Orders volume
                            </span>
                            <Sparkles className="h-3 w-3 text-volt" />
                        </div>
                        <h3 className="font-display text-xl font-bold tracking-tight text-zinc-50 mt-1">
                            {range === "weekly"
                                ? "Last 7 days"
                                : "Last 12 months"}
                        </h3>
                    </div>
                    <div className="inline-flex items-center gap-1 rounded-lg border border-zinc-900 bg-zinc-950 p-1">
                        {[
                            { key: "weekly", label: "Weekly" },
                            { key: "monthly", label: "Monthly" },
                        ].map((r) => (
                            <button
                                key={r.key}
                                data-testid={`bar-range-${r.key}`}
                                onClick={() => setRange(r.key)}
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
                <div className="h-[320px] -ml-2">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart
                            data={data}
                            margin={{ top: 10, right: 12, left: 0, bottom: 0 }}
                        >
                            <CartesianGrid
                                stroke="#18181b"
                                strokeDasharray="3 6"
                                vertical={false}
                            />
                            <XAxis
                                dataKey="label"
                                axisLine={false}
                                tickLine={false}
                                tick={{ fill: "#71717a", fontSize: 11 }}
                                dy={8}
                            />
                            <YAxis
                                axisLine={false}
                                tickLine={false}
                                tick={{ fill: "#52525b", fontSize: 11 }}
                                width={48}
                            />
                            <Tooltip
                                content={<CustomTooltip />}
                                cursor={{ fill: "rgba(204,255,0,0.05)" }}
                            />
                            <Bar
                                dataKey="orders"
                                radius={[6, 6, 0, 0]}
                                maxBarSize={40}
                            >
                                {data.map((_, i) => (
                                    <Cell
                                        key={i}
                                        fill={
                                            i === data.length - 1
                                                ? "#CCFF00"
                                                : "#3f3f46"
                                        }
                                    />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Cohorts */}
            <div
                className="rounded-2xl border border-zinc-900 bg-zinc-950 p-5 sm:p-6"
                data-testid="cohort-chart"
            >
                <div className="flex items-center justify-between mb-5">
                    <div>
                        <div className="text-[10px] uppercase tracking-[0.22em] text-zinc-500 font-bold">
                            Retention
                        </div>
                        <h3 className="font-display text-xl font-bold tracking-tight text-zinc-50 mt-1">
                            Cohort movement · last 6 weeks
                        </h3>
                    </div>
                </div>
                <div className="h-[300px] -ml-2">
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart
                            data={COHORTS}
                            margin={{ top: 10, right: 12, left: 0, bottom: 0 }}
                        >
                            <CartesianGrid
                                stroke="#18181b"
                                strokeDasharray="3 6"
                                vertical={false}
                            />
                            <XAxis
                                dataKey="week"
                                axisLine={false}
                                tickLine={false}
                                tick={{ fill: "#71717a", fontSize: 11 }}
                                dy={8}
                            />
                            <YAxis
                                axisLine={false}
                                tickLine={false}
                                tick={{ fill: "#52525b", fontSize: 11 }}
                                width={48}
                            />
                            <Tooltip
                                content={<CustomTooltip />}
                                cursor={{
                                    stroke: "#CCFF00",
                                    strokeOpacity: 0.25,
                                    strokeDasharray: "3 4",
                                }}
                            />
                            <Legend
                                wrapperStyle={{
                                    fontSize: 11,
                                    color: "#a1a1aa",
                                    paddingTop: 8,
                                }}
                                iconType="circle"
                            />
                            <Line
                                type="monotone"
                                dataKey="new"
                                stroke="#CCFF00"
                                strokeWidth={2.25}
                                dot={false}
                                activeDot={{ r: 5 }}
                            />
                            <Line
                                type="monotone"
                                dataKey="returning"
                                stroke="#34d399"
                                strokeWidth={2}
                                dot={false}
                                activeDot={{ r: 5 }}
                            />
                            <Line
                                type="monotone"
                                dataKey="churn"
                                stroke="#fb7185"
                                strokeWidth={2}
                                strokeDasharray="4 4"
                                dot={false}
                                activeDot={{ r: 5 }}
                            />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
}
