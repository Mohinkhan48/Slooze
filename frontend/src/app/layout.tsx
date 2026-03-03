import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ApolloWrapper } from "@/components/providers/apollo-wrapper";
import Navbar from "@/components/ui/navbar";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
    title: "Slooze Food Ordering",
    description: "A premium food ordering experience",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className={`${inter.className} bg-[#0b1120]`}>
                <ApolloWrapper>
                    <Navbar />
                    <div className="pt-24 min-h-screen">
                        {children}
                    </div>
                </ApolloWrapper>
            </body>
        </html>
    );
}

