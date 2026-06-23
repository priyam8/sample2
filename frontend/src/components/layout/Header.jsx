import { useState } from "react";
import { Search, Bell, Command, ChevronDown, Plus } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { NOTIFICATIONS } from "@/lib/mockData";
import { toast } from "sonner";

export default function Header() {
    const [query, setQuery] = useState("");
    const unread = NOTIFICATIONS.filter((n) => n.unread).length;

    return (
        <header
            className="sticky top-0 z-30 h-16 border-b border-zinc-200 bg-white/85 backdrop-blur-xl"
            data-testid="header"
        >
            <div className="max-w-[1600px] mx-auto h-full flex items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
                {/* Search */}
                <div className="flex-1 max-w-md relative group">
                    <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400 group-focus-within:text-lime-600 transition-colors" />
                    <Input
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Search orders, products, customers…"
                        className="h-10 pl-10 pr-16 bg-zinc-50 border-zinc-200 hover:border-zinc-300 focus-visible:ring-1 focus-visible:ring-lime-500 focus-visible:border-lime-400 focus-visible:ring-offset-0 text-sm text-zinc-900 placeholder:text-zinc-400 rounded-lg transition-colors"
                        data-testid="header-search"
                    />
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 hidden md:flex items-center gap-1 rounded border border-zinc-200 bg-white px-1.5 py-0.5 text-[10px] font-mono text-zinc-500">
                        <Command className="h-3 w-3" />K
                    </div>
                </div>

                {/* Right side */}
                <div className="flex items-center gap-2 sm:gap-3">
                    <Button
                        className="hidden sm:inline-flex h-9 bg-volt hover:bg-lime-300 text-zinc-950 font-semibold text-[13px] rounded-lg px-3.5 transition-all hover:shadow-[0_4px_18px_-4px_rgba(132,204,22,0.5)] ring-1 ring-lime-300/60"
                        onClick={() => toast.success("New product draft created")}
                        data-testid="header-new-button"
                    >
                        <Plus className="h-4 w-4 mr-1.5" strokeWidth={2.5} />
                        New product
                    </Button>

                    {/* Notifications */}
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <button
                                className="relative h-9 w-9 rounded-lg border border-zinc-200 bg-white hover:bg-zinc-50 hover:border-zinc-300 flex items-center justify-center transition-colors"
                                data-testid="header-notifications-trigger"
                            >
                                <Bell className="h-[18px] w-[18px] text-zinc-700" />
                                {unread > 0 && (
                                    <span className="absolute -top-1 -right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-volt px-1 text-[9px] font-bold text-zinc-950 ring-2 ring-white">
                                        {unread}
                                    </span>
                                )}
                            </button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent
                            align="end"
                            className="w-80 bg-white border-zinc-200 text-zinc-700"
                            data-testid="header-notifications-menu"
                        >
                            <DropdownMenuLabel className="flex items-center justify-between">
                                <span className="text-zinc-900">
                                    Notifications
                                </span>
                                <span className="text-[10px] uppercase tracking-wider text-lime-700 font-bold">
                                    {unread} new
                                </span>
                            </DropdownMenuLabel>
                            <DropdownMenuSeparator className="bg-zinc-100" />
                            {NOTIFICATIONS.map((n) => (
                                <DropdownMenuItem
                                    key={n.id}
                                    className="flex flex-col items-start gap-0.5 py-2.5 focus:bg-zinc-50 cursor-pointer"
                                    data-testid={`notification-item-${n.id}`}
                                >
                                    <div className="w-full flex items-center justify-between">
                                        <div className="flex items-center gap-2">
                                            {n.unread && (
                                                <span className="h-1.5 w-1.5 rounded-full bg-volt ring-2 ring-lime-200" />
                                            )}
                                            <span className="text-[13px] font-medium text-zinc-900">
                                                {n.title}
                                            </span>
                                        </div>
                                        <span className="text-[10px] font-mono text-zinc-400">
                                            {n.time}
                                        </span>
                                    </div>
                                    <p className="text-[12px] text-zinc-500 leading-snug">
                                        {n.body}
                                    </p>
                                </DropdownMenuItem>
                            ))}
                            <DropdownMenuSeparator className="bg-zinc-100" />
                            <DropdownMenuItem className="justify-center text-[12px] text-lime-700 focus:bg-zinc-50 focus:text-lime-800 cursor-pointer">
                                View all activity
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>

                    {/* User */}
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <button
                                className="flex items-center gap-2 h-9 pl-1 pr-2 rounded-lg border border-zinc-200 bg-white hover:bg-zinc-50 hover:border-zinc-300 transition-colors"
                                data-testid="header-user-trigger"
                            >
                                <Avatar className="h-7 w-7 ring-1 ring-zinc-200">
                                    <AvatarImage
                                        src="https://images.pexels.com/photos/31869537/pexels-photo-31869537.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=150&w=150"
                                        alt="user"
                                    />
                                    <AvatarFallback className="bg-volt text-zinc-950 text-[11px] font-bold">
                                        EM
                                    </AvatarFallback>
                                </Avatar>
                                <div className="hidden sm:flex flex-col items-start leading-tight">
                                    <span className="text-[12px] font-medium text-zinc-900">
                                        Elena Markov
                                    </span>
                                    <span className="text-[10px] text-zinc-500">
                                        Owner
                                    </span>
                                </div>
                                <ChevronDown className="hidden sm:block h-3.5 w-3.5 text-zinc-400" />
                            </button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent
                            align="end"
                            className="w-56 bg-white border-zinc-200 text-zinc-700"
                        >
                            <DropdownMenuLabel className="font-normal">
                                <div className="text-zinc-900 font-medium">
                                    Elena Markov
                                </div>
                                <div className="text-[11px] text-zinc-500">
                                    elena@hoistvine.co
                                </div>
                            </DropdownMenuLabel>
                            <DropdownMenuSeparator className="bg-zinc-100" />
                            <DropdownMenuItem className="focus:bg-zinc-50 cursor-pointer">
                                Account settings
                            </DropdownMenuItem>
                            <DropdownMenuItem className="focus:bg-zinc-50 cursor-pointer">
                                Billing
                            </DropdownMenuItem>
                            <DropdownMenuItem className="focus:bg-zinc-50 cursor-pointer">
                                API & integrations
                            </DropdownMenuItem>
                            <DropdownMenuSeparator className="bg-zinc-100" />
                            <DropdownMenuItem className="focus:bg-zinc-50 cursor-pointer text-rose-600">
                                Sign out
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>
            </div>
        </header>
    );
}
