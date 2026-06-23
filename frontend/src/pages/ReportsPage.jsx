import { Download, FileBarChart2, FileSpreadsheet, FileText } from "lucide-react";
import { toast } from "sonner";

const REPORTS = [
    {
        id: "sales-q1",
        title: "Q1 Sales Performance",
        desc: "Revenue, AOV and cohort retention by region.",
        date: "Generated Feb 8, 2026",
        size: "2.4 MB",
        type: "pdf",
        delta: "+18%",
    },
    {
        id: "inv-jan",
        title: "January Inventory Audit",
        desc: "Stock variance, dead-stock SKUs and reorder forecast.",
        date: "Generated Feb 1, 2026",
        size: "1.1 MB",
        type: "xlsx",
        delta: "-3%",
    },
    {
        id: "ads-roi",
        title: "Paid Ads · ROI Breakdown",
        desc: "Spend, CAC and channel attribution across Meta, Google &amp; TikTok.",
        date: "Generated Jan 27, 2026",
        size: "812 KB",
        type: "pdf",
        delta: "+42%",
    },
    {
        id: "ret-cohort",
        title: "Customer Retention Cohorts",
        desc: "30 / 60 / 90 day repeat purchase analysis.",
        date: "Generated Jan 20, 2026",
        size: "964 KB",
        type: "csv",
        delta: "+6%",
    },
];

const TYPE_ICON = {
    pdf: FileText,
    xlsx: FileSpreadsheet,
    csv: FileBarChart2,
};

const TYPE_COLOR = {
    pdf: "text-rose-400 bg-rose-500/10 border-rose-500/20",
    xlsx: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
    csv: "text-volt bg-volt/10 border-volt/20",
};

export default function ReportsPage() {
    return (
        <div className="space-y-6 animate-fade-up" data-testid="reports-page">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <div>
                    <div className="text-[11px] uppercase tracking-[0.22em] text-zinc-500 font-bold mb-1.5">
                        Reports
                    </div>
                    <h1 className="font-display text-3xl font-bold tracking-tight text-zinc-50">
                        Generated reports
                    </h1>
                    <p className="text-[13px] text-zinc-500 mt-1.5">
                        Auto-generated business reports across sales, inventory
                        and marketing.
                    </p>
                </div>
                <button
                    className="h-9 px-3.5 inline-flex items-center gap-1.5 rounded-lg bg-volt hover:bg-volt-300 text-zinc-950 font-semibold text-[12.5px] transition-all hover:shadow-[0_0_18px_-4px_rgba(204,255,0,0.55)]"
                    onClick={() => toast.success("Report queued for export")}
                    data-testid="reports-generate"
                >
                    <FileBarChart2 className="h-4 w-4" strokeWidth={2.5} />
                    Generate new
                </button>
            </div>

            <div
                className="grid grid-cols-1 md:grid-cols-2 gap-4"
                data-testid="reports-grid"
            >
                {REPORTS.map((r) => {
                    const Icon = TYPE_ICON[r.type];
                    return (
                        <div
                            key={r.id}
                            className="group rounded-2xl border border-zinc-900 bg-zinc-950 p-5 hover:border-zinc-800 hover:-translate-y-0.5 transition-all"
                            data-testid={`report-card-${r.id}`}
                        >
                            <div className="flex items-start justify-between">
                                <div
                                    className={`h-10 w-10 rounded-xl border flex items-center justify-center ${TYPE_COLOR[r.type]}`}
                                >
                                    <Icon className="h-4.5 w-4.5" />
                                </div>
                                <span className="text-[10px] uppercase tracking-wider font-bold text-volt">
                                    {r.delta}
                                </span>
                            </div>
                            <h3 className="font-display text-lg font-bold tracking-tight text-zinc-50 mt-4 leading-snug">
                                {r.title}
                            </h3>
                            <p className="text-[12.5px] text-zinc-400 mt-1.5 leading-relaxed">
                                {r.desc}
                            </p>
                            <div className="mt-5 flex items-center justify-between">
                                <div className="text-[11px] font-mono text-zinc-500">
                                    {r.date} · {r.size}
                                </div>
                                <button
                                    className="inline-flex items-center gap-1.5 text-[12px] font-medium text-zinc-300 hover:text-volt transition-colors"
                                    onClick={() =>
                                        toast.success(
                                            `Downloading ${r.title}.${r.type}`
                                        )
                                    }
                                    data-testid={`report-download-${r.id}`}
                                >
                                    <Download className="h-3.5 w-3.5" />
                                    Download
                                </button>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Scheduled */}
            <div
                className="rounded-2xl border border-zinc-900 bg-zinc-950 p-5 sm:p-6"
                data-testid="scheduled-reports"
            >
                <div className="text-[10px] uppercase tracking-[0.22em] text-zinc-500 font-bold mb-1">
                    Scheduled
                </div>
                <h3 className="font-display text-lg font-bold tracking-tight text-zinc-50 mb-5">
                    Up next
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {[
                        {
                            t: "Weekly KPI digest",
                            d: "Every Monday · 08:00 UTC",
                        },
                        {
                            t: "Monthly P&amp;L breakdown",
                            d: "1st of every month · 06:00 UTC",
                        },
                        {
                            t: "Customer NPS report",
                            d: "Quarterly · Mar 31, 2026",
                        },
                    ].map((s) => (
                        <div
                            key={s.t}
                            className="rounded-xl border border-zinc-900 bg-zinc-950/40 p-4 hover:border-zinc-800 transition-colors"
                        >
                            <div
                                className="text-[13px] font-medium text-zinc-100"
                                dangerouslySetInnerHTML={{ __html: s.t }}
                            />
                            <div className="text-[11px] font-mono text-zinc-500 mt-1">
                                {s.d}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
