import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import {
    Avatar,
    AvatarFallback,
    AvatarImage,
} from "@/components/ui/avatar";
import { toast } from "sonner";
import { User, Bell, CreditCard, Globe } from "lucide-react";

const SECTIONS = [
    { id: "profile", label: "Profile", icon: User },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "billing", label: "Billing", icon: CreditCard },
    { id: "store", label: "Store", icon: Globe },
];

export default function SettingsPage() {
    const [section, setSection] = useState("profile");
    const [notifications, setNotifications] = useState({
        orders: true,
        inventory: true,
        marketing: false,
        digest: true,
    });

    return (
        <div className="space-y-6 animate-fade-up" data-testid="settings-page">
            <div>
                <div className="text-[11px] uppercase tracking-[0.22em] text-zinc-500 font-bold mb-1.5">
                    Settings
                </div>
                <h1 className="font-display text-3xl font-bold tracking-tight text-zinc-900">
                    Workspace preferences
                </h1>
                <p className="text-[13px] text-zinc-500 mt-1.5">
                    Manage your profile, store, billing and notification rules.
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-6">
                {/* Side nav */}
                <nav
                    className="rounded-2xl border border-zinc-200 bg-white p-2 self-start"
                    data-testid="settings-nav"
                >
                    {SECTIONS.map(({ id, label, icon: Icon }) => (
                        <button
                            key={id}
                            onClick={() => setSection(id)}
                            data-testid={`settings-tab-${id}`}
                            className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-[13px] font-medium transition-all ${
                                section === id
                                    ? "bg-zinc-100 text-zinc-900"
                                    : "text-zinc-600 hover:text-zinc-900 hover:bg-zinc-50"
                            }`}
                        >
                            <Icon
                                className={`h-4 w-4 ${section === id ? "text-lime-600" : "text-zinc-400"}`}
                            />
                            {label}
                        </button>
                    ))}
                </nav>

                {/* Content */}
                <div className="space-y-5">
                    {section === "profile" && (
                        <div
                            className="rounded-2xl border border-zinc-200 bg-white p-6"
                            data-testid="settings-profile"
                        >
                            <div className="flex items-center gap-4 mb-6">
                                <Avatar className="h-16 w-16 ring-2 ring-zinc-200">
                                    <AvatarImage src="https://images.pexels.com/photos/31869537/pexels-photo-31869537.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=200&w=200" />
                                    <AvatarFallback className="bg-volt text-zinc-950 font-bold">
                                        EM
                                    </AvatarFallback>
                                </Avatar>
                                <div>
                                    <div className="font-display text-lg font-bold text-zinc-900">
                                        Elena Markov
                                    </div>
                                    <div className="text-[12px] text-zinc-500">
                                        Owner · Hoist &amp; Vine
                                    </div>
                                </div>
                                <Button
                                    variant="outline"
                                    className="ml-auto border-zinc-200 bg-white hover:bg-zinc-50 text-zinc-700 hover:text-lime-700 hover:border-lime-300"
                                    data-testid="settings-upload-photo"
                                >
                                    Replace photo
                                </Button>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="space-y-1.5">
                                    <Label className="text-[11px] uppercase tracking-[0.18em] text-zinc-500">
                                        First name
                                    </Label>
                                    <Input
                                        defaultValue="Elena"
                                        className="bg-zinc-50 border-zinc-200 focus-visible:ring-1 focus-visible:ring-lime-500 focus-visible:border-lime-400 text-zinc-900"
                                        data-testid="settings-first-name"
                                    />
                                </div>
                                <div className="space-y-1.5">
                                    <Label className="text-[11px] uppercase tracking-[0.18em] text-zinc-500">
                                        Last name
                                    </Label>
                                    <Input
                                        defaultValue="Markov"
                                        className="bg-zinc-50 border-zinc-200 focus-visible:ring-1 focus-visible:ring-lime-500 focus-visible:border-lime-400 text-zinc-900"
                                        data-testid="settings-last-name"
                                    />
                                </div>
                                <div className="space-y-1.5 sm:col-span-2">
                                    <Label className="text-[11px] uppercase tracking-[0.18em] text-zinc-500">
                                        Email address
                                    </Label>
                                    <Input
                                        defaultValue="elena@hoistvine.co"
                                        className="bg-zinc-50 border-zinc-200 focus-visible:ring-1 focus-visible:ring-lime-500 focus-visible:border-lime-400 text-zinc-900"
                                        data-testid="settings-email"
                                    />
                                </div>
                                <div className="space-y-1.5 sm:col-span-2">
                                    <Label className="text-[11px] uppercase tracking-[0.18em] text-zinc-500">
                                        Bio
                                    </Label>
                                    <Input
                                        defaultValue="Building thoughtful homewares from Lisbon."
                                        className="bg-zinc-50 border-zinc-200 focus-visible:ring-1 focus-visible:ring-lime-500 focus-visible:border-lime-400 text-zinc-900"
                                        data-testid="settings-bio"
                                    />
                                </div>
                            </div>
                            <div className="mt-6 flex justify-end">
                                <Button
                                    onClick={() =>
                                        toast.success("Profile updated")
                                    }
                                    className="bg-volt hover:bg-lime-300 text-zinc-950 font-semibold transition-all hover:shadow-[0_4px_18px_-4px_rgba(132,204,22,0.55)] ring-1 ring-lime-300/60"
                                    data-testid="settings-save-profile"
                                >
                                    Save changes
                                </Button>
                            </div>
                        </div>
                    )}

                    {section === "notifications" && (
                        <div
                            className="rounded-2xl border border-zinc-200 bg-white p-6 space-y-4"
                            data-testid="settings-notifications"
                        >
                            <h3 className="font-display text-lg font-bold text-zinc-900">
                                Notification preferences
                            </h3>
                            {[
                                {
                                    key: "orders",
                                    title: "Order activity",
                                    desc: "New orders, refunds and chargebacks.",
                                },
                                {
                                    key: "inventory",
                                    title: "Inventory alerts",
                                    desc: "Low-stock thresholds and reorder triggers.",
                                },
                                {
                                    key: "marketing",
                                    title: "Marketing performance",
                                    desc: "Campaign milestones and ROAS alerts.",
                                },
                                {
                                    key: "digest",
                                    title: "Weekly executive digest",
                                    desc: "Monday morning summary delivered to your inbox.",
                                },
                            ].map((opt) => (
                                <div
                                    key={opt.key}
                                    className="flex items-center justify-between gap-4 py-3 border-b border-zinc-100 last:border-0"
                                >
                                    <div>
                                        <div className="text-[13.5px] font-medium text-zinc-900">
                                            {opt.title}
                                        </div>
                                        <div className="text-[12px] text-zinc-500 mt-0.5">
                                            {opt.desc}
                                        </div>
                                    </div>
                                    <Switch
                                        checked={notifications[opt.key]}
                                        onCheckedChange={(v) => {
                                            setNotifications((n) => ({
                                                ...n,
                                                [opt.key]: v,
                                            }));
                                            toast.success(
                                                `${opt.title} ${v ? "enabled" : "disabled"}`
                                            );
                                        }}
                                        data-testid={`settings-toggle-${opt.key}`}
                                        className="data-[state=checked]:bg-volt"
                                    />
                                </div>
                            ))}
                        </div>
                    )}

                    {section === "billing" && (
                        <div
                            className="rounded-2xl border border-zinc-200 bg-white p-6"
                            data-testid="settings-billing"
                        >
                            <div className="flex items-start justify-between mb-6">
                                <div>
                                    <div className="text-[10px] uppercase tracking-[0.2em] text-zinc-500 font-bold">
                                        Current plan
                                    </div>
                                    <h3 className="font-display text-2xl font-bold text-zinc-900 mt-1">
                                        Pro · $149/mo
                                    </h3>
                                    <p className="text-[12px] text-zinc-500 mt-1">
                                        Up to 25,000 orders / month · 4 stores
                                    </p>
                                </div>
                                <span className="inline-flex items-center rounded-full bg-lime-100 px-2.5 py-0.5 text-[11px] font-semibold text-lime-700 border border-lime-200">
                                    Active
                                </span>
                            </div>

                            <div className="rounded-xl border border-zinc-200 bg-zinc-50/60 p-4 flex items-center gap-4">
                                <div className="h-9 w-12 rounded-md bg-gradient-to-br from-zinc-800 to-zinc-700 flex items-center justify-center text-[10px] font-bold text-zinc-100">
                                    VISA
                                </div>
                                <div className="text-[13px] text-zinc-900">
                                    •••• 4242
                                    <div className="text-[11px] text-zinc-500">
                                        Expires 08/2028 · Default
                                    </div>
                                </div>
                                <Button
                                    variant="outline"
                                    className="ml-auto border-zinc-200 bg-white hover:bg-zinc-50 text-zinc-700 hover:text-lime-700 hover:border-lime-300"
                                    data-testid="settings-update-card"
                                >
                                    Update
                                </Button>
                            </div>
                        </div>
                    )}

                    {section === "store" && (
                        <div
                            className="rounded-2xl border border-zinc-200 bg-white p-6 space-y-4"
                            data-testid="settings-store"
                        >
                            <h3 className="font-display text-lg font-bold text-zinc-900">
                                Store configuration
                            </h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="space-y-1.5">
                                    <Label className="text-[11px] uppercase tracking-[0.18em] text-zinc-500">
                                        Store name
                                    </Label>
                                    <Input
                                        defaultValue="Hoist &amp; Vine"
                                        className="bg-zinc-50 border-zinc-200 focus-visible:ring-1 focus-visible:ring-lime-500 focus-visible:border-lime-400 text-zinc-900"
                                    />
                                </div>
                                <div className="space-y-1.5">
                                    <Label className="text-[11px] uppercase tracking-[0.18em] text-zinc-500">
                                        Default currency
                                    </Label>
                                    <Input
                                        defaultValue="USD"
                                        className="bg-zinc-50 border-zinc-200 focus-visible:ring-1 focus-visible:ring-lime-500 focus-visible:border-lime-400 text-zinc-900"
                                    />
                                </div>
                                <div className="space-y-1.5">
                                    <Label className="text-[11px] uppercase tracking-[0.18em] text-zinc-500">
                                        Timezone
                                    </Label>
                                    <Input
                                        defaultValue="Europe/Lisbon"
                                        className="bg-zinc-50 border-zinc-200 focus-visible:ring-1 focus-visible:ring-lime-500 focus-visible:border-lime-400 text-zinc-900"
                                    />
                                </div>
                                <div className="space-y-1.5">
                                    <Label className="text-[11px] uppercase tracking-[0.18em] text-zinc-500">
                                        Support email
                                    </Label>
                                    <Input
                                        defaultValue="hi@hoistvine.co"
                                        className="bg-zinc-50 border-zinc-200 focus-visible:ring-1 focus-visible:ring-lime-500 focus-visible:border-lime-400 text-zinc-900"
                                    />
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
