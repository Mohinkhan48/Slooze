"use client";

import { useQuery } from "@apollo/client";
import { GET_RESTAURANTS } from "@/graphql/queries";
import Link from "next/link";
import { motion } from "framer-motion";
import { MapPin, ChevronRight, Utensils, Search, ArrowLeft } from "lucide-react";

interface Restaurant {
    id: number;
    name: string;
    country: string;
}

const container = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1
        }
    }
};

const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
};

export default function RestaurantsPage() {
    const { loading, error, data } = useQuery(GET_RESTAURANTS);

    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-[#0b1120]">
                <div className="flex flex-col items-center gap-4">
                    <div className="w-12 h-12 border-4 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin" />
                    <div className="text-indigo-400 font-medium animate-pulse">Discovering Kitchens...</div>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-[#0b1120]">
                <div className="glass-card p-12 text-center max-w-md mx-4">
                    <div className="w-16 h-16 bg-rose-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
                        <Utensils className="w-8 h-8 text-rose-500" />
                    </div>
                    <h2 className="text-2xl font-bold text-white mb-2">Connection Failed</h2>
                    <p className="text-slate-400 mb-8">{error.message}</p>
                    <button onClick={() => window.location.reload()} className="px-8 py-3 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-500 transition-colors">
                        Try Again
                    </button>
                </div>
            </div>
        );
    }

    const restaurants: Restaurant[] = data?.restaurants || [];

    return (
        <div className="min-h-screen bg-[#0b1120] pb-24">
            {/* Premium Header */}
            <div className="sticky top-0 z-30 glass border-b border-white/5 py-6">
                <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
                    <div className="flex items-center gap-6">
                        <Link href="/" className="p-2 hover:bg-white/5 rounded-full transition-colors">
                            <ArrowLeft className="w-6 h-6 text-slate-400" />
                        </Link>
                        <div>
                            <h1 className="text-2xl font-black text-white tracking-tight">Curation</h1>
                            <p className="text-xs text-indigo-400 font-bold uppercase tracking-widest">Selected Establishments</p>
                        </div>
                    </div>
                    <div className="hidden md:flex items-center gap-4 px-4 py-2 glass-card rounded-xl">
                        <Search className="w-4 h-4 text-slate-500" />
                        <span className="text-sm text-slate-500 font-medium">Search curated kitchens...</span>
                    </div>
                </div>
            </div>

            <main className="max-w-7xl mx-auto px-4 mt-12">
                <div className="flex items-end justify-between mb-12">
                    <div className="space-y-2">
                        <h2 className="text-4xl font-bold text-white">Available Now</h2>
                        <p className="text-slate-400 font-light">Fine dining and gourmet experiences at your service.</p>
                    </div>
                    <div className="glass px-6 py-2 rounded-full border border-white/5 text-sm font-bold text-indigo-400">
                        {restaurants.length} Partners Found
                    </div>
                </div>

                {restaurants.length === 0 ? (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center py-32 glass-card"
                    >
                        <Utensils className="w-12 h-12 text-slate-600 mx-auto mb-6" />
                        <h3 className="text-xl font-bold text-white mb-2">No Restaurants Available</h3>
                        <p className="text-slate-500 max-w-xs mx-auto">We're expanding rapidly. Check back soon for new gourmet partners.</p>
                    </motion.div>
                ) : (
                    <motion.div
                        variants={container}
                        initial="hidden"
                        animate="show"
                        className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3"
                    >
                        {restaurants.map((restaurant) => (
                            <motion.div key={restaurant.id} variants={item}>
                                <Link
                                    href={`/restaurant/${restaurant.id}`}
                                    className="group relative flex flex-col bg-[#151c2c] rounded-3xl border border-white/5 overflow-hidden transition-all duration-500 hover:border-indigo-500/50 hover:shadow-[0_20px_50px_rgba(79,70,229,0.15)] hover:-translate-y-2"
                                >
                                    {/* Mock Image / Gradient Background */}
                                    <div className="h-48 bg-gradient-to-br from-indigo-900/50 to-slate-900 flex items-center justify-center relative overlow-hidden">
                                        <div className="absolute inset-0 bg-gradient-to-t from-[#151c2c] to-transparent opacity-60" />
                                        <Utensils className="w-16 h-16 text-white/5 group-hover:scale-110 transition-transform duration-700" />
                                        <div className="absolute bottom-4 left-6 flex items-center gap-2 px-3 py-1 glass rounded-full border border-white/10">
                                            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                                            <span className="text-[10px] font-black text-white uppercase tracking-tighter">Open</span>
                                        </div>
                                    </div>

                                    <div className="p-8">
                                        <div className="flex items-start justify-between">
                                            <div>
                                                <h3 className="text-2xl font-bold text-white group-hover:text-indigo-400 transition-colors mb-2">
                                                    {restaurant.name}
                                                </h3>
                                                <div className="flex items-center text-slate-500 gap-2">
                                                    <MapPin className="w-4 h-4 text-indigo-500" />
                                                    <span className="text-sm font-medium">{restaurant.country}</span>
                                                </div>
                                            </div>
                                            <div className="w-12 h-12 rounded-2xl glass-card flex items-center justify-center group-hover:bg-indigo-600 transition-colors duration-500">
                                                <ChevronRight className="w-6 h-6 text-white group-hover:translate-x-0.5 transition-transform" />
                                            </div>
                                        </div>

                                        <div className="mt-8 pt-6 border-t border-white/5 flex items-center justify-between">
                                            <div className="flex -space-x-2">
                                                {[1, 2, 3].map((i) => (
                                                    <div key={i} className="w-8 h-8 rounded-full border-2 border-[#151c2c] bg-indigo-500/20 flex items-center justify-center">
                                                        <Utensils className="w-4 h-4 text-indigo-400" />
                                                    </div>
                                                ))}
                                                <div className="w-8 h-8 rounded-full border-2 border-[#151c2c] bg-white/5 flex items-center justify-center text-[10px] font-bold text-slate-400">
                                                    +12
                                                </div>
                                            </div>
                                            <span className="text-xs font-bold text-indigo-400/80 uppercase tracking-widest">View Menu</span>
                                        </div>
                                    </div>
                                </Link>
                            </motion.div>
                        ))}
                    </motion.div>
                )}
            </main>
        </div>
    );
}
