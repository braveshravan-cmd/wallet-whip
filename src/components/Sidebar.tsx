"use client";

import React from 'react';
import { Home, List, PieChart, Info, LogOut, Wallet } from 'lucide-react';
import { AIMood } from '@/lib/types';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

const NavItem = ({ icon: Icon, label, href, active }: { icon: any, label: string, href: string, active: boolean }) => (
    <Link href={href}>
        <div className={cn(
            "flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer transition-all",
            active ? "bg-purple-500/20 text-purple-400 border border-purple-500/30" : "text-gray-400 hover:text-white hover:bg-white/5"
        )}>
            <Icon size={20} />
            <span className="font-medium">{label}</span>
        </div>
    </Link>
);

export const Sidebar = ({ mood }: { mood: AIMood }) => {
    const pathname = usePathname();
    const { logout } = useAuth();

    return (
        <aside className="w-64 flex flex-col h-screen border-r border-white/5 p-6 space-y-8 bg-black/20 backdrop-blur-xl shrink-0">
            <Link href="/" className="flex items-center gap-2 px-2">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                    <Wallet size={18} className="text-white" />
                </div>
                <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
                    WalletWhip
                </h1>
            </Link>

            <nav className="flex-1 space-y-2">
                <NavItem icon={Home} label="Dashboard" href="/" active={pathname === '/'} />
                <NavItem icon={List} label="History" href="/history" active={pathname === '/history'} />
                <NavItem icon={PieChart} label="Analytics" href="/analytics" active={pathname === '/analytics'} />
                <NavItem icon={Info} label="About AI" href="/about" active={pathname === '/about'} />
            </nav>

            <div className="pt-6 border-t border-white/5 space-y-4">
                <div className="px-4 py-3 rounded-2xl bg-white/5 border border-white/10">
                    <p className="text-xs text-gray-500 uppercase tracking-wider mb-2">Current Mood</p>
                    <div className="flex items-center gap-2">
                        <div className={cn(
                            "w-2 h-2 rounded-full animate-pulse",
                            mood === 'Savage' ? "bg-red-500" : mood === 'Angry' ? "bg-orange-500" : "bg-green-500"
                        )} />
                        <span className="font-semibold text-sm">{mood}</span>
                    </div>
                </div>
                <button
                    onClick={logout}
                    className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-400 hover:text-red-400 hover:bg-red-500/5 transition-all"
                >
                    <LogOut size={20} />
                    <span className="font-medium">Log Out</span>
                </button>
            </div>
        </aside>
    );
};
