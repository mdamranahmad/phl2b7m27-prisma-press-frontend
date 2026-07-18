import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { Toaster } from "@/components/ui/sonner";
import { Navbar } from "@/components/shared/navBar";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html
            lang="en"
            className={cn("h-full antialiased", "font-sans", inter.variable)}
        >
            <body className="min-h-full flex flex-col">
                <Navbar/>
                {children}
                <Toaster position="top-right" richColors />

                {/**Footer */}
            </body>
        </html>
    );
}
