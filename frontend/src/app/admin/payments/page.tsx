"use client";

import { useQuery, useMutation } from "@apollo/client";
import { GET_PAYMENT_METHODS } from "@/graphql/queries";
import { ADD_PAYMENT_METHOD } from "@/graphql/mutations";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CreditCard, Plus, ShieldAlert, ArrowLeft, Loader2, Wallet, PlusCircle, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function AdminPaymentsPage() {
    const router = useRouter();
    const [user, setUser] = useState<any>(null);
    const [name, setName] = useState("");
    const [type, setType] = useState("CREDIT_CARD");
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        const userString = localStorage.getItem("user");
        if (userString) {
            const parsedUser = JSON.parse(userString);
            setUser(parsedUser);
            if (parsedUser.role !== "ADMIN") {
                router.push("/restaurants");
            }
        } else {
            router.push("/login");
        }
    }, [router]);

    const { loading, error, data, refetch } = useQuery(GET_PAYMENT_METHODS);
    const [addPaymentMethod] = useMutation(ADD_PAYMENT_METHOD);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!name) return;

        setIsSubmitting(true);
        try {
            await addPaymentMethod({
                variables: {
                    input: { name, type }
                }
            });
            setName("");
            refetch();
        } catch (err) {
            console.error("Failed to add payment method:", err);
            alert("Failed to add payment method.");
        } finally {
            setIsSubmitting(false);
        }
    };

    if (!user || user.role !== "ADMIN") return null;

    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-[#0b1120]">
                <Loader2 className="w-12 h-12 text-indigo-500 animate-spin" />
            </div>
        );
    }

    const methods = data?.paymentMethods || [];

    return (
        <div className="min-h-screen bg-[#0b1120] pb-24">
            <div className="sticky top-0 z-30 glass border-b border-white/5 py-6">
                <div className="max-w-6xl mx-auto px-4 flex items-center justify-between">
                    <Link href="/restaurants" className="p-2 hover:bg-white/5 rounded-full transition-colors group">
                        <ArrowLeft className="w-6 h-6 text-slate-400 group-hover:text-white" />
                    </Link>
                    <div className="flex flex-col items-center">
                        <h1 className="text-2xl font-black text-white tracking-widest uppercase italic">Vault Administration</h1>
                        <div className="flex items-center gap-1 text-[10px] text-emerald-500 font-bold uppercase tracking-tighter">
                            <PlusCircle className="w-3 h-3" />
                            Admin Exclusive Access
                        </div>
                    </div>
                    <div className="w-10" />
                </div>
            </div>

            <main className="max-w-6xl mx-auto px-4 mt-16 grid grid-cols-1 lg:grid-cols-12 gap-12">
                {/* Left: Form */}
                <div className="lg:col-span-5">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="glass-card p-10 border-indigo-500/20 shadow-[0_32px_64px_-32px_rgba(79,70,229,0.3)]"
                    >
                        <h2 className="text-xl font-bold text-white mb-2 flex items-center gap-3">
                            Provision Method
                        </h2>
                        <p className="text-slate-500 text-sm mb-10 font-medium">Add a new secure payment gateway to the platform.</p>

                        <form onSubmit={handleSubmit} className="space-y-8">
                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-indigo-400 uppercase tracking-[0.2em] ml-2">Gateway Name</label>
                                <input
                                    type="text"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    placeholder="e.g. Imperial Black Card"
                                    className="block w-full rounded-2xl border border-white/10 bg-white/5 px-6 py-4 text-white font-bold focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all outline-none"
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-indigo-400 uppercase tracking-[0.2em] ml-2">Method Classification</label>
                                <select
                                    value={type}
                                    onChange={(e) => setType(e.target.value)}
                                    className="block w-full appearance-none rounded-2xl border border-white/10 bg-white/5 px-6 py-4 text-white font-bold focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all outline-none cursor-pointer"
                                >
                                    <option value="CREDIT_CARD" className="bg-[#151c2c]">Credit / Debit Card</option>
                                    <option value="WALLET" className="bg-[#151c2c]">Digital Wallet (Apple/Google)</option>
                                    <option value="BANK_TRANSFER" className="bg-[#151c2c]">Direct Bank Protocol</option>
                                </select>
                            </div>

                            <button
                                type="submit"
                                disabled={isSubmitting || !name}
                                className="group flex items-center justify-center gap-3 w-full bg-indigo-600 text-white rounded-2xl py-6 font-black text-lg transition-all hover:bg-gradient-premium shadow-2xl shadow-indigo-600/20 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {isSubmitting ? <Loader2 className="w-6 h-6 animate-spin" /> : <>Activate Gateway <Plus className="w-6 h-6" /></>}
                            </button>
                        </form>
                    </motion.div>
                </div>

                {/* Right: List */}
                <div className="lg:col-span-7 space-y-6">
                    <h2 className="text-xs font-black text-slate-500 uppercase tracking-[0.3em] mb-4 flex items-center gap-4">
                        Active Gateways
                        <div className="flex-1 h-px bg-white/5" />
                    </h2>

                    <div className="grid grid-cols-1 gap-4">
                        <AnimatePresence>
                            {methods.map((method: any, index: number) => (
                                <motion.div
                                    key={method.id}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.05 }}
                                    className="p-6 glass border border-white/5 rounded-3xl flex items-center justify-between group hover:bg-white/[0.04] transition-colors"
                                >
                                    <div className="flex items-center gap-6">
                                        <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10">
                                            {method.type === 'CREDIT_CARD' ? <CreditCard className="w-6 h-6 text-indigo-400" /> : <Wallet className="w-6 h-6 text-emerald-400" />}
                                        </div>
                                        <div>
                                            <h3 className="text-lg font-bold text-white group-hover:text-indigo-400 transition-colors uppercase tracking-tight">{method.name}</h3>
                                            <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{method.type}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <div className="px-3 py-1 bg-emerald-500/10 rounded-full border border-emerald-500/20 flex items-center gap-2">
                                            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                                            <span className="text-[10px] font-black text-emerald-500 uppercase">Operational</span>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>

                    <div className="mt-12 p-8 glass border-white/5 rounded-[2rem] bg-indigo-500/[0.02]">
                        <div className="flex items-center gap-4 mb-4">
                            <CheckCircle2 className="w-6 h-6 text-indigo-500" />
                            <h4 className="text-white font-bold">Admin Audit Protocol</h4>
                        </div>
                        <p className="text-sm text-slate-500 leading-relaxed font-light">
                            All payment method modifications are logged within the secure vault audit trail. Ensure name accuracy before activation as gateways are linked directly to high-velocity transaction kernels.
                        </p>
                    </div>
                </div>
            </main>
        </div>
    );
}
