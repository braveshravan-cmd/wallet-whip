"use client";

import React, { useState } from 'react';
import { Plus, X } from 'lucide-react';
import { Transaction } from '@/lib/types';
import { processTransaction } from '@/lib/roastEngine';

export const ManualAddForm = ({ onAdd }: { onAdd: (tx: Transaction) => void }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [amount, setAmount] = useState('');
    const [restaurant, setRestaurant] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!amount || !restaurant) return;

        const newTx = processTransaction({
            amount: parseInt(amount),
            restaurant,
            category: 'Swiggy', // Default
            items: ['Manual Addition'],
        });

        onAdd(newTx);
        setAmount('');
        setRestaurant('');
        setIsOpen(false);
    };

    if (!isOpen) {
        return (
            <button
                onClick={() => setIsOpen(true)}
                className="fixed bottom-10 right-10 w-16 h-16 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center shadow-2xl hover:scale-110 active:scale-95 transition-all text-white z-50 group"
            >
                <Plus size={32} />
                <span className="absolute right-20 bg-black/80 backdrop-blur-md px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-all">
                    LOG A WEAKNESS
                </span>
            </button>
        );
    }

    return (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center z-50 p-4">
            <div className="glass p-8 w-full max-w-md relative animate-in fade-in zoom-in duration-300">
                <button onClick={() => setIsOpen(false)} className="absolute top-6 right-6 text-gray-400 hover:text-white">
                    <X size={24} />
                </button>

                <h3 className="text-2xl font-bold mb-6">Log the Regret</h3>
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                        <label className="text-xs uppercase font-bold text-gray-500 tracking-widest">Restaurant</label>
                        <input
                            type="text"
                            value={restaurant}
                            onChange={(e) => setRestaurant(e.target.value)}
                            placeholder="e.g. McDonald's"
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-purple-500 transition-all"
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-xs uppercase font-bold text-gray-500 tracking-widest">Damage (₹)</label>
                        <input
                            type="number"
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            placeholder="Amount spent"
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-purple-500 transition-all font-mono"
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full py-4 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 font-bold text-white hover:opacity-90 transition-all shadow-xl"
                    >
                        ROAST ME
                    </button>
                </form>
            </div>
        </div>
    );
};
