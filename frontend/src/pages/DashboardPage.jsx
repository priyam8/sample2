import StatusBanner from "@/components/dashboard/StatusBanner";
import MetricCard from "@/components/dashboard/MetricCard";
import RevenueChart from "@/components/dashboard/RevenueChart";
import TopProducts from "@/components/dashboard/TopProducts";
import RecentOrders from "@/components/dashboard/RecentOrders";
import TrafficSources from "@/components/dashboard/TrafficSources";
import { KPI_METRICS } from "@/lib/mockData";

function PageHeader() {
    const now = new Date();
    const formatted = now.toLocaleDateString("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
    });
    return (
        <div
            className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7"
            data-testid="page-header"
        >
            <div>
                <div className="text-[11px] uppercase tracking-[0.22em] text-zinc-500 font-bold mb-1.5">
                    {formatted}
                </div>
                <h1 className="font-display text-3xl md:text-[34px] font-bold tracking-tight text-zinc-900">
                    Good morning, Elena.
                </h1>
                <p className="text-[13px] text-zinc-500 mt-1.5">
                    Here&rsquo;s how Hoist &amp; Vine is doing across all stores
                    this week.
                </p>
            </div>
            <div className="flex items-center gap-2 text-[11px] font-mono text-zinc-500">
                <span className="h-1.5 w-1.5 rounded-full bg-lime-500 animate-pulse" />
                Live · synced 4s ago
            </div>
        </div>
    );
}

export default function DashboardPage() {
    return (
        <div className="space-y-6 animate-fade-up" data-testid="dashboard-page">
            <PageHeader />
            <StatusBanner />

            <div
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
                data-testid="kpi-grid"
            >
                {KPI_METRICS.map((m) => (
                    <MetricCard key={m.id} metric={m} />
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                <div className="lg:col-span-2">
                    <RevenueChart />
                </div>
                <div>
                    <TopProducts />
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                <div className="lg:col-span-2">
                    <RecentOrders />
                </div>
                <div>
                    <TrafficSources />
                </div>
            </div>
        </div>
    );
}
