"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Utensils, Zap, ShieldCheck, ArrowRight, User } from "lucide-react";

export default function Home() {
    return (
        <main className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-[#0b1120]">
            {/* Animated Background Elements */}
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-600/20 blur-[120px] rounded-full animate-pulse" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-rose-500/20 blur-[120px] rounded-full animate-pulse delay-700" />

            <div className="relative z-10 w-full max-w-7xl px-6 py-12 flex flex-col items-center text-center">
                {/* Hero Content */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="space-y-6"
                >
                    <div className="inline-flex items-center px-4 py-1.5 rounded-full glass border border-white/10 text-indigo-400 text-sm font-medium mb-4">
                        <Zap className="w-4 h-4 mr-2 text-rose-500 fill-rose-500" />
                        Next Gen Food Experience
                    </div>

                    <h1 className="text-6xl md:text-8xl font-black tracking-tight text-white leading-none">
                        Slooze <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-rose-400">Food</span>
                    </h1>

                    <p className="max-w-2xl mx-auto text-lg md:text-xl text-slate-400 font-light leading-relaxed">
                        Beyond delivery. A premium culinary journey crafted with precision, speed, and absolute quality.
                    </p>
                </motion.div>

                {/* Main Actions */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="flex flex-col sm:flex-row gap-6 mt-12"
                >
                    <Link
                        href="/restaurants"
                        className="group relative px-10 py-5 bg-indigo-600 rounded-2xl overflow-hidden shadow-2xl shadow-indigo-500/30 transition-all hover:scale-105 active:scale-95"
                    >
                        <div className="absolute inset-0 bg-gradient-premium opacity-0 group-hover:opacity-100 transition-opacity" />
                        <span className="relative flex items-center gap-3 text-white font-bold text-lg">
                            Explore Menu
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </span>
                    </Link>

                    <Link
                        href="/login"
                        className="flex items-center gap-3 px-10 py-5 glass border border-white/10 rounded-2xl text-slate-200 font-bold text-lg hover:bg-white/10 transition-colors"
                    >
                        <User className="w-5 h-5 text-indigo-400" />
                        Customer Signup
                    </Link>
                </motion.div>

                {/* Features Grid */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 0.6 }}
                    className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-24 text-left w-full max-w-5xl"
                >
                    <div className="p-8 glass-card">
                        <Utensils className="w-10 h-10 text-rose-500 mb-6" />
                        <h3 className="text-xl font-bold text-white mb-3 text-glow">Curation</h3>
                        <p className="text-slate-400 leading-relaxed font-light">Only the most exquisite restaurants make it to our list.</p>
                    </div>
                    <div className="p-8 glass-card translate-y-4">
                        <Zap className="w-10 h-10 text-indigo-500 mb-6" />
                        <h3 className="text-xl font-bold text-white mb-3 text-glow">Velocity</h3>
                        <p className="text-slate-400 leading-relaxed font-light">Engineered for speed without compromising integrity.</p>
                    </div>
                    <div className="p-8 glass-card">
                        <ShieldCheck className="w-10 h-10 text-rose-500 mb-6" />
                        <h3 className="text-xl font-bold text-white mb-3 text-glow">Premium</h3>
                        <p className="text-slate-400 leading-relaxed font-light">White-glove service from the kitchen to your doorstep.</p>
                    </div>
                </motion.div>
            </div>
        </main>
    );
}
