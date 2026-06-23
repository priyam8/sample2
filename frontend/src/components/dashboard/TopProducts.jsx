import { TOP_PRODUCTS } from "@/lib/mockData";
import { ArrowRight } from "lucide-react";

export default function TopProducts() {
    return (
        <div
            className="rounded-2xl border border-zinc-900 bg-zinc-950 overflow-hidden"
            data-testid="top-products"
        >
            <div className="px-5 sm:px-6 py-5 flex items-center justify-between border-b border-zinc-900">
                <div>
                    <div className="text-[10px] uppercase tracking-[0.22em] text-zinc-500 font-bold">
                        Best sellers
                    </div>
                    <h3 className="font-display text-lg font-bold tracking-tight text-zinc-50 mt-0.5">
                        Top products
                    </h3>
                </div>
                <button
                    className="text-[11px] font-medium text-zinc-400 hover:text-volt transition-colors inline-flex items-center gap-1"
                    data-testid="top-products-view-all"
                >
                    View all
                    <ArrowRight className="h-3.5 w-3.5" />
                </button>
            </div>
            <ul className="divide-y divide-zinc-900">
                {TOP_PRODUCTS.map((p, i) => (
                    <li
                        key={p.name}
                        className="group flex items-center gap-3 px-5 sm:px-6 py-3.5 hover:bg-zinc-900/40 transition-colors"
                        data-testid={`top-product-${i}`}
                    >
                        <div className="font-mono text-[10px] text-zinc-600 w-5">
                            {String(i + 1).padStart(2, "0")}
                        </div>
                        <div className="h-11 w-11 rounded-lg overflow-hidden border border-zinc-800 bg-zinc-900 shrink-0">
                            <img
                                src={p.image}
                                alt={p.name}
                                loading="lazy"
                                className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                        </div>
                        <div className="min-w-0 flex-1">
                            <div className="text-[13px] font-medium text-zinc-100 truncate">
                                {p.name}
                            </div>
                            <div className="text-[11px] text-zinc-500">
                                {p.category} · {p.sold.toLocaleString()} sold
                            </div>
                        </div>
                        <div className="text-right">
                            <div className="font-display text-sm font-bold text-zinc-50 tabular-nums">
                                {p.revenue}
                            </div>
                            <div className="text-[10px] uppercase tracking-wider text-volt">
                                +{(2 + i * 0.6).toFixed(1)}%
                            </div>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
}
