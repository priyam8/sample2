import { RECENT_ORDERS } from "@/lib/mockData";
import { ArrowUpRight } from "lucide-react";

const STATUS_STYLES = {
    Fulfilled: "bg-emerald-50 text-emerald-700 border-emerald-200",
    Processing: "bg-lime-50 text-lime-700 border-lime-200",
    Shipped: "bg-sky-50 text-sky-700 border-sky-200",
    Refunded: "bg-rose-50 text-rose-600 border-rose-200",
};

export default function RecentOrders() {
    return (
        <div
            className="rounded-2xl border border-zinc-200 bg-white overflow-hidden"
            data-testid="recent-orders"
        >
            <div className="px-5 sm:px-6 py-5 flex items-center justify-between border-b border-zinc-100">
                <div>
                    <div className="text-[10px] uppercase tracking-[0.22em] text-zinc-500 font-bold">
                        Last 24 hours
                    </div>
                    <h3 className="font-display text-lg font-bold tracking-tight text-zinc-900 mt-0.5">
                        Recent orders
                    </h3>
                </div>
                <button
                    className="text-[11px] font-medium text-zinc-500 hover:text-lime-700 transition-colors inline-flex items-center gap-1"
                    data-testid="recent-orders-view-all"
                >
                    Order log
                    <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-left" data-testid="orders-table">
                    <thead>
                        <tr className="text-[10px] uppercase tracking-[0.18em] text-zinc-500 border-b border-zinc-100 bg-zinc-50/60">
                            <th className="font-medium px-5 sm:px-6 py-3">
                                Order
                            </th>
                            <th className="font-medium px-3 py-3">Customer</th>
                            <th className="font-medium px-3 py-3 hidden md:table-cell">
                                Product
                            </th>
                            <th className="font-medium px-3 py-3">Amount</th>
                            <th className="font-medium px-3 py-3">Status</th>
                            <th className="font-medium px-5 sm:px-6 py-3 hidden sm:table-cell">
                                Time
                            </th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-100">
                        {RECENT_ORDERS.map((o) => (
                            <tr
                                key={o.id}
                                className="group hover:bg-zinc-50 transition-colors"
                                data-testid={`order-row-${o.id}`}
                            >
                                <td className="px-5 sm:px-6 py-3.5 font-mono text-[12px] text-zinc-700">
                                    {o.id}
                                </td>
                                <td className="px-3 py-3.5">
                                    <div className="text-[13px] font-medium text-zinc-900 leading-tight">
                                        {o.customer}
                                    </div>
                                    <div className="text-[11px] text-zinc-500 leading-tight">
                                        {o.email}
                                    </div>
                                </td>
                                <td className="px-3 py-3.5 hidden md:table-cell text-[12.5px] text-zinc-700">
                                    {o.product}
                                </td>
                                <td className="px-3 py-3.5 font-display text-[13px] font-bold text-zinc-900 tabular-nums">
                                    {o.amount}
                                </td>
                                <td className="px-3 py-3.5">
                                    <span
                                        className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10.5px] font-medium ${STATUS_STYLES[o.status] || "bg-zinc-100 text-zinc-700 border-zinc-200"}`}
                                    >
                                        {o.status}
                                    </span>
                                </td>
                                <td className="px-5 sm:px-6 py-3.5 hidden sm:table-cell font-mono text-[11px] text-zinc-500">
                                    {o.date}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
