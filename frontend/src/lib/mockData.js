// Mock ecommerce data for the admin dashboard

export const KPI_METRICS = [
    {
        id: "revenue",
        title: "Total Revenue",
        value: "$284,392",
        delta: "+12.4%",
        trend: "up",
        sub: "vs. last month",
        spark: [12, 18, 14, 22, 19, 28, 26, 34, 30, 38, 42, 48],
    },
    {
        id: "orders",
        title: "Orders Placed",
        value: "8,429",
        delta: "+6.1%",
        trend: "up",
        sub: "1,284 this week",
        spark: [22, 26, 20, 24, 30, 28, 32, 30, 36, 34, 40, 42],
    },
    {
        id: "users",
        title: "Active Users",
        value: "24,118",
        delta: "+3.8%",
        trend: "up",
        sub: "Live now: 312",
        spark: [40, 38, 42, 44, 41, 46, 48, 45, 50, 52, 49, 54],
    },
    {
        id: "conversion",
        title: "Conversion Rate",
        value: "4.62%",
        delta: "-0.4%",
        trend: "down",
        sub: "30-day avg",
        spark: [50, 48, 46, 49, 44, 42, 45, 41, 39, 42, 38, 36],
    },
];

export const REVENUE_WEEKLY = [
    { label: "Mon", revenue: 18420, orders: 412 },
    { label: "Tue", revenue: 22380, orders: 489 },
    { label: "Wed", revenue: 19940, orders: 442 },
    { label: "Thu", revenue: 28210, orders: 612 },
    { label: "Fri", revenue: 34810, orders: 728 },
    { label: "Sat", revenue: 41250, orders: 892 },
    { label: "Sun", revenue: 36720, orders: 798 },
];

export const REVENUE_MONTHLY = [
    { label: "Jan", revenue: 142000, orders: 3120 },
    { label: "Feb", revenue: 168000, orders: 3640 },
    { label: "Mar", revenue: 192000, orders: 4180 },
    { label: "Apr", revenue: 178000, orders: 3920 },
    { label: "May", revenue: 224000, orders: 4860 },
    { label: "Jun", revenue: 248000, orders: 5410 },
    { label: "Jul", revenue: 232000, orders: 5040 },
    { label: "Aug", revenue: 274000, orders: 5980 },
    { label: "Sep", revenue: 268000, orders: 5820 },
    { label: "Oct", revenue: 296000, orders: 6440 },
    { label: "Nov", revenue: 318000, orders: 6920 },
    { label: "Dec", revenue: 342000, orders: 7480 },
];

export const RECENT_ORDERS = [
    {
        id: "#OR-3829",
        customer: "Amelia Chen",
        email: "amelia@hoist.co",
        product: "Aurora Desk Lamp",
        amount: "$248.00",
        status: "Fulfilled",
        date: "2 min ago",
    },
    {
        id: "#OR-3828",
        customer: "Marcus Holt",
        email: "marcus@northbeam.io",
        product: "Mono Soundbar Pro",
        amount: "$1,820.50",
        status: "Processing",
        date: "14 min ago",
    },
    {
        id: "#OR-3827",
        customer: "Priya Iyer",
        email: "priya@studio.in",
        product: "Linen Throw — Sand",
        amount: "$92.00",
        status: "Fulfilled",
        date: "38 min ago",
    },
    {
        id: "#OR-3826",
        customer: "Diego Alvarez",
        email: "diego@formfaktor.es",
        product: "Cast Iron Skillet 12\"",
        amount: "$184.00",
        status: "Refunded",
        date: "1 hr ago",
    },
    {
        id: "#OR-3825",
        customer: "Hannah Wolfe",
        email: "hannah@meridian.com",
        product: "Field Tote — Charcoal",
        amount: "$316.00",
        status: "Fulfilled",
        date: "2 hr ago",
    },
    {
        id: "#OR-3824",
        customer: "Yuki Tanaka",
        email: "yuki@kotori.jp",
        product: "Wireless Earbuds 02",
        amount: "$420.00",
        status: "Shipped",
        date: "3 hr ago",
    },
];

export const TOP_PRODUCTS = [
    {
        name: "Aurora Desk Lamp",
        category: "Lighting",
        sold: 1248,
        revenue: "$48,920",
        image: "https://images.unsplash.com/photo-1624517542693-6f10f3c9dc40?crop=entropy&cs=srgb&fm=jpg&w=200&h=200&fit=crop",
    },
    {
        name: "Mono Soundbar Pro",
        category: "Audio",
        sold: 892,
        revenue: "$182,400",
        image: "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?crop=entropy&cs=srgb&fm=jpg&w=200&h=200&fit=crop",
    },
    {
        name: "Field Tote — Charcoal",
        category: "Bags",
        sold: 612,
        revenue: "$24,180",
        image: "https://images.unsplash.com/photo-1627542557169-5ed71c66ed85?crop=entropy&cs=srgb&fm=jpg&w=200&h=200&fit=crop",
    },
    {
        name: "Cast Iron Skillet 12\"",
        category: "Kitchen",
        sold: 481,
        revenue: "$18,460",
        image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?crop=entropy&cs=srgb&fm=jpg&w=200&h=200&fit=crop",
    },
    {
        name: "Linen Throw — Sand",
        category: "Home",
        sold: 394,
        revenue: "$9,820",
        image: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?crop=entropy&cs=srgb&fm=jpg&w=200&h=200&fit=crop",
    },
];

export const SYSTEM_SERVICES = [
    {
        name: "Storefront API",
        status: "operational",
        latency: "112ms",
        uptime: "99.998%",
    },
    {
        name: "Checkout & Payments",
        status: "operational",
        latency: "186ms",
        uptime: "99.992%",
    },
    {
        name: "Inventory Sync",
        status: "operational",
        latency: "84ms",
        uptime: "99.999%",
    },
    {
        name: "Shipping Carriers",
        status: "degraded",
        latency: "412ms",
        uptime: "99.81%",
    },
    {
        name: "Email & Notifications",
        status: "operational",
        latency: "98ms",
        uptime: "99.997%",
    },
    {
        name: "Search & Recommendations",
        status: "operational",
        latency: "144ms",
        uptime: "99.995%",
    },
];

export const TRAFFIC_SOURCES = [
    { name: "Direct", value: 38, color: "#84cc16" },
    { name: "Organic Search", value: 27, color: "#10b981" },
    { name: "Social", value: 18, color: "#f59e0b" },
    { name: "Referral", value: 11, color: "#8b5cf6" },
    { name: "Email", value: 6, color: "#ec4899" },
];

export const NOTIFICATIONS = [
    {
        id: 1,
        title: "Inventory alert",
        body: "Aurora Desk Lamp is below 20 units in stock.",
        time: "4m",
        unread: true,
    },
    {
        id: 2,
        title: "New high-value order",
        body: "Marcus Holt placed an order of $1,820.50.",
        time: "14m",
        unread: true,
    },
    {
        id: 3,
        title: "Shipping carrier degraded",
        body: "FedEx API responding slowly (latency 412ms).",
        time: "1h",
        unread: true,
    },
    {
        id: 4,
        title: "Payout completed",
        body: "Stripe payout of $42,184.20 settled to your bank.",
        time: "5h",
        unread: false,
    },
];
