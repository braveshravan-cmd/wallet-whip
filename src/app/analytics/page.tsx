"use client";

import React from 'react';
import { Sidebar } from '@/components/Sidebar';
import { MOCK_TRANSACTIONS } from '@/lib/mockData';
import { determineMood } from '@/lib/roastEngine';
import { useAuth } from '@/context/AuthContext';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, PieChart, Pie
} from 'recharts';

export default function AnalyticsPage() {
    const { user, isLoading } = useAuth();

    if (isLoading || !user) return null;

    const total = MOCK_TRANSACTIONS.reduce((acc, curr) => acc + curr.amount, 0);
    const mood = determineMood(total);

    const categoryData = [
        { name: 'Swiggy', value: MOCK_TRANSACTIONS.filter(t => t.category === 'Swiggy').reduce((a, b) => a + b.amount, 0) },
        { name: 'Zomato', value: MOCK_TRANSACTIONS.filter(t => t.category === 'Zomato').reduce((a, b) => a + b.amount, 0) },
    ];

    const timeData = [
        {
            name: '12AM-6AM', value: MOCK_TRANSACTIONS.filter(t => {
                const h = new Date(t.timestamp).getHours();
                return h >= 0 && h < 6;
            }).length
        },
        {
            name: '6AM-12PM', value: MOCK_TRANSACTIONS.filter(t => {
                const h = new Date(t.timestamp).getHours();
                return h >= 6 && h < 12;
            }).length
        },
        {
            name: '12PM-6PM', value: MOCK_TRANSACTIONS.filter(t => {
                const h = new Date(t.timestamp).getHours();
                return h >= 12 && h < 18;
            }).length
        },
        {
            name: '6PM-12AM', value: MOCK_TRANSACTIONS.filter(t => {
                const h = new Date(t.timestamp).getHours();
                return h >= 18 && h < 24;
            }).length
        },
    ];

    const COLORS = ['#c084fc', '#f472b6', '#22d3ee', '#fbbf24'];

    return (
        <div className="flex bg-black text-white min-h-screen">
            <Sidebar mood={mood} />
            <main className="flex-1 p-10 overflow-y-auto">
                <div className="max-w-6xl mx-auto space-y-8">
                    <div>
                        <h2 className="text-3xl font-bold uppercase italic tracking-tighter">Financial Autopsy</h2>
                        <p className="text-gray-500">Breaking down exactly where your money went to die.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="glass p-8 space-y-6">
                            <h3 className="text-sm font-bold text-gray-500 uppercase tracking-[0.2em]">Spend by Platform</h3>
                            <div className="h-64">
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie
                                            data={categoryData}
                                            cx="50%"
                                            cy="50%"
                                            innerRadius={60}
                                            outerRadius={80}
                                            paddingAngle={5}
                                            dataKey="value"
                                        >
                                            {categoryData.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                            ))}
                                        </Pie>
                                        <Tooltip
                                            contentStyle={{ backgroundColor: '#111', border: '1px solid #ffffff10', borderRadius: '12px' }}
                                        />
                                    </PieChart>
                                </ResponsiveContainer>
                            </div>
                            <div className="flex justify-center gap-8">
                                {categoryData.map((d, i) => (
                                    <div key={d.name} className="flex items-center gap-2">
                                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[i] }} />
                                        <span className="text-xs uppercase font-bold text-gray-400">{d.name}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="glass p-8 space-y-6">
                            <h3 className="text-sm font-bold text-gray-500 uppercase tracking-[0.2em]">Orders by Time of Day</h3>
                            <div className="h-64">
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={timeData}>
                                        <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                                        <XAxis dataKey="name" stroke="#ffffff20" fontSize={10} axisLine={false} tickLine={false} />
                                        <YAxis stroke="#ffffff20" fontSize={10} axisLine={false} tickLine={false} />
                                        <Tooltip
                                            contentStyle={{ backgroundColor: '#111', border: '1px solid #ffffff10', borderRadius: '12px' }}
                                            cursor={{ fill: '#ffffff05' }}
                                        />
                                        <Bar dataKey="value" fill="#c084fc" radius={[4, 4, 0, 0]} />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    </div>

                    <div className="glass p-12 text-center space-y-4">
                        <h4 className="text-xl font-bold uppercase tracking-widest text-red-400">Survival Likelihood</h4>
                        <div className="text-6xl font-black">
                            {total > 5000 ? "0.2%" : total > 3000 ? "14%" : "88%"}
                        </div>
                        <p className="text-gray-500 italic">calculated based on current trajectory of bad decisions</p>
                    </div>
                </div>
            </main>
        </div>
    );
}
