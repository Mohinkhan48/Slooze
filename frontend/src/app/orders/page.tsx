"use client";

import { useQuery, useMutation } from "@apollo/client";
import { GET_MY_ORDERS } from "@/graphql/queries";
import { CANCEL_ORDER } from "@/graphql/mutations";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Package, XCircle, Clock, CheckCircle, ArrowLeft, RefreshCw, AlertCircle } from "lucide-react";
import Link from "next/link";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export default function OrdersPage() {
    const [user, setUser] = useState<any>(null);

    useEffect(() => {
        const userString = localStorage.getItem("user");
        if (userString) {
            setUser(JSON.parse(userString));
        }
    }, []);

    const { loading, error, data, refetch } = useQuery(GET_MY_ORDERS);
    const [cancelOrder, { loading: cancelling }] = useMutation(CANCEL_ORDER);

    const handleCancel = async (orderId: number) => {
        if (!window.confirm("Are you sure you want to cancel this order?")) return;

        try {
            await cancelOrder({
                variables: { orderId },
            });

            // If the cancelled order is the current active cart, clear local storage to allow reorder
            const activeOrderId = localStorage.getItem("orderId");
            if (activeOrderId === orderId.toString()) {
                localStorage.removeItem("orderId");
                localStorage.removeItem("cartRestaurantId");
            }

            refetch();
        } catch (err) {
            console.error("Cancellation failed:", err);
            alert("Failed to cancel order.");
        }
    };

    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-[#0b1120]">
                <div className="flex flex-col items-center gap-4">
                    <div className="w-12 h-12 border-4 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin" />
                    <div className="text-indigo-400 font-medium animate-pulse">Syncing your history...</div>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-[#0b1120] p-4">
                <div className="glass-card p-12 text-center max-w-md w-full">
                    <AlertCircle className="w-16 h-16 text-rose-500 mx-auto mb-6" />
                    <h2 className="text-2xl font-bold text-white mb-2">Sync Error</h2>
                    <p className="text-slate-400 mb-8">{error.message}</p>
                    <button onClick={() => refetch()} className="text-indigo-400 font-bold hover:underline">Retry Connection</button>
                </div>
            </div>
        );
    }

    const orders = data?.myOrders || [];

    return (
        <div className="min-h-screen bg-[#0b1120] pb-24">
            <div className="sticky top-0 z-30 glass border-b border-white/5 py-6">
                <div className="max-w-5xl mx-auto px-4 flex items-center justify-between">
                    <Link href="/restaurants" className="p-2 hover:bg-white/5 rounded-full transition-colors group">
                        <ArrowLeft className="w-6 h-6 text-slate-400 group-hover:text-white" />
                    </Link>
                    <h1 className="text-2xl font-black text-white tracking-widest uppercase">Order History</h1>
                    <button onClick={() => refetch()} className="p-2 hover:bg-white/5 rounded-full transition-colors">
                        <RefreshCw className={cn("w-5 h-5 text-indigo-400", loading && "animate-spin")} />
                    </button>
                </div>
            </div>

            <main className="max-w-5xl mx-auto px-4 mt-12">
                {orders.length === 0 ? (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-center p-20 glass-card border-dashed border-white/10"
                    >
                        <Package className="w-20 h-20 text-slate-800 mx-auto mb-8" />
                        <h2 className="text-2xl font-bold text-white mb-4">No culinary voyages yet</h2>
                        <Link href="/restaurants" className="text-indigo-400 font-bold hover:underline">Start your first order</Link>
                    </motion.div>
                ) : (
                    <div className="space-y-6">
                        <AnimatePresence>
                            {orders.map((order: any, index: number) => (
                                <motion.div
                                    key={order.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.05 }}
                                    className="glass-card p-8 border-white/5 flex flex-col md:flex-row md:items-center justify-between gap-6 group hover:border-indigo-500/20 transition-all shadow-xl hover:shadow-indigo-500/5"
                                >
                                    <div className="flex items-center gap-6">
                                        <div className={cn(
                                            "w-16 h-16 rounded-2xl flex items-center justify-center border",
                                            order.status === 'COMPLETED' ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-500" :
                                                order.status === 'CANCELLED' ? "bg-rose-500/10 border-rose-500/20 text-rose-500" :
                                                    "bg-indigo-500/10 border-indigo-500/20 text-indigo-500 animate-pulse"
                                        )}>
                                            {order.status === 'COMPLETED' ? <CheckCircle className="w-8 h-8" /> :
                                                order.status === 'CANCELLED' ? <XCircle className="w-8 h-8" /> :
                                                    <Clock className="w-8 h-8" />}
                                        </div>
                                        <div>
                                            <div className="flex items-center gap-3 mb-1">
                                                <h3 className="text-xl font-bold text-white">{order.restaurant.name}</h3>
                                                <span className="text-[10px] font-black tracking-widest text-slate-600 uppercase">#{order.id}</span>
                                            </div>
                                            <div className="flex items-center gap-4 text-sm font-medium">
                                                <span className="text-indigo-400">${order.amount.toFixed(2)}</span>
                                                <div className="w-1 h-1 rounded-full bg-slate-700" />
                                                <span className="text-slate-500">{new Date(parseInt(order.createdAt)).toLocaleDateString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-4">
                                        <div className={cn(
                                            "px-4 py-2 rounded-full text-[10px] font-black tracking-widest uppercase border",
                                            order.status === 'COMPLETED' ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20" :
                                                order.status === 'CANCELLED' ? "bg-rose-500/10 text-rose-500 border-rose-500/20" :
                                                    "bg-indigo-500/10 text-indigo-400 border-indigo-500/20"
                                        )}>
                                            {order.status}
                                        </div>

                                        {order.status !== 'CANCELLED' && (user?.role === 'ADMIN' || user?.role === 'MANAGER' || user?.role === 'MEMBER') && (
                                            <button
                                                onClick={() => handleCancel(parseInt(order.id))}
                                                disabled={cancelling}
                                                className="group/btn p-4 bg-rose-500/10 hover:bg-rose-500 text-rose-500 hover:text-white rounded-2xl transition-all border border-rose-500/20 active:scale-90"
                                            >
                                                <XCircle className="w-5 h-5" />
                                            </button>
                                        )}
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>
                )}
            </main>
        </div>
    );
}
