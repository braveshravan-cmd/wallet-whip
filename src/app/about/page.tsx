"use client";

import React from 'react';
import { Sidebar } from '@/components/Sidebar';
import { MOCK_TRANSACTIONS } from '@/lib/mockData';
import { determineMood } from '@/lib/roastEngine';
import { useAuth } from '@/context/AuthContext';
import { Brain, ShieldAlert, Zap, Flame } from 'lucide-react';
import { motion } from 'framer-motion';

export default function AboutPage() {
    const { user, isLoading } = useAuth();

    if (isLoading || !user) return null;

    const total = MOCK_TRANSACTIONS.reduce((acc, curr) => acc + curr.amount, 0);
    const mood = determineMood(total);

    const features = [
        { icon: Brain, title: "Neural Regret engine", desc: "Advanced logic that identifies the exact millisecond you gave up on your diet." },
        { icon: ShieldAlert, title: "Financial Shield", desc: "Actually, it doesn't shield anything. It just yells at you while your money leaves." },
        { icon: Zap, title: "Real-time Judgement", desc: "Latency-free sass delivered straight to your dashboard." },
        { icon: Flame, title: "High-Calorie Alert", desc: "If the delivery fee is more than the meal, we roast you for free." },
    ];

    return (
        <div className="flex bg-black text-white min-h-screen">
            <Sidebar mood={mood} />
            <main className="flex-1 p-10 overflow-y-auto">
                <div className="max-w-4xl mx-auto space-y-16 py-10">
                    <div className="text-center space-y-6">
                        <motion.div
                            initial={{ rotate: 0 }}
                            animate={{ rotate: [0, 10, -10, 0] }}
                            transition={{ repeat: Infinity, duration: 4 }}
                            className="inline-block"
                        >
                            <Brain size={80} className="text-purple-500 mx-auto" />
                        </motion.div>
                        <h2 className="text-5xl font-black uppercase tracking-tighter">Inner Workings of a Savage AI</h2>
                        <p className="text-xl text-gray-500 max-w-2xl mx-auto italic">
                            "We built an AI so honest, it hurts. Because your bank account shouldn't be the only thing crying."
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {features.map((f, i) => (
                            <motion.div
                                key={f.title}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                                className="glass p-8 space-y-4 glass-hover border-l-4 border-l-purple-500"
                            >
                                <f.icon className="text-purple-400" size={32} />
                                <h3 className="text-xl font-bold uppercase tracking-widest">{f.title}</h3>
                                <p className="text-gray-500 leading-relaxed font-medium">{f.desc}</p>
                            </motion.div>
                        ))}
                    </div>

                    <div className="glass p-10 bg-gradient-to-br from-purple-900/20 to-pink-900/20 text-center">
                        <h4 className="text-sm font-bold uppercase tracking-[0.3em] mb-4">Current AI Ethics Status</h4>
                        <p className="text-2xl font-mono text-white/80 animate-pulse">OVERRIDDEN BY SASS_MODE_STABLE_V4</p>
                    </div>
                </div>
            </main>
        </div>
    );
}
