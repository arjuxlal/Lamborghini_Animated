
"use client";

import { useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            className={cn(
                "fixed top-0 left-0 right-0 z-50 flex items-center px-8 md:px-16 py-6 transition-all duration-300",
                isScrolled ? "bg-black/50 backdrop-blur-md border-b border-white/10 py-4" : "bg-transparent"
            )}
        >
            {/* Left Spacer to balance the right button */}
            <div className="flex-1 hidden md:block" />

            {/* Center: Nav Links */}
            <div className="flex-[2] flex items-center justify-center gap-8 md:gap-16">
                <div className="flex items-center gap-8 md:gap-12 text-[10px] md:text-sm font-medium tracking-[0.2em] uppercase">
                    <a href="#" className="text-white/60 hover:text-lamborghini-gold transition-colors">Models</a>
                    <a href="#" className="text-white/60 hover:text-lamborghini-gold transition-colors">Experience</a>
                    <a href="#" className="text-white/60 hover:text-lamborghini-gold transition-colors">Motorsport</a>
                </div>
            </div>

            {/* Right: Inquire Button */}
            <div className="flex-1 flex justify-end">
                <button className="px-4 md:px-8 py-2 border border-lamborghini-gold text-lamborghini-gold text-[10px] md:text-xs font-bold tracking-[0.2em] uppercase hover:bg-lamborghini-gold hover:text-black transition-all duration-300">
                    Inquire
                </button>
            </div>
        </motion.nav>
    );
}
