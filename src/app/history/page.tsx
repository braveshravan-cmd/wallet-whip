"use client";

import React, { useState } from 'react';
import { Sidebar } from '@/components/Sidebar';
import { MOCK_TRANSACTIONS } from '@/lib/mockData';
import { determineMood } from '@/lib/roastEngine';
import { useAuth } from '@/context/AuthContext';
import { Search, Filter, Clock, CreditCard } from 'lucide-react';

export default function HistoryPage() {
    const { user, isLoading } = useAuth();
    const [searchTerm, setSearchTerm] = useState('');

    if (isLoading || !user) return null;

    const total = MOCK_TRANSACTIONS.reduce((acc, curr) => acc + curr.amount, 0);
    const mood = determineMood(total);

    const filtered = MOCK_TRANSACTIONS.filter(t =>
        t.restaurant.toLowerCase().includes(searchTerm.toLowerCase()) ||
        t.category.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="flex bg-black text-white min-h-screen">
            <Sidebar mood={mood} />
            <main className="flex-1 p-10 overflow-y-auto">
                <div className="max-w-5xl mx-auto space-y-8">
                    <div className="flex justify-between items-end">
                        <div>
                            <h2 className="text-3xl font-bold italic tracking-tight uppercase">History of Regret</h2>
                            <p className="text-gray-500">Every single order you thought you needed.</p>
                        </div>
                    </div>

                    <div className="flex gap-4">
                        <div className="relative flex-1">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                            <input
                                type="text"
                                placeholder="Search for a specific mistake..."
                                className="w-full bg-white/5 border border-white/10 rounded-2xl pl-12 pr-4 py-4 outline-none focus:border-purple-500/50 transition-all font-medium"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                        <button className="glass px-6 rounded-2xl flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-gray-400 hover:text-white transition-all">
                            <Filter size={18} />
                            Filter
                        </button>
                    </div>

                    <div className="space-y-4">
                        {filtered.map((t) => (
                            <div key={t.id} className="glass p-6 glass-hover flex items-center justify-between group">
                                <div className="flex items-center gap-6">
                                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-xl font-bold bg-gradient-to-br ${t.category === 'Swiggy' ? 'from-orange-400 to-red-500' : 'from-red-600 to-rose-800'}`}>
                                        {t.category[0]}
                                    </div>
                                    <div className="space-y-1">
                                        <h4 className="font-bold text-lg">{t.restaurant}</h4>
                                        <div className="flex items-center gap-4 text-xs text-gray-500 uppercase font-bold tracking-widest">
                                            <span className="flex items-center gap-1"><Clock size={12} /> {new Date(t.timestamp).toLocaleDateString()}</span>
                                            <span className="flex items-center gap-1 font-mono text-purple-400"><CreditCard size={12} /> {t.category}</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="text-right space-y-1">
                                    <p className="text-2xl font-bold font-mono">₹{t.amount}</p>
                                    <p className={`text-[10px] font-bold uppercase tracking-widest ${t.isHighRegret ? 'text-red-400' : 'text-emerald-400'}`}>
                                        {t.isHighRegret ? '⚠️ HIGH REGRET' : '✓ MERCIFUL'}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </main>
        </div>
    );
}
