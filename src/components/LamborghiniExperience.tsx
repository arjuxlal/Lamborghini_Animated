
"use client";

import React from "react";
import { motion, MotionValue, useTransform } from "framer-motion";
import { carData } from "@/data/carData";

interface LamborghiniExperienceProps {
    scrollYProgress: MotionValue<number>;
}

export default function LamborghiniExperience({ scrollYProgress }: LamborghiniExperienceProps) {
    return (
        <div className="absolute inset-0 pointer-events-none z-10 flex flex-col justify-between p-8 md:p-16">
            {carData.phases.map((phase, index) => (
                <PhaseContent
                    key={phase.id}
                    phase={phase}
                    scrollYProgress={scrollYProgress}
                />
            ))}

            {/* Persistent HUD Elements */}
            <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4">
                <div className="w-[1px] h-12 bg-gradient-to-b from-transparent to-lamborghini-gold/50" />
                <span className="text-[10px] tracking-[0.5em] text-white/40 uppercase">Scroll to explore</span>
            </div>
        </div>
    );
}

function PhaseContent({ phase, scrollYProgress }: { phase: any, scrollYProgress: MotionValue<number> }) {
    // Define opacity and y transform based on phase start/end
    // We want the content to be fully visible at the midpoint and fade out at edges
    const opacity = useTransform(
        scrollYProgress,
        [phase.start, phase.start + 0.05, phase.end - 0.05, phase.end],
        [0, 1, 1, 0]
    );

    const y = useTransform(
        scrollYProgress,
        [phase.start, phase.start + 0.05, phase.end - 0.05, phase.end],
        [50, 0, 0, -50]
    );

    return (
        <motion.div
            style={{ opacity, y }}
            className="absolute inset-x-6 md:inset-x-24 top-1/2 -translate-y-1/2 flex flex-col items-center md:items-start text-center md:text-left"
        >
            <div className="flex flex-col gap-2 border-none md:border-l-2 border-lamborghini-gold md:pl-6">
                <span className="text-lamborghini-gold font-heading text-[10px] md:text-sm tracking-[0.3em] uppercase">
                    {phase.subtitle}
                </span>
                <h2 className="text-3xl md:text-7xl font-heading font-black uppercase leading-none tracking-tighter">
                    {phase.title.split(' ').map((word: string, i: number) => (
                        <span key={i} className="block text-white">{word} </span>
                    ))}
                </h2>
                <p className="max-w-md text-white/60 text-sm md:text-lg font-body mt-4 leading-relaxed">
                    {phase.description}
                </p>
            </div>

            <div className="grid grid-cols-2 gap-8 md:gap-12 mt-8 md:mt-12 md:pl-6">
                {phase.stats?.map((stat: any, i: number) => (
                    <div key={i} className="flex flex-col gap-1 items-center md:items-start">
                        <span className="text-white/40 text-[8px] md:text-[10px] tracking-[0.2em] uppercase font-bold">{stat.label}</span>
                        <span className="text-xl md:text-2xl font-heading font-bold text-lamborghini-gold">{stat.value}</span>
                    </div>
                ))}
            </div>

            {phase.action && (
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="mt-12 ml-6 px-10 py-4 bg-lamborghini-gold text-black font-heading font-extrabold text-sm tracking-[0.2em] uppercase clip-path-polygon"
                    style={{ clipPath: 'polygon(0 0, 100% 0, 90% 100%, 0% 100%)' }}
                >
                    {phase.action}
                </motion.button>
            )}
        </motion.div>
    );
}
