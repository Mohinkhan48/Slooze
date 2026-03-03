"use client";

import { useQuery } from "@apollo/client";
import { GET_ORDER } from "@/graphql/queries";
import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ShoppingBag, Trash2, ChevronRight, CreditCard, ShieldCheck, Utensils } from "lucide-react";

export default function CartPage() {
    const [orderId, setOrderId] = useState<string | null>(null);
    const [user, setUser] = useState<any>(null);

    useEffect(() => {
        setOrderId(localStorage.getItem("orderId"));
        const userString = localStorage.getItem("user");
        if (userString) {
            setUser(JSON.parse(userString));
        }
    }, []);

    const { loading, error, data } = useQuery(GET_ORDER, {
        variables: { id: parseInt(orderId || "0") },
        skip: !orderId,
    });

    if (!orderId) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-[#0b1120]">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center p-12 glass-card max-w-sm w-full mx-4"
                >
                    <div className="w-20 h-20 bg-indigo-500/10 rounded-full flex items-center justify-center mx-auto mb-8">
                        <ShoppingBag className="w-10 h-10 text-indigo-500" />
                    </div>
                    <h2 className="text-3xl font-black text-white mb-3">Your Selection is Empty</h2>
                    <p className="text-slate-400 mb-10 font-light">The finest dishes are just a few clicks away.</p>
                    <Link href="/restaurants" className="block w-full bg-indigo-600 text-white rounded-2xl py-4 font-bold hover:bg-gradient-premium transition-all shadow-xl shadow-indigo-600/20 active:scale-95">
                        Browse Restaurants
                    </Link>
                </motion.div>
            </div>
        );
    }

    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-[#0b1120]">
                <div className="flex flex-col items-center gap-4">
                    <div className="w-12 h-12 border-4 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin" />
                    <div className="text-indigo-400 font-medium animate-pulse">Retrieving your order...</div>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-[#0b1120] p-4">
                <div className="glass-card p-12 text-center max-w-md w-full">
                    <div className="text-rose-500 mb-6">Error retrieving cart</div>
                    <p className="text-slate-400 mb-8">{error.message}</p>
                    <button onClick={() => window.location.reload()} className="text-indigo-400 font-bold hover:underline">Retry Connection</button>
                </div>
            </div>
        );
    }

    const order = data?.order;

    if (!order || order.items.length === 0) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-[#0b1120]">
                <div className="text-center p-12 glass-card max-w-sm w-full mx-4">
                    <h2 className="text-2xl font-bold text-white mb-2">Order Expired</h2>
                    <p className="text-slate-400 mb-8">This session has concluded. Start a new culinary journey.</p>
                    <Link href="/restaurants" className="block w-full bg-indigo-600 text-white rounded-2xl py-4 font-bold hover:bg-indigo-500 transition-colors">
                        Go Shopping
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#0b1120] pb-24">
            <div className="sticky top-0 z-30 glass border-b border-white/5 py-6">
                <div className="max-w-6xl mx-auto px-4 flex items-center justify-between">
                    <Link href={`/restaurant/${order.restaurant.id}`} className="flex items-center gap-3 text-slate-400 hover:text-white transition-colors group">
                        <div className="p-2 group-hover:bg-white/5 rounded-full transition-colors">
                            <ArrowLeft className="w-5 h-5" />
                        </div>
                        <span className="text-sm font-bold uppercase tracking-widest hidden sm:inline">Continue Selecting</span>
                    </Link>
                    <h1 className="text-2xl font-black text-white tracking-tighter">Your Bag</h1>
                    <div className="w-10 px-2 flex justify-end">
                        <ShoppingBag className="w-6 h-6 text-indigo-400" />
                    </div>
                </div>
            </div>

            <main className="max-w-6xl mx-auto px-4 mt-12">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                    {/* Items List */}
                    <div className="lg:col-span-8 space-y-6">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="bg-[#151c2c] rounded-[2rem] border border-white/5 overflow-hidden"
                        >
                            <div className="p-8 border-b border-white/5 flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-indigo-500/10 rounded-2xl flex items-center justify-center">
                                        <Utensils className="w-6 h-6 text-indigo-500" />
                                    </div>
                                    <div>
                                        <h2 className="text-xl font-bold text-white leading-tight">{order.restaurant.name}</h2>
                                        <p className="text-xs text-slate-500 font-bold uppercase tracking-tighter">Premium Collection</p>
                                    </div>
                                </div>
                                <span className="text-sm font-bold text-indigo-400">{order.items.length} items</span>
                            </div>

                            <div className="divide-y divide-white/5">
                                <AnimatePresence>
                                    {order.items.map((item: any) => (
                                        <motion.div
                                            key={item.id}
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            exit={{ opacity: 0, x: 20 }}
                                            className="p-8 flex items-center justify-between hover:bg-white/[0.02] transition-colors group"
                                        >
                                            <div className="flex-1">
                                                <h3 className="text-lg font-bold text-white group-hover:text-indigo-400 transition-colors">{item.menuItem.name}</h3>
                                                <div className="mt-1 flex items-center gap-4">
                                                    <span className="text-slate-500 text-sm font-medium">Quantity: {item.quantity}</span>
                                                    <div className="w-1 h-1 rounded-full bg-slate-700" />
                                                    <span className="text-slate-500 text-sm font-medium">${item.menuItem.price.toFixed(2)} / ea</span>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-8">
                                                <div className="text-xl font-bold text-white">${item.subtotal.toFixed(2)}</div>
                                                <button className="p-2 text-slate-600 hover:text-rose-500 transition-colors opacity-0 group-hover:opacity-100">
                                                    <Trash2 className="w-5 h-5" />
                                                </button>
                                            </div>
                                        </motion.div>
                                    ))}
                                </AnimatePresence>
                            </div>
                        </motion.div>
                    </div>

                    {/* Summary */}
                    <div className="lg:col-span-4">
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="sticky top-32 space-y-6"
                        >
                            <div className="p-8 glass-card border-white/10 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.5)]">
                                <h2 className="text-xl font-bold text-white mb-8 flex items-center gap-3">
                                    Summary
                                    <div className="flex-1 h-px bg-white/5" />
                                </h2>

                                <div className="space-y-4 mb-8">
                                    <div className="flex justify-between text-slate-400">
                                        <span className="font-medium">Subtotal</span>
                                        <span className="font-bold text-white">${order.amount.toFixed(2)}</span>
                                    </div>
                                    <div className="flex justify-between text-slate-400">
                                        <span className="font-medium">Delivery</span>
                                        <span className="text-emerald-400 font-bold uppercase text-xs tracking-widest bg-emerald-500/10 px-2 py-1 rounded">Complimentary</span>
                                    </div>
                                    <div className="flex justify-between text-slate-400 font-medium text-sm">
                                        <span>Service Fee</span>
                                        <span className="text-white font-bold">$0.00</span>
                                    </div>
                                </div>

                                <div className="pt-8 border-t border-white/5 mb-10 flex items-center justify-between">
                                    <div>
                                        <p className="text-xs font-black text-slate-500 uppercase tracking-widest mb-1">Total</p>
                                        <p className="text-4xl font-black text-white tracking-tighter">${order.amount.toFixed(2)}</p>
                                    </div>
                                    <ShieldCheck className="w-10 h-10 text-indigo-500/50" />
                                </div>

                                {user?.role === "MEMBER" ? (
                                    <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-center">
                                        <p className="text-xs text-rose-500 font-bold uppercase tracking-widest">
                                            Membership Required to Order
                                        </p>
                                        <p className="text-[10px] text-slate-500 mt-1">Upgrade to Premium for ordering access</p>
                                    </div>
                                ) : (
                                    <Link
                                        href="/checkout"
                                        className="group flex items-center justify-center gap-3 w-full bg-indigo-600 text-white rounded-2xl py-5 font-black text-lg transition-all hover:bg-gradient-premium active:scale-95 shadow-2xl shadow-indigo-600/30 overflow-hidden relative"
                                    >
                                        Proceed to Payment
                                        <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                                    </Link>
                                )}
                            </div>

                            <div className="p-6 glass border-white/5 rounded-2xl flex items-center gap-4">
                                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center">
                                    <CreditCard className="w-5 h-5 text-indigo-400" />
                                </div>
                                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-tight leading-loose">
                                    Secured checkout with white-glove <br /><span className="text-white">End-to-end Encryption</span>
                                </p>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </main>
        </div>
    );
}
