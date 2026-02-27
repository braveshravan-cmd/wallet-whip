"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '@/context/AuthContext';
import { Wallet, LogIn } from 'lucide-react';

export default function LoginPage() {
    const [name, setName] = useState('');
    const { login } = useAuth();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (name.trim()) login(name);
    };

    return (
        <div className="min-h-screen bg-black flex items-center justify-center p-4">
            {/* Background Decor */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-500/10 rounded-full blur-[120px]" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-pink-500/10 rounded-full blur-[120px]" />
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass p-12 w-full max-w-lg relative z-10 space-y-8"
            >
                <div className="text-center space-y-4">
                    <div className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-gradient-to-br from-purple-500 to-pink-500 mb-4 shadow-2xl">
                        <Wallet size={40} className="text-white" />
                    </div>
                    <h1 className="text-4xl font-black bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-500 leading-tight">
                        WalletWhip
                    </h1>
                    <p className="text-gray-400 font-medium italic">
                        &ldquo;Ready to get judged for your Zomato addiction?&rdquo;
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase tracking-[0.3em] text-gray-500 ml-1">
                            Identify Yourself
                        </label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="What should the AI roast you as?"
                            className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-purple-500/50 focus:bg-white/10 transition-all text-lg font-medium"
                            required
                        />
                    </div>

                    <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        type="submit"
                        className="w-full py-5 rounded-2xl bg-gradient-to-r from-purple-600 to-pink-600 font-bold text-white shadow-xl flex items-center justify-center gap-3 text-lg hover:shadow-purple-500/20 transition-all"
                    >
                        <LogIn size={20} />
                        ENTER THE SHAME ZONE
                    </motion.button>
                </form>

                <div className="text-center">
                    <p className="text-[10px] text-gray-600 uppercase tracking-widest font-bold">
                        No password needed. Your bank balance is punishment enough.
                    </p>
                </div>
            </motion.div>
        </div>
    );
}
