"use client";

import { useQuery, useMutation } from "@apollo/client";
import { GET_ALL_RESTAURANTS_ADMIN } from "@/graphql/queries";
import { CREATE_RESTAURANT, DELETE_RESTAURANT } from "@/graphql/mutations";
import { motion, AnimatePresence } from "framer-motion";
import {
    Utensils,
    Plus,
    Trash2,
    Globe,
    ChevronRight,
    Loader2,
    AlertCircle,
    X
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function AdminRestaurants() {
    const { data, loading, error, refetch } = useQuery(GET_ALL_RESTAURANTS_ADMIN);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [name, setName] = useState("");
    const [country, setCountry] = useState("INDIA");

    const [createRestaurant, { loading: creating }] = useMutation(CREATE_RESTAURANT, {
        onCompleted: () => {
            setIsModalOpen(false);
            setName("");
            refetch();
        }
    });

    const [deleteRestaurant] = useMutation(DELETE_RESTAURANT, {
        onCompleted: () => refetch()
    });

    if (loading) return (
        <div className="min-h-screen pt-32 flex items-center justify-center bg-[#0b1120]">
            <Loader2 className="w-12 h-12 text-indigo-600 animate-spin" />
        </div>
    );

    return (
        <main className="min-h-screen pt-32 pb-20 px-6 bg-[#0b1120]">
            <div className="max-w-5xl mx-auto">
                <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
                    <div>
                        <h1 className="text-4xl font-black text-white tracking-tight italic uppercase text-glow">
                            Restaurant<span className="text-indigo-500">Fleet</span>
                        </h1>
                        <p className="text-slate-500 text-sm font-medium uppercase tracking-[0.2em] mt-2">Global Infrastructure Management</p>
                    </div>
                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="flex items-center gap-3 px-8 py-4 bg-indigo-600 text-white rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-gradient-premium transition-all shadow-2xl shadow-indigo-600/20 active:scale-95"
                    >
                        <Plus className="w-5 h-5" />
                        Commission New Unit
                    </button>
                </header>

                {error && (
                    <div className="p-6 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-500 flex items-center gap-4 mb-12">
                        <AlertCircle className="w-6 h-6" />
                        <span className="font-bold text-sm tracking-widest uppercase">{error.message}</span>
                    </div>
                )}

                <div className="grid grid-cols-1 gap-4">
                    <AnimatePresence>
                        {data?.restaurants.map((restaurant: any, i: number) => (
                            <motion.div
                                key={restaurant.id}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                transition={{ delay: i * 0.05 }}
                                className="glass-card group p-6 flex items-center justify-between border-white/5 hover:border-indigo-500/20 hover:bg-white/5 transition-all duration-300"
                            >
                                <div className="flex items-center gap-6">
                                    <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center group-hover:bg-indigo-600/10 transition-colors">
                                        <Utensils className="w-6 h-6 text-slate-500 group-hover:text-indigo-400 transition-colors" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-white mb-1">{restaurant.name}</h3>
                                        <div className="flex items-center gap-3">
                                            <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-indigo-500/10 border border-indigo-500/20">
                                                <Globe className="w-3 h-3 text-indigo-400" />
                                                <span className="text-[10px] font-black text-indigo-300 uppercase tracking-widest">{restaurant.country}</span>
                                            </div>
                                            <span className="text-[10px] font-bold text-slate-600 uppercase tracking-widest leading-none">ID: {restaurant.id}</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4">
                                    <Link
                                        href={`/admin/restaurants/${restaurant.id}/menu`}
                                        className="flex items-center gap-2 px-5 py-3 rounded-xl bg-white/5 text-slate-400 font-bold text-[10px] uppercase tracking-widest hover:bg-white/10 hover:text-white transition-all group/btn"
                                    >
                                        Edit Menu
                                        <ChevronRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                                    </Link>
                                    <button
                                        onClick={() => {
                                            if (confirm(`Decommission ${restaurant.name}?`)) {
                                                deleteRestaurant({ variables: { id: restaurant.id } });
                                            }
                                        }}
                                        className="p-3 rounded-xl bg-rose-500/5 text-rose-500 hover:bg-rose-500 hover:text-white transition-all opacity-0 group-hover:opacity-100"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            </div>

            {/* Commission Modal */}
            <AnimatePresence>
                {isModalOpen && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center px-6">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsModalOpen(false)}
                            className="absolute inset-0 bg-[#0b1120]/80 backdrop-blur-xl"
                        />
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            className="relative w-full max-w-md glass-card p-10 border-white/10 shadow-2xl"
                        >
                            <button
                                onClick={() => setIsModalOpen(false)}
                                className="absolute top-6 right-6 text-slate-500 hover:text-white transition-colors"
                            >
                                <X className="w-6 h-6" />
                            </button>

                            <h2 className="text-3xl font-black text-white mb-8 italic uppercase tracking-tight">Commission<br />New Unit</h2>

                            <form onSubmit={(e) => {
                                e.preventDefault();
                                createRestaurant({ variables: { name, country } });
                            }} className="space-y-6">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-indigo-400 uppercase tracking-widest ml-2">Restaurant Name</label>
                                    <input
                                        type="text"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        placeholder="e.g. Neo Tokyo Dining"
                                        required
                                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white font-bold placeholder:text-slate-600 outline-none focus:border-indigo-500 transition-all"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-indigo-400 uppercase tracking-widest ml-2">Operating Zone (Country)</label>
                                    <select
                                        value={country}
                                        onChange={(e) => setCountry(e.target.value)}
                                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white font-bold outline-none focus:border-indigo-500 transition-all appearance-none"
                                    >
                                        <option value="INDIA">INDIA</option>
                                        <option value="USA">USA</option>
                                        <option value="UK">UK</option>
                                        <option value="UAE">UAE</option>
                                    </select>
                                </div>

                                <button
                                    type="submit"
                                    disabled={creating}
                                    className="w-full h-16 bg-indigo-600 text-white rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-gradient-premium transition-all shadow-xl shadow-indigo-600/20 disabled:opacity-50"
                                >
                                    {creating ? <Loader2 className="w-6 h-6 animate-spin mx-auto text-white" /> : "Authorize Deployment"}
                                </button>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </main>
    );
}
