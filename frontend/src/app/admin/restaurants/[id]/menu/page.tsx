"use client";

import { useQuery, useMutation } from "@apollo/client";
import { GET_RESTAURANT_MENU } from "@/graphql/queries";
import { CREATE_MENU_ITEM, DELETE_MENU_ITEM } from "@/graphql/mutations";
import { useParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
    Utensils,
    Plus,
    Trash2,
    DollarSign,
    Loader2,
    AlertCircle,
    X,
    ArrowLeft
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function AdminRestaurantMenu() {
    const params = useParams();
    const restaurantId = parseInt(params.id as string);

    const { data, loading, error, refetch } = useQuery(GET_RESTAURANT_MENU, {
        variables: { restaurantId }
    });

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [name, setName] = useState("");
    const [price, setPrice] = useState("");

    const [createMenuItem, { loading: creating }] = useMutation(CREATE_MENU_ITEM, {
        onCompleted: () => {
            setIsModalOpen(false);
            setName("");
            setPrice("");
            refetch();
        }
    });

    const [deleteMenuItem] = useMutation(DELETE_MENU_ITEM, {
        onCompleted: () => refetch()
    });

    if (loading) return (
        <div className="min-h-screen pt-32 flex items-center justify-center bg-[#0b1120]">
            <Loader2 className="w-12 h-12 text-indigo-600 animate-spin" />
        </div>
    );

    return (
        <main className="min-h-screen pt-32 pb-20 px-6 bg-[#0b1120]">
            <div className="max-w-4xl mx-auto">
                <Link
                    href="/admin/restaurants"
                    className="inline-flex items-center gap-2 text-slate-500 hover:text-indigo-400 font-bold text-[10px] uppercase tracking-widest mb-8 transition-colors"
                >
                    <ArrowLeft className="w-4 h-4" />
                    Back to Fleet
                </Link>

                <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
                    <div>
                        <h1 className="text-4xl font-black text-white tracking-tight italic uppercase text-glow">
                            Menu<span className="text-indigo-500">Forge</span>
                        </h1>
                        <p className="text-slate-500 text-sm font-medium uppercase tracking-[0.2em] mt-2">Inventory Control: Restaurant #{restaurantId}</p>
                    </div>
                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="flex items-center gap-3 px-8 py-4 bg-indigo-600 text-white rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-gradient-premium transition-all shadow-2xl shadow-indigo-600/20 active:scale-95"
                    >
                        <Plus className="w-5 h-5" />
                        Add New Dish
                    </button>
                </header>

                <div className="grid grid-cols-1 gap-4">
                    <AnimatePresence>
                        {data?.restaurantMenu.map((item: any, i: number) => (
                            <motion.div
                                key={item.id}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, x: 20 }}
                                transition={{ delay: i * 0.05 }}
                                className="glass-card group p-6 flex items-center justify-between border-white/5 hover:border-indigo-500/20 transition-all"
                            >
                                <div className="flex items-center gap-6">
                                    <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center">
                                        <Utensils className="w-5 h-5 text-slate-500 group-hover:text-indigo-400 transition-colors" />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-bold text-white mb-1">{item.name}</h3>
                                        <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-emerald-500/10 border border-emerald-500/20">
                                            <span className="text-[10px] font-black text-emerald-400 tracking-widest">${item.price.toFixed(2)}</span>
                                        </div>
                                    </div>
                                </div>

                                <button
                                    onClick={() => {
                                        if (confirm(`Remove ${item.name}?`)) {
                                            deleteMenuItem({ variables: { id: item.id } });
                                        }
                                    }}
                                    className="p-3 rounded-xl bg-rose-500/5 text-rose-500 hover:bg-rose-500 hover:text-white transition-all opacity-0 group-hover:opacity-100"
                                >
                                    <Trash2 className="w-4 h-4" />
                                </button>
                            </motion.div>
                        ))}
                    </AnimatePresence>

                    {data?.restaurantMenu.length === 0 && (
                        <div className="text-center py-20 bg-white/5 rounded-[2rem] border border-dashed border-white/10">
                            <Utensils className="w-12 h-12 text-slate-700 mx-auto mb-4" />
                            <p className="text-slate-500 font-bold uppercase tracking-widest text-[10px]">No dishes found in forge.</p>
                        </div>
                    )}
                </div>
            </div>

            {/* Item Modal */}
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

                            <h2 className="text-3xl font-black text-white mb-8 italic uppercase tracking-tight text-glow">Forge<br />New Dish</h2>

                            <form onSubmit={(e) => {
                                e.preventDefault();
                                createMenuItem({
                                    variables: {
                                        name,
                                        price: parseFloat(price),
                                        restaurantId
                                    }
                                });
                            }} className="space-y-6">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-indigo-400 uppercase tracking-widest ml-2">Dish Name</label>
                                    <input
                                        type="text"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        placeholder="e.g. Cyber Roll Special"
                                        required
                                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white font-bold placeholder:text-slate-600 outline-none focus:border-indigo-500 transition-all"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-indigo-400 uppercase tracking-widest ml-2">Premium Price ($)</label>
                                    <div className="relative">
                                        <DollarSign className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                                        <input
                                            type="number"
                                            step="0.01"
                                            value={price}
                                            onChange={(e) => setPrice(e.target.value)}
                                            placeholder="24.99"
                                            required
                                            className="w-full bg-white/5 border border-white/10 rounded-2xl pl-12 pr-6 py-4 text-white font-bold placeholder:text-slate-600 outline-none focus:border-indigo-500 transition-all"
                                        />
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    disabled={creating}
                                    className="w-full h-16 bg-indigo-600 text-white rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-gradient-premium transition-all shadow-xl shadow-indigo-600/20 disabled:opacity-50"
                                >
                                    {creating ? <Loader2 className="w-6 h-6 animate-spin mx-auto text-white" /> : "Forging Item"}
                                </button>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </main>
    );
}
