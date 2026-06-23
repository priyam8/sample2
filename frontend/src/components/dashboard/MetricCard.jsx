import { TrendingUp, TrendingDown } from "lucide-react";

function Sparkline({ data, positive = true }) {
    const max = Math.max(...data);
    const min = Math.min(...data);
    const width = 120;
    const height = 36;
    const step = width / (data.length - 1);
    const points = data
        .map((v, i) => {
            const x = i * step;
            const y =
                height - ((v - min) / Math.max(1, max - min)) * (height - 4) - 2;
            return `${x},${y}`;
        })
        .join(" ");

    const stroke = positive ? "#CCFF00" : "#fb7185";
    const fillStart = positive
        ? "rgba(204,255,0,0.32)"
        : "rgba(251,113,133,0.28)";

    return (
        <svg
            viewBox={`0 0 ${width} ${height}`}
            className="w-full h-9 overflow-visible"
            preserveAspectRatio="none"
        >
            <defs>
                <linearGradient
                    id={`spark-${positive ? "up" : "down"}`}
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                >
                    <stop offset="0%" stopColor={fillStart} />
                    <stop offset="100%" stopColor="rgba(0,0,0,0)" />
                </linearGradient>
            </defs>
            <polyline
                fill="none"
                stroke={stroke}
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                points={points}
            />
            <polygon
                points={`0,${height} ${points} ${width},${height}`}
                fill={`url(#spark-${positive ? "up" : "down"})`}
                opacity="0.9"
            />
        </svg>
    );
}

export default function MetricCard({ metric }) {
    const positive = metric.trend === "up";
    return (
        <div
            className="group relative rounded-2xl border border-zinc-900 bg-zinc-950 p-5 transition-all duration-300 hover:border-zinc-800 hover:-translate-y-0.5 hover:shadow-[0_8px_30px_-12px_rgba(0,0,0,0.6)] overflow-hidden"
            data-testid={`metric-card-${metric.id}`}
        >
            {/* Subtle accent on hover */}
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-volt/0 to-transparent group-hover:via-volt/60 transition-colors" />

            <div className="flex items-center justify-between">
                <div className="text-[11px] uppercase tracking-[0.18em] text-zinc-500 font-medium">
                    {metric.title}
                </div>
                <div
                    className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold tabular-nums ${
                        positive
                            ? "bg-volt/10 text-volt"
                            : "bg-rose-500/10 text-rose-400"
                    }`}
                    data-testid={`metric-card-${metric.id}-delta`}
                >
                    {positive ? (
                        <TrendingUp className="h-3 w-3" strokeWidth={2.5} />
                    ) : (
                        <TrendingDown className="h-3 w-3" strokeWidth={2.5} />
                    )}
                    {metric.delta}
                </div>
            </div>

            <div className="mt-3 flex items-baseline gap-2">
                <div
                    className="font-display text-3xl md:text-[34px] font-bold tracking-tight text-zinc-50 tabular-nums leading-none"
                    data-testid={`metric-card-${metric.id}-value`}
                >
                    {metric.value}
                </div>
            </div>
            <div className="mt-1.5 text-[12px] text-zinc-500">{metric.sub}</div>

            <div className="mt-4">
                <Sparkline data={metric.spark} positive={positive} />
            </div>
        </div>
    );
}
