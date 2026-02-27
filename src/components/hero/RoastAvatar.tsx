"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { AIMood } from '@/lib/types';

const moodToExpression = {
    Happy: "😊",
    Neutral: "😐",
    Disappointed: "😒",
    Angry: "😠",
    Savage: "💀"
};

const moodToColor = {
    Happy: "from-green-400 to-emerald-600",
    Neutral: "from-blue-400 to-indigo-600",
    Disappointed: "from-yellow-400 to-orange-600",
    Angry: "from-orange-400 to-red-600",
    Savage: "from-gray-700 to-black"
};

export const RoastAvatar = ({ mood, roast }: { mood: AIMood, roast: string }) => {
    return (
        <div className="glass p-8 flex items-center gap-8 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16 blur-3xl group-hover:bg-white/10 transition-all" />

            <motion.div
                key={mood}
                initial={{ scale: 0.8, rotate: -10, opacity: 0 }}
                animate={{ scale: 1, rotate: 0, opacity: 1 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                className={`w-36 h-36 rounded-3xl bg-gradient-to-br ${moodToColor[mood]} flex items-center justify-center text-6xl shadow-2xl relative z-10`}
            >
                {moodToExpression[mood]}
            </motion.div>

            <div className="space-y-3 relative z-10 flex-1">
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                    className="inline-block px-3 py-1 rounded-full bg-white/10 text-xs font-semibold text-white/60 tracking-widest uppercase"
                >
                    AI Agent Roast
                </motion.div>
                <motion.h2
                    key={roast}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-3xl font-bold leading-tight"
                >
                    &ldquo;{roast}&rdquo;
                </motion.h2>
                <p className="text-gray-400 text-sm">
                    Watching your every click since your last financial regret.
                </p>
            </div>
        </div>
    );
};
