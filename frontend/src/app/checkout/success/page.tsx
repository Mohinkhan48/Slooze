"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { CheckCircle2, ShoppingBag, MapPin, Receipt, ArrowRight, Star } from "lucide-react";
import { useEffect, useState } from "react";

export default function CheckoutSuccessPage() {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    return (
        <div className="min-h-screen flex items-center justify-center bg-[#0b1120] px-4 overflow-hidden relative">
            {/* Ambient Background Glows */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-600/10 blur-[120px] rounded-full animate-pulse" />
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-emerald-500/10 blur-[120px] rounded-full animate-pulse delay-1000" />
            </div>

            <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="max-w-xl w-full glass-card p-12 text-center relative z-10 border-white/10 shadow-[0_64px_128px_-32px_rgba(0,0,0,0.6)]"
            >
                {/* Celebratory Icon */}
                <motion.div
                    initial={{ scale: 0, rotate: -20 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ delay: 0.3, type: "spring", stiffness: 200, damping: 12 }}
                    className="mx-auto flex h-32 w-32 items-center justify-center rounded-[2.5rem] bg-gradient-premium mb-10 shadow-2xl shadow-indigo-600/40"
                >
                    <CheckCircle2 className="h-16 w-16 text-white" />
                </motion.div>

                <h1 className="text-4xl font-black text-white mb-4 tracking-tighter leading-none">
                    Reservation Confirmed
                </h1>
                <p className="text-slate-400 mb-12 font-medium max-w-sm mx-auto leading-relaxed">
                    Your selection has been successfully secured. Our culinary team is now preparing your exquisite experience.
                </p>

                {/* Detail Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.6 }}
                        className="p-6 bg-white/5 rounded-2xl border border-white/5 text-left group hover:border-indigo-500/30 transition-colors"
                    >
                        <MapPin className="w-5 h-5 text-indigo-400 mb-3" />
                        <h3 className="text-sm font-bold text-white mb-1">Live Tracking</h3>
                        <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest">Available in 5 mins</p>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.7 }}
                        className="p-6 bg-white/5 rounded-2xl border border-white/5 text-left group hover:border-emerald-500/30 transition-colors"
                    >
                        <Receipt className="w-5 h-5 text-emerald-400 mb-3" />
                        <h3 className="text-sm font-bold text-white mb-1">Digital Ledger</h3>
                        <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest">Sent to your inbox</p>
                    </motion.div>
                </div>

                <div className="space-y-4">
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.9 }}
                    >
                        <Link
                            href="/restaurants"
                            className="group flex items-center justify-center gap-3 w-full bg-indigo-600 text-white rounded-2xl py-5 font-black text-lg transition-all hover:bg-gradient-premium shadow-xl shadow-indigo-600/20 active:scale-95"
                        >
                            Explore More Delicacies
                            <ShoppingBag className="w-5 h-5 group-hover:scale-110 transition-transform" />
                        </Link>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1.1 }}
                    >
                        <Link
                            href="/restaurants"
                            className="flex items-center justify-center gap-2 text-slate-500 font-bold text-sm uppercase tracking-widest hover:text-white transition-colors"
                        >
                            Rate your experience
                            <div className="flex gap-0.5">
                                {[1, 2, 3, 4, 5].map(i => <Star key={i} className="w-3 h-3 fill-current" />)}
                            </div>
                        </Link>
                    </motion.div>
                </div>

                {/* Decorative Elements */}
                <div className="absolute -top-12 -right-12 w-24 h-24 bg-indigo-500/10 rounded-full blur-2xl" />
                <div className="absolute -bottom-12 -left-12 w-24 h-24 bg-rose-500/10 rounded-full blur-2xl" />
            </motion.div>
        </div>
    );
}
