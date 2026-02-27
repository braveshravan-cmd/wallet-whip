"use client";

import React from 'react';
import { Transaction } from '@/lib/types';
import { Clock, Tag } from 'lucide-react';

export const HallOfShame = ({ transactions }: { transactions: Transaction[] }) => {
    const shameList = transactions.filter(t => t.isHighRegret).slice(0, 4);

    return (
        <div className="glass p-6 glass-hover flex flex-col h-full uppercase">
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-sm font-bold tracking-[0.2em] text-white/40">Hall of Shame</h3>
                <span className="text-[10px] bg-red-500/20 text-red-400 px-2 py-0.5 rounded border border-red-500/30">Live Regret Feed</span>
            </div>

            <div className="space-y-4 flex-1">
                {shameList.map((t) => (
                    <div key={t.id} className="group border-b border-white/5 pb-3 last:border-0">
                        <div className="flex justify-between items-start mb-1">
                            <span className="text-sm font-bold truncate max-w-[150px]">{t.restaurant}</span>
                            <span className="text-xs font-mono text-red-400 font-bold">₹{t.amount}</span>
                        </div>
                        <div className="flex items-center gap-3 text-[10px] text-gray-500">
                            <span className="flex items-center gap-1 lowercase">
                                <Clock size={10} />
                                {new Date(t.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </span>
                            <span className="flex items-center gap-1 text-orange-400/80">
                                <Tag size={10} />
                                {t.amount > 1000 ? "whale order" : t.amount > 500 ? "regretful" : "late night mistake"}
                            </span>
                        </div>
                    </div>
                ))}
            </div>

            <button className="mt-4 text-[10px] font-bold text-white/40 hover:text-white transition-colors text-left tracking-widest">
                VIEW ENTIRE SHAME HISTORY →
            </button>
        </div>
    );
};
