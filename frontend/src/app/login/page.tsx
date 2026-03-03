"use client";

import { useState } from "react";
import { useMutation } from "@apollo/client";
import { useRouter } from "next/navigation";
import { LOGIN_MUTATION } from "@/graphql/mutations";
import { motion, AnimatePresence } from "framer-motion";
import { User, ShieldCheck, Zap, ArrowRight, Loader2, Mail, Lock, AlertCircle } from "lucide-react";
import Link from "next/link";

export default function LoginPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const router = useRouter();

    const [login, { loading }] = useMutation(LOGIN_MUTATION, {
        onCompleted: (data) => {
            if (data.login) {
                localStorage.setItem("user", JSON.stringify(data.login));
                router.push("/restaurants");
            } else {
                setError("Vault access denied: Invalid credentials");
            }
        },
        onError: (err) => {
            setError(err.message || "An error occurred during authentication");
        },
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setError("");

        if (!email || !password) {
            setError("Please provide complete credentials");
            return;
        }

        login({
            variables: {
                email,
                password
            }
        });
    };

    return (
        <div className="relative min-h-screen flex items-center justify-center bg-[#0b1120] px-4 overflow-hidden">
            {/* Background elements */}
            <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-indigo-600/10 blur-[120px] rounded-full" />
            <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-rose-500/10 blur-[120px] rounded-full" />

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="relative z-10 w-full max-w-md"
            >
                <div className="text-center mb-10">
                    <motion.div
                        initial={{ y: -20 }}
                        animate={{ y: 0 }}
                        className="inline-flex items-center justify-center w-20 h-20 bg-indigo-600 rounded-[2rem] shadow-2xl shadow-indigo-600/30 mb-6"
                    >
                        <ShieldCheck className="w-10 h-10 text-white" />
                    </motion.div>
                    <h1 className="text-4xl font-black text-white tracking-tight italic uppercase text-glow">
                        SLOOZE<span className="text-indigo-500">FOOD</span>
                    </h1>
                    <p className="text-slate-500 mt-2 font-medium tracking-widest uppercase text-[10px]">Platform Access Portal</p>
                </div>

                <div className="glass-card p-10 border-white/5 shadow-[0_32px_64px_-32px_rgba(0,0,0,0.8)] overflow-hidden relative">
                    {/* Decorative glow */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 blur-3xl -translate-y-1/2 translate-x-1/2" />

                    <div className="mb-10 relative">
                        <h2 className="text-2xl font-bold text-white mb-2">Customer Signup</h2>
                        <div className="w-12 h-1 bg-indigo-500 rounded-full mb-3" />
                        <p className="text-[11px] text-slate-500 font-medium uppercase tracking-wider">Authentication required for vault entry.</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-indigo-400 uppercase tracking-[0.2em] ml-2">Email Address</label>
                            <div className="relative group">
                                <div className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-indigo-400 transition-colors">
                                    <Mail className="w-4 h-4" />
                                </div>
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="your@email.com"
                                    required
                                    className="block w-full rounded-2xl border border-white/10 bg-white/5 pl-14 pr-6 py-4 text-white font-bold placeholder:text-slate-600 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all outline-none text-sm"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-indigo-400 uppercase tracking-[0.2em] ml-2">Secure Password</label>
                            <div className="relative group">
                                <div className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-indigo-400 transition-colors">
                                    <Lock className="w-4 h-4" />
                                </div>
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="••••••••"
                                    required
                                    className="block w-full rounded-2xl border border-white/10 bg-white/5 pl-14 pr-6 py-4 text-white font-bold placeholder:text-slate-600 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all outline-none text-sm"
                                />
                            </div>
                        </div>

                        <AnimatePresence>
                            {error && (
                                <motion.div
                                    initial={{ opacity: 0, height: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, height: 'auto', scale: 1 }}
                                    exit={{ opacity: 0, height: 0, scale: 0.95 }}
                                    className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-500 text-[10px] font-black uppercase tracking-widest text-center flex items-center justify-center gap-2"
                                >
                                    <AlertCircle className="w-4 h-4" />
                                    {error}
                                </motion.div>
                            )}
                        </AnimatePresence>

                        <button
                            type="submit"
                            disabled={loading}
                            className="group flex items-center justify-center gap-3 w-full bg-indigo-600 text-white rounded-2xl py-5 font-black text-lg transition-all hover:bg-gradient-premium shadow-2xl shadow-indigo-600/20 disabled:opacity-50 active:scale-95"
                        >
                            {loading ? (
                                <Loader2 className="w-6 h-6 animate-spin" />
                            ) : (
                                <>
                                    Confirm Access
                                    <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                                </>
                            )}
                        </button>
                    </form>

                    <div className="mt-12 pt-8 border-t border-white/5">
                        <div className="grid grid-cols-3 gap-4">
                            {[
                                { label: 'Secure', icon: ShieldCheck },
                                { label: 'Fast', icon: Zap },
                                { label: 'Direct', icon: ArrowRight }
                            ].map((item, i) => (
                                <div key={i} className="text-center group/icon">
                                    <item.icon className="w-5 h-5 text-slate-700 mx-auto mb-2 group-hover/icon:text-indigo-500 transition-colors" />
                                    <span className="text-[8px] font-black text-slate-600 uppercase tracking-[0.2em]">{item.label}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="mt-10 text-center flex items-center justify-center gap-8">
                    <Link href="/" className="text-[10px] font-black text-slate-600 hover:text-indigo-400 transition-colors uppercase tracking-widest flex items-center gap-2">
                        Back to Landing
                    </Link>
                    <div className="w-1 h-1 bg-slate-800 rounded-full" />
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                        v2.0 AUTH
                    </span>
                </div>
            </motion.div>
        </div>
    );
}
