"use client";

import { useQuery, useMutation } from "@apollo/client";
import { GET_RESTAURANT_MENU } from "@/graphql/queries";
import { CREATE_ORDER, ADD_ITEM_TO_ORDER } from "@/graphql/mutations";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ShoppingBag, Plus, Star, Clock, Info, Utensils } from "lucide-react";

interface MenuItem {
    id: number;
    name: string;
    price: number;
}

const container = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.05
        }
    }
};

const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    show: { opacity: 1, x: 0 }
};

export default function RestaurantMenuPage() {
    const params = useParams();
    const router = useRouter();
    const restaurantId = parseInt(params.id as string);

    const { loading, error, data } = useQuery(GET_RESTAURANT_MENU, {
        variables: { restaurantId },
        skip: isNaN(restaurantId),
    });

    const [createOrder] = useMutation(CREATE_ORDER);
    const [addItem] = useMutation(ADD_ITEM_TO_ORDER);

    const handleAddToCart = async (item: MenuItem) => {
        try {
            let orderId = localStorage.getItem("orderId");
            const cartRestaurantId = localStorage.getItem("cartRestaurantId");

            if (!orderId || cartRestaurantId !== restaurantId.toString()) {
                const { data: orderData } = await createOrder({
                    variables: {
                        input: {
                            restaurantId,
                            amount: 0,
                        },
                    },
                });
                orderId = orderData.createOrder.id.toString();
                localStorage.setItem("orderId", orderId as string);
                localStorage.setItem("cartRestaurantId", restaurantId.toString());
            }

            await addItem({
                variables: {
                    input: {
                        orderId: parseInt(orderId!),
                        menuItemId: item.id,
                        quantity: 1,
                    },
                },
            });

            router.push("/cart");
        } catch (err) {
            console.error("Error adding to cart:", err);
            alert("Failed to add item to cart. Please try again.");
        }
    };

    if (isNaN(restaurantId)) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-[#0b1120]">
                <div className="text-xl font-semibold text-rose-500">Invalid Restaurant ID</div>
            </div>
        );
    }

    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-[#0b1120]">
                <div className="flex flex-col items-center gap-4">
                    <div className="w-12 h-12 border-4 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin" />
                    <div className="text-indigo-400 font-medium animate-pulse">Preparing Menu...</div>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-[#0b1120] p-4">
                <div className="max-w-md w-full glass-card p-12 text-center">
                    <div className="w-16 h-16 bg-rose-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
                        <Info className="w-8 h-8 text-rose-500" />
                    </div>
                    <h2 className="text-2xl font-bold text-white mb-2">Failed to load menu</h2>
                    <p className="text-slate-400 mb-8">{error.message}</p>
                    <Link href="/restaurants" className="inline-flex items-center text-indigo-400 font-bold hover:text-indigo-300">
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Back to Curation
                    </Link>
                </div>
            </div>
        );
    }

    const menuItems: MenuItem[] = data?.restaurantMenu || [];

    return (
        <div className="min-h-screen bg-[#0b1120] pb-24">
            {/* Header / Hero Section */}
            <div className="relative h-[40vh] w-full overflow-hidden bg-gradient-premium pt-20">
                <div className="absolute inset-0 bg-[#0b1120]/60 backdrop-blur-sm" />
                <div className="relative z-10 max-w-7xl mx-auto px-4 h-full flex flex-col justify-between py-4">
                    <Link href="/restaurants" className="self-start p-2 glass rounded-full hover:bg-white/10 transition-colors">
                        <ArrowLeft className="w-6 h-6 text-white" />
                    </Link>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="space-y-4 pb-4"
                    >
                        <div className="flex items-center gap-2 text-rose-400 text-xs font-black uppercase tracking-[0.2em]">
                            <Star className="w-4 h-4 fill-rose-500" />
                            Premier Kitchen
                        </div>
                        <h1 className="text-5xl font-black text-white tracking-tighter">Selection</h1>
                        <div className="flex items-center gap-6 text-slate-300 text-sm font-medium">
                            <div className="flex items-center gap-2">
                                <Clock className="w-4 h-4 text-indigo-400" />
                                25-35 min
                            </div>
                            <div className="flex items-center gap-2">
                                <ShoppingBag className="w-4 h-4 text-rose-400" />
                                Premium Delivery
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>

            <main className="max-w-4xl mx-auto px-4 -mt-8 relative z-20">
                <AnimatePresence>
                    {menuItems.length === 0 ? (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="bg-[#151c2c] rounded-3xl p-16 text-center border border-white/5"
                        >
                            <Utensils className="w-12 h-12 text-slate-700 mx-auto mb-6" />
                            <h3 className="text-xl font-bold text-white mb-2">Chef's Break</h3>
                            <p className="text-slate-500">The kitchen is currently refining its menu. Please check back shortly.</p>
                        </motion.div>
                    ) : (
                        <motion.div
                            variants={container}
                            initial="hidden"
                            animate="show"
                            className="space-y-4"
                        >
                            <div className="glass px-8 py-6 rounded-3xl border border-white/5 flex items-center justify-between mb-8">
                                <h2 className="text-xl font-bold text-white">Carte du Jour</h2>
                                <span className="text-sm font-bold text-indigo-400">{menuItems.length} Options</span>
                            </div>

                            {menuItems.map((item) => (
                                <motion.div
                                    key={item.id}
                                    variants={itemVariants}
                                    className="group p-6 glass-card flex items-center justify-between hover:border-indigo-500/30 hover:bg-white/[0.07]"
                                >
                                    <div className="flex-1">
                                        <h3 className="text-xl font-bold text-white group-hover:text-indigo-400 transition-colors mb-2">
                                            {item.name}
                                        </h3>
                                        <div className="flex items-baseline gap-1">
                                            <span className="text-rose-500 text-sm font-black">$</span>
                                            <span className="text-2xl font-black text-white">{item.price.toFixed(2)}</span>
                                        </div>
                                    </div>

                                    <button
                                        onClick={() => handleAddToCart(item)}
                                        className="relative w-14 h-14 rounded-2xl bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-600/20 group-hover:bg-gradient-premium transition-all active:scale-95 overflow-hidden"
                                    >
                                        <Plus className="w-6 h-6 text-white" />
                                    </button>
                                </motion.div>
                            ))}
                        </motion.div>
                    )}
                </AnimatePresence>

                <div className="mt-12 text-center">
                    <p className="text-xs text-slate-500 font-bold uppercase tracking-widest opacity-50">
                        Expertly curated • Premium delivery guaranteed
                    </p>
                </div>
            </main>

            {/* Sticky Floating Action Button (Optional logic could go here for current cart summary) */}
            <motion.div
                initial={{ opacity: 0, y: 100 }}
                animate={{ opacity: 1, y: 0 }}
                className="fixed bottom-8 right-8 z-40"
            >
                <Link href="/cart" className="w-16 h-16 glass rounded-full flex items-center justify-center border border-white/20 shadow-2xl transition-all hover:scale-110 active:scale-90 group bg-indigo-600">
                    <ShoppingBag className="w-6 h-6 text-white group-hover:scale-110 transition-transform" />
                </Link>
            </motion.div>
        </div>
    );
}
