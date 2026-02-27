"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Ghost } from 'lucide-react';

export const SavingsGhost = ({ totalSpend }: { totalSpend: number }) => {
    // Ghost fades as spending increases (max 5000)
    const opacity = Math.max(0.1, 1 - (totalSpend / 5000));
    const scale = Math.max(0.5, 1 - (totalSpend / 10000));
    const blur = Math.min(10, (totalSpend / 500));

    return (
        <div className="glass p-6 glass-hover flex flex-col items-center justify-center relative overflow-hidden h-full group">
            <div className="text-center space-y-2 mb-8 relative z-10">
                <h3 className="text-sm font-bold tracking-[0.2em] text-white/40 uppercase">Savings Ghost</h3>
                <p className="text-xs text-gray-500 lowercase italic">
                    {totalSpend > 3000 ? "fading away..." : "haunting your bank account"}
                </p>
            </div>

            <motion.div
                animate={{
                    y: [0, -20, 0],
                    opacity: [opacity, opacity * 0.8, opacity],
                    filter: [`blur(${blur}px)`, `blur(${blur + 2}px)`, `blur(${blur}px)`]
                }}
                transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
                className="relative z-10"
                style={{ scale }}
            >
                <Ghost size={80} className="text-white drop-shadow-[0_0_30px_rgba(255,255,255,0.3)]" />
            </motion.div>

            <div className="mt-8 text-center relative z-10">
                <span className="text-2xl font-bold tabular-nums">
                    {Math.floor(opacity * 100)}%
                </span>
                <p className="text-[10px] text-gray-500 uppercase tracking-widest mt-1">Existence Level</p>
            </div>

            {/* Background glow */}
            <div className="absolute inset-0 bg-gradient-to-t from-white/5 to-transparent opacity-50" />
        </div>
    );
};
