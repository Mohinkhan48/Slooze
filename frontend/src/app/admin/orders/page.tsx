"use client";

import { useQuery } from "@apollo/client";
import { GET_ALL_ORDERS_ADMIN } from "@/graphql/queries";
import { motion } from "framer-motion";
import {
    ShoppingBag,
    User,
    Hash,
    Calendar,
    DollarSign,
    Loader2,
    AlertCircle,
    ArrowLeft,
    Clock,
    CheckCircle,
    XCircle
} from "lucide-react";
import Link from "next/link";

export default function AdminOrders() {
    const { data, loading, error } = useQuery(GET_ALL_ORDERS_ADMIN);

    const getStatusStyles = (status: string) => {
        switch (status) {
            case "COMPLETED": return "bg-emerald-500/10 border-emerald-500/20 text-emerald-400";
            case "CANCELLED": return "bg-rose-500/10 border-rose-500/20 text-rose-400";
            default: return "bg-amber-500/10 border-amber-500/20 text-amber-400";
        }
    };

    const getStatusIcon = (status: string) => {
        switch (status) {
            case "COMPLETED": return <CheckCircle className="w-3 h-3" />;
            case "CANCELLED": return <XCircle className="w-3 h-3" />;
            default: return <Clock className="w-3 h-3" />;
        }
    };

    if (loading) return (
        <div className="min-h-screen pt-32 flex items-center justify-center bg-[#0b1120]">
            <Loader2 className="w-12 h-12 text-indigo-600 animate-spin" />
        </div>
    );

    return (
        <main className="min-h-screen pt-32 pb-20 px-6 bg-[#0b1120]">
            <div className="max-w-6xl mx-auto">
                <Link
                    href="/admin"
                    className="inline-flex items-center gap-2 text-slate-500 hover:text-indigo-400 font-bold text-[10px] uppercase tracking-widest mb-8 transition-colors"
                >
                    <ArrowLeft className="w-4 h-4" />
                    Back to Vault Hub
                </Link>

                <header className="mb-12">
                    <h1 className="text-4xl font-black text-white tracking-tight italic uppercase text-glow">
                        System<span className="text-indigo-500">Auditor</span>
                    </h1>
                    <p className="text-slate-500 text-sm font-medium uppercase tracking-[0.2em] mt-2">Global Transaction Journal</p>
                </header>

                {error && (
                    <div className="p-6 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-500 flex items-center gap-4 mb-12">
                        <AlertCircle className="w-6 h-6" />
                        <span className="font-bold text-sm tracking-widest uppercase">{error.message}</span>
                    </div>
                )}

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-separate border-spacing-y-4">
                        <thead>
                            <tr className="text-[10px] font-black text-slate-600 uppercase tracking-widest">
                                <th className="px-6 py-2">Log ID</th>
                                <th className="px-6 py-2">Timestamp</th>
                                <th className="px-6 py-2">Customer</th>
                                <th className="px-6 py-2">Origin</th>
                                <th className="px-6 py-2">Amount</th>
                                <th className="px-6 py-2">Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {data?.allOrders.map((order: any, i: number) => (
                                <motion.tr
                                    key={order.id}
                                    initial={{ opacity: 0, scale: 0.98 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: i * 0.03 }}
                                    className="glass-card border-none hover:bg-white/5 transition-colors group"
                                >
                                    <td className="px-6 py-6 border-y border-l border-white/5 rounded-l-2xl">
                                        <div className="flex items-center gap-3">
                                            <Hash className="w-3 h-3 text-slate-700" />
                                            <span className="text-sm font-black text-white tracking-widest">{order.id}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-6 border-y border-white/5">
                                        <div className="flex items-center gap-2 text-slate-400 font-bold text-[10px]">
                                            <Calendar className="w-3 h-3" />
                                            {new Date(order.createdAt).toLocaleDateString()}
                                        </div>
                                    </td>
                                    <td className="px-6 py-6 border-y border-white/5">
                                        <div className="flex flex-col">
                                            <span className="text-sm font-bold text-slate-200">{order.user.name}</span>
                                            <span className="text-[9px] font-medium text-slate-600 tracking-wider truncate max-w-[150px]">{order.user.email}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-6 border-y border-white/5">
                                        <span className="text-[10px] font-black text-indigo-400 uppercase tracking-widest">{order.restaurant.name}</span>
                                    </td>
                                    <td className="px-6 py-6 border-y border-white/5">
                                        <span className="text-sm font-black text-emerald-400">${order.amount.toFixed(2)}</span>
                                    </td>
                                    <td className="px-6 py-6 border-y border-r border-white/5 rounded-r-2xl">
                                        <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border ${getStatusStyles(order.status)} text-[10px] font-black uppercase tracking-widest`}>
                                            {getStatusIcon(order.status)}
                                            {order.status}
                                        </div>
                                    </td>
                                </motion.tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </main>
    );
}
