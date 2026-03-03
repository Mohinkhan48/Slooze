"use client";

import { motion } from "framer-motion";
import {
    LayoutDashboard,
    Utensils,
    ShoppingBag,
    CreditCard,
    TrendingUp,
    Users,
    ArrowRight,
    Settings
} from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminDashboard() {
    const router = useRouter();
    const [isAdmin, setIsAdmin] = useState(false);

    useEffect(() => {
        const user = JSON.parse(localStorage.getItem("user") || "{}");
        if (user.role !== "ADMIN") {
            router.push("/restaurants");
        } else {
            setIsAdmin(true);
        }
    }, [router]);

    if (!isAdmin) return null;

    const stats = [
        { label: "Active Restaurants", value: "12", icon: Utensils, color: "text-indigo-400" },
        { label: "Total Orders", value: "148", icon: ShoppingBag, color: "text-rose-400" },
        { label: "System Users", value: "84", icon: Users, color: "text-emerald-400" },
        { label: "Revenue", value: "$4.2k", icon: TrendingUp, color: "text-amber-400" },
    ];

    const managementCards = [
        {
            title: "Restaurants",
            desc: "Manage infrastructure, locations, and global presence.",
            href: "/admin/restaurants",
            icon: Utensils,
            gradient: "from-indigo-600/20 to-transparent"
        },
        {
            title: "System Orders",
            desc: "Audit every transaction across all countries.",
            href: "/admin/orders",
            icon: ShoppingBag,
            gradient: "from-rose-600/20 to-transparent"
        },
        {
            title: "Payment Methods",
            desc: "Provision gateways and manage payment types.",
            href: "/admin/payments",
            icon: CreditCard,
            gradient: "from-emerald-600/20 to-transparent"
        },
        {
            title: "Platform Settings",
            desc: "Configure global parameters and security guards.",
            href: "/admin/settings",
            icon: Settings,
            gradient: "from-amber-600/20 to-transparent"
        },
    ];

    return (
        <main className="min-h-screen pt-32 pb-20 px-6 bg-[#0b1120]">
            <div className="max-w-6xl mx-auto">
                <header className="mb-12">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="flex items-center gap-4 mb-4"
                    >
                        <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-600/20">
                            <LayoutDashboard className="w-6 h-6 text-white" />
                        </div>
                        <div>
                            <h1 className="text-4xl font-black text-white tracking-tight italic uppercase text-glow">
                                Admin<span className="text-indigo-500">Vault</span>
                            </h1>
                            <p className="text-slate-500 text-sm font-medium uppercase tracking-[0.2em]">Slooze Food Control Center</p>
                        </div>
                    </motion.div>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
                    {stats.map((stat, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="glass-card p-6 border-white/5"
                        >
                            <stat.icon className={`w-5 h-5 ${stat.color} mb-4`} />
                            <div className="text-2xl font-black text-white mb-1 tracking-tight">{stat.value}</div>
                            <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{stat.label}</div>
                        </motion.div>
                    ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {managementCards.map((card, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.4 + i * 0.1 }}
                        >
                            <Link href={card.href} className="group block h-full">
                                <div className={`glass-card p-8 h-full border-white/5 relative overflow-hidden transition-all duration-500 hover:border-indigo-500/30 hover:shadow-2xl hover:shadow-indigo-500/10`}>
                                    <div className={`absolute inset-0 bg-gradient-to-br ${card.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                                    <div className="relative z-10">
                                        <card.icon className="w-10 h-10 text-indigo-500 mb-6 group-hover:scale-110 transition-transform duration-500" />
                                        <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                                            {card.title}
                                            <ArrowRight className="w-5 h-5 text-indigo-600 opacity-0 group-hover:opacity-100 group-hover:translate-x-2 transition-all duration-500" />
                                        </h3>
                                        <p className="text-slate-400 font-medium leading-relaxed">
                                            {card.desc}
                                        </p>
                                    </div>
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </div>
        </main>
    );
}
