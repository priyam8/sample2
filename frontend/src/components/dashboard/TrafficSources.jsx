import { TRAFFIC_SOURCES } from "@/lib/mockData";

export default function TrafficSources() {
    const total = TRAFFIC_SOURCES.reduce((s, t) => s + t.value, 0);
    return (
        <div
            className="rounded-2xl border border-zinc-900 bg-zinc-950 p-5 sm:p-6"
            data-testid="traffic-sources"
        >
            <div className="flex items-center justify-between mb-5">
                <div>
                    <div className="text-[10px] uppercase tracking-[0.22em] text-zinc-500 font-bold">
                        Acquisition
                    </div>
                    <h3 className="font-display text-lg font-bold tracking-tight text-zinc-50 mt-0.5">
                        Traffic sources
                    </h3>
                </div>
                <span className="text-[10px] uppercase tracking-[0.2em] text-zinc-500 font-mono">
                    7d
                </span>
            </div>

            <div className="space-y-3.5">
                {TRAFFIC_SOURCES.map((src) => {
                    const pct = (src.value / total) * 100;
                    return (
                        <div key={src.name} data-testid={`traffic-${src.name}`}>
                            <div className="flex items-center justify-between mb-1.5">
                                <div className="flex items-center gap-2">
                                    <span
                                        className="h-2 w-2 rounded-full"
                                        style={{ background: src.color }}
                                    />
                                    <span className="text-[12.5px] text-zinc-300">
                                        {src.name}
                                    </span>
                                </div>
                                <div className="text-[12px] font-display font-bold text-zinc-100 tabular-nums">
                                    {pct.toFixed(1)}%
                                </div>
                            </div>
                            <div className="h-1.5 w-full rounded-full bg-zinc-900 overflow-hidden">
                                <div
                                    className="h-full rounded-full transition-all duration-700"
                                    style={{
                                        width: `${pct}%`,
                                        background: src.color,
                                        boxShadow: `0 0 12px ${src.color}40`,
                                    }}
                                />
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
