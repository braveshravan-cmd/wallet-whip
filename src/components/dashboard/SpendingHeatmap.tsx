"use client";

import React from 'react';

export const SpendingHeatmap = () => {
    // Mock 7x7 grid (dummy intensity)
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const intensityData = Array.from({ length: 28 }, () => Math.floor(Math.random() * 5));

    const getColor = (intensity: number) => {
        switch (intensity) {
            case 0: return 'bg-white/5';
            case 1: return 'bg-purple-900/30';
            case 2: return 'bg-purple-700/50';
            case 3: return 'bg-purple-500/70';
            case 4: return 'bg-purple-400';
            default: return 'bg-white/5';
        }
    };

    return (
        <div className="glass p-8 glass-hover">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h3 className="text-lg font-bold">Guilt Trip Heatmap</h3>
                    <p className="text-sm text-gray-500 italic">Daily spending intensity over the last month</p>
                </div>
                <div className="flex items-center gap-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                    <span>Merciful</span>
                    <div className="flex gap-1">
                        {[0, 1, 2, 3, 4].map(i => (
                            <div key={i} className={`w-3 h-3 rounded-sm ${getColor(i)}`} />
                        ))}
                    </div>
                    <span>Brutal</span>
                </div>
            </div>

            <div className="grid grid-flow-col grid-rows-7 gap-2 h-44">
                {intensityData.map((intensity, i) => (
                    <div
                        key={i}
                        className={`rounded-sm transition-all hover:scale-110 cursor-help ${getColor(intensity)}`}
                        title={`Intensity: ${intensity}`}
                    />
                ))}
            </div>

            <div className="flex justify-between mt-4 px-1">
                {['Week 1', 'Week 2', 'Week 3', 'Week 4'].map(w => (
                    <span key={w} className="text-[10px] font-bold text-white/20 uppercase tracking-widest">{w}</span>
                ))}
            </div>
        </div>
    );
};
