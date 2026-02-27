"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag, TrendingUp, AlertTriangle } from 'lucide-react';

export const DamageWidget = ({ total }: { total: number }) => {
    const isDangerous = total > 3000;

    return (
        <div className="glass p-6 glass-hover relative overflow-hidden h-full">
            <div className="flex justify-between items-start mb-6">
                <div className="p-3 rounded-2xl bg-purple-500/10 border border-purple-500/20">
                    <ShoppingBag className="text-purple-400" size={24} />
                </div>
                {isDangerous && (
                    <div className="flex items-center gap-1 text-red-400 text-xs font-bold uppercase tracking-tighter animate-pulse">
                        <AlertTriangle size={14} />
                        Wallet Bleeding
                    </div>
                )}
            </div>

            <div className="space-y-1">
                <p className="text-gray-400 text-sm font-medium">The Damage</p>
                <div className="flex items-baseline gap-2">
                    <h3 className="text-4xl font-bold">₹{total.toLocaleString()}</h3>
                    <span className="text-sm text-gray-500 font-medium">/ month</span>
                </div>
            </div>

            <div className="mt-6 flex items-center justify-between">
                <div className="flex items-center gap-2 text-emerald-400 text-sm font-semibold">
                    <TrendingUp size={16} />
                    <span>+12% vs last week</span>
                </div>
                <div className="text-xs text-gray-500">Includes delivery & taxes</div>
            </div>

            {/* Visual background element */}
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-purple-500/5 rounded-full blur-2xl" />
        </div>
    );
};
