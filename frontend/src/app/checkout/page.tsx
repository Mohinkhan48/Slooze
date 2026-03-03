"use client";

import { useQuery, useMutation } from "@apollo/client";
import { GET_ORDER, GET_PAYMENT_METHODS } from "@/graphql/queries";
import { CHECKOUT_ORDER } from "@/graphql/mutations";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, CreditCard, ShieldCheck, CheckCircle, Info, ChevronRight, Lock } from "lucide-react";

export default function CheckoutPage() {
    const router = useRouter();
    const [orderId, setOrderId] = useState<string | null>(null);
    const [selectedPaymentMethodId, setSelectedPaymentMethodId] = useState<string>("");

    useEffect(() => {
        setOrderId(localStorage.getItem("orderId"));
    }, []);

    const { loading: orderLoading, error: orderError, data: orderData } = useQuery(GET_ORDER, {
        variables: { id: parseInt(orderId || "0") },
        skip: !orderId,
    });

    const { loading: paymentLoading, error: paymentError, data: paymentData } = useQuery(GET_PAYMENT_METHODS);

    const [checkoutOrder, { loading: checkoutLoading }] = useMutation(CHECKOUT_ORDER);

    const handleCheckout = async () => {
        if (!orderId || !selectedPaymentMethodId) {
            alert("Please select a payment method.");
            return;
        }

        try {
            await checkoutOrder({
                variables: {
                    orderId: parseInt(orderId),
                },
            });

            localStorage.removeItem("orderId");
            localStorage.removeItem("cartRestaurantId");
            router.push("/checkout/success");
        } catch (err) {
            console.error("Checkout failed:", err);
            alert("Checkout failed. Please try again.");
        }
    };

    if (orderLoading || paymentLoading) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-[#0b1120]">
                <div className="flex flex-col items-center gap-4">
                    <div className="w-12 h-12 border-4 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin" />
                    <div className="text-indigo-400 font-medium animate-pulse">Securing Transaction...</div>
                </div>
            </div>
        );
    }

    if (orderError || paymentError) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-[#0b1120] p-4">
                <div className="glass-card p-12 text-center max-w-md w-full">
                    <div className="text-rose-500 mb-6">Security Exception</div>
                    <p className="text-slate-400 mb-8">{orderError?.message || paymentError?.message}</p>
                    <Link href="/cart" className="text-indigo-400 font-bold hover:underline">Return to Bag</Link>
                </div>
            </div>
        );
    }

    const order = orderData?.order;
    const paymentMethods = paymentData?.paymentMethods || [];

    if (!order) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-[#0b1120]">
                <div className="text-center p-12 glass-card max-w-sm w-full mx-4">
                    <h2 className="text-2xl font-bold text-white mb-4">No active order found</h2>
                    <Link href="/restaurants" className="block w-full bg-indigo-600 text-white rounded-2xl py-4 font-bold">Browse Menu</Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#0b1120] pb-24">
            <div className="sticky top-0 z-30 glass border-b border-white/5 py-6">
                <div className="max-w-4xl mx-auto px-4 flex items-center justify-between">
                    <Link href="/cart" className="p-2 hover:bg-white/5 rounded-full transition-colors">
                        <ArrowLeft className="w-6 h-6 text-slate-400" />
                    </Link>
                    <div className="flex flex-col items-center">
                        <h1 className="text-xl font-black text-white tracking-widest uppercase">Secure Checkout</h1>
                        <div className="flex items-center gap-1 text-[10px] text-emerald-500 font-bold uppercase tracking-tighter">
                            <Lock className="w-3 h-3" />
                            End-to-End Encrypted
                        </div>
                    </div>
                    <div className="w-10" />
                </div>
            </div>

            <main className="max-w-4xl mx-auto px-4 mt-12">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                    {/* Left Column: Summary & Security */}
                    <div className="lg:col-span-12 space-y-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {/* Order Details */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="glass-card p-8 border-white/5 h-full"
                            >
                                <h2 className="text-xs font-black text-indigo-400 uppercase tracking-[0.2em] mb-6">Reservation Details</h2>
                                <div className="space-y-4">
                                    {order.items.map((item: any) => (
                                        <div key={item.id} className="flex justify-between items-center py-2">
                                            <div>
                                                <p className="text-white font-bold">{item.menuItem.name}</p>
                                                <p className="text-xs text-slate-500 font-medium">Quantity: {item.quantity}</p>
                                            </div>
                                            <span className="font-bold text-slate-300">${item.subtotal.toFixed(2)}</span>
                                        </div>
                                    ))}
                                    <div className="pt-6 mt-6 border-t border-white/5">
                                        <div className="flex justify-between items-center">
                                            <span className="text-xs font-black text-slate-500 uppercase tracking-widest">Grand Total</span>
                                            <span className="text-3xl font-black text-white tracking-tighter">${order.amount.toFixed(2)}</span>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>

                            {/* Payment Selector */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 }}
                                className="glass-card p-8 border-indigo-500/20 shadow-[0_32px_64px_-16px_rgba(79,70,229,0.2)] h-full flex flex-col"
                            >
                                <h2 className="text-xs font-black text-rose-400 uppercase tracking-[0.2em] mb-6">Payment Method</h2>
                                <div className="space-y-4 flex-1">
                                    <div className="relative group">
                                        <select
                                            id="paymentMethod"
                                            value={selectedPaymentMethodId}
                                            onChange={(e) => setSelectedPaymentMethodId(e.target.value)}
                                            className="block w-full appearance-none rounded-2xl border border-white/10 bg-white/5 px-6 py-4 text-white font-bold focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20 transition-all cursor-pointer"
                                        >
                                            <option value="" disabled className="bg-[#151c2c]">Select your preference...</option>
                                            {paymentMethods.map((pm: any) => (
                                                <option key={pm.id} value={pm.id} className="bg-[#151c2c] text-white py-4 font-bold">
                                                    {pm.name} • {pm.type}
                                                </option>
                                            ))}
                                        </select>
                                        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-indigo-400">
                                            <ChevronRight className="h-5 w-5 rotate-90" />
                                        </div>
                                    </div>

                                    {paymentMethods.length === 0 ? (
                                        <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center gap-3">
                                            <Info className="w-5 h-5 text-amber-500" />
                                            <p className="text-xs text-amber-500 font-bold uppercase tracking-tighter">Gateway Unavailable</p>
                                        </div>
                                    ) : (
                                        <div className="space-y-4 opacity-0 animate-in fade-in slide-in-from-top-2 duration-500 fill-mode-forwards" style={{ animationDelay: '0.4s' }}>
                                            <div className="flex items-center gap-3 p-4 rounded-2xl bg-white/5 border border-white/5">
                                                <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                                                    <CheckCircle className="w-4 h-4 text-emerald-500" />
                                                </div>
                                                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tight">
                                                    Instant Confirmation • No Surcharges
                                                </p>
                                            </div>
                                        </div>
                                    )}
                                </div>

                                <button
                                    onClick={handleCheckout}
                                    disabled={checkoutLoading || !selectedPaymentMethodId}
                                    className={`mt-10 group flex items-center justify-center gap-3 w-full rounded-[1.5rem] py-6 font-black text-xl transition-all shadow-2xl relative overflow-hidden ${checkoutLoading || !selectedPaymentMethodId
                                        ? "bg-slate-800 text-slate-600 cursor-not-allowed border border-white/5"
                                        : "bg-indigo-600 text-white hover:bg-gradient-premium hover:-translate-y-1 active:scale-[0.98] shadow-indigo-600/30"
                                        }`}
                                >
                                    {checkoutLoading ? (
                                        <div className="flex items-center gap-3">
                                            <div className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full animate-spin" />
                                            <span>Processing...</span>
                                        </div>
                                    ) : (
                                        <>
                                            Pay Securely Now
                                            <ShieldCheck className="w-6 h-6 group-hover:scale-110 transition-transform" />
                                        </>
                                    )}
                                </button>
                            </motion.div>
                        </div>

                        {/* Security Footer Card */}
                        <div className="p-10 glass border border-white/10 rounded-[2.5rem] flex flex-col md:flex-row items-center justify-between gap-8 mt-12 bg-white/[0.02]">
                            <div className="flex items-center gap-8">
                                <div className="w-20 h-20 rounded-3xl bg-white/5 border border-white/10 flex items-center justify-center">
                                    <CreditCard className="w-10 h-10 text-indigo-400" />
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-white mb-2 tracking-tight">White-Glove Security</h3>
                                    <p className="text-sm text-slate-500 max-w-sm leading-relaxed font-light">
                                        Your payment information is processed through an encrypted high-velocity vault. We never store raw credit card credentials on our servers.
                                    </p>
                                </div>
                            </div>
                            <div className="flex flex-wrap justify-center gap-4">
                                {['VISA', 'MC', 'AMEX', 'DISC'].map((brand) => (
                                    <div key={brand} className="px-4 py-2 glass rounded-lg border border-white/5 text-[10px] font-black text-slate-500 tracking-[0.2em]">
                                        {brand}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
