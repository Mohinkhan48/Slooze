"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ShoppingBag, Package, ShieldCheck, LogOut, Utensils, LayoutDashboard } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export default function Navbar() {
    const pathname = usePathname();
    const router = useRouter();
    const [user, setUser] = useState<any>(null);

    useEffect(() => {
        const userString = localStorage.getItem("user");
        if (userString) {
            setUser(JSON.parse(userString));
        }
    }, [pathname]);

    const handleLogout = () => {
        localStorage.removeItem("user");
        localStorage.removeItem("orderId");
        localStorage.removeItem("cartRestaurantId");
        setUser(null);
        router.push("/login");
    };

    if (pathname === "/login") return null;

    const navItems = [
        { name: "Explore", href: "/restaurants", icon: Utensils },
        { name: "My Cart", href: "/cart", icon: ShoppingBag },
        { name: "Orders", href: "/orders", icon: Package },
    ];

    if (user?.role === "ADMIN") {
        navItems.push({ name: "Admin Dashboard", href: "/admin", icon: ShieldCheck });
    }

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 px-4 py-4 pointer-events-none">
            <div className="max-w-5xl mx-auto flex items-center justify-between pointer-events-auto">
                {/* Logo Section */}
                <Link href="/restaurants" className="flex items-center gap-3 group">
                    <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-600/20 group-hover:scale-110 transition-transform">
                        <Utensils className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-xl font-black text-white tracking-tighter hidden sm:block">
                        SLOOZE<span className="text-indigo-500">FOOD</span>
                    </span>
                </Link>

                {/* Center Links */}
                <div className="flex items-center gap-1 p-1 bg-black/40 backdrop-blur-2xl border border-white/5 rounded-2xl shadow-2xl">
                    {navItems.map((item) => {
                        const isActive = pathname === item.href;
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={cn(
                                    "relative px-4 py-2 rounded-xl flex items-center gap-2 transition-all duration-300 group",
                                    isActive ? "text-white" : "text-slate-400 hover:text-white hover:bg-white/5"
                                )}
                            >
                                {isActive && (
                                    <motion.div
                                        layoutId="nav-glow"
                                        className="absolute inset-0 bg-indigo-600/10 rounded-xl border border-indigo-500/20"
                                        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                    />
                                )}
                                <item.icon className={cn("w-4 h-4", isActive ? "text-indigo-400" : "text-slate-500 group-hover:text-slate-300")} />
                                <span className="text-[10px] font-black uppercase tracking-widest hidden md:block">
                                    {isActive ? item.name : ""}
                                </span>
                                {isActive && (
                                    <motion.div
                                        layoutId="nav-dot"
                                        className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-indigo-500 rounded-full"
                                    />
                                )}
                            </Link>
                        );
                    })}
                </div>

                {/* Auth/Profile Section */}
                <div className="flex items-center gap-4">
                    {user ? (
                        <div className="flex items-center gap-4">
                            <div className="flex flex-col items-end hidden md:flex">
                                <span className="text-[10px] font-black text-white tracking-tight uppercase">{user.name}</span>
                                <span className="text-[9px] font-bold text-indigo-400 tracking-widest uppercase">{user.role}</span>
                            </div>
                            <button
                                onClick={handleLogout}
                                className="p-3 bg-white/5 hover:bg-rose-500/10 border border-white/5 hover:border-rose-500/20 rounded-xl transition-all group"
                                title="Sign Out"
                            >
                                <LogOut className="w-4 h-4 text-slate-400 group-hover:text-rose-500 transition-colors" />
                            </button>
                        </div>
                    ) : (
                        <Link
                            href="/login"
                            className="px-6 py-2 bg-indigo-600 text-white text-[10px] font-black uppercase tracking-widest rounded-xl hover:bg-indigo-500 transition-all shadow-lg shadow-indigo-600/20"
                        >
                            Customer Signup
                        </Link>
                    )}
                </div>
            </div>
        </nav>
    );
}
