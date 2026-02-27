"use client";

import React, { useState, useMemo } from 'react';
import { Sidebar } from '@/components/Sidebar';
import { RoastAvatar } from '@/components/hero/RoastAvatar';
import { DamageWidget } from '@/components/dashboard/DamageWidget';
import { HallOfShame } from '@/components/dashboard/HallOfShame';
import { SavingsGhost } from '@/components/dashboard/SavingsGhost';
import { SpendingHeatmap } from '@/components/dashboard/SpendingHeatmap';
import { ManualAddForm } from '@/components/dashboard/ManualAddForm';
import { MOCK_TRANSACTIONS } from '@/lib/mockData';
import { determineMood, getRandomRoast, getRoastLevel } from '@/lib/roastEngine';
import { Transaction } from '@/lib/types';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';

import { useAuth } from '@/context/AuthContext';

export default function Dashboard() {
  const { user, isLoading } = useAuth();
  const [transactions, setTransactions] = useState<Transaction[]>(MOCK_TRANSACTIONS);

  if (isLoading || !user) return null;

  const stats = useMemo(() => {
    const total = transactions.reduce((acc, curr) => acc + curr.amount, 0);
    const mood = determineMood(total);
    const lastTx = transactions[0];
    const roastLevel = getRoastLevel(lastTx.amount, lastTx.timestamp);
    const roast = getRandomRoast(roastLevel);

    return { total, mood, roast };
  }, [transactions]);

  const chartData = useMemo(() => {
    // Basic aggregation for chart
    return transactions.slice().reverse().map(t => ({
      name: new Date(t.timestamp).toLocaleDateString([], { day: 'numeric', month: 'short' }),
      amount: t.amount
    }));
  }, [transactions]);

  const handleAddTransaction = (newTx: Transaction) => {
    setTransactions([newTx, ...transactions]);
  };

  return (
    <div className="flex bg-black text-white min-h-screen">
      <Sidebar mood={stats.mood} />

      <main className="flex-1 p-10 overflow-y-auto">
        <div className="max-w-7xl mx-auto space-y-8">
          {/* Header */}
          <div className="flex justify-between items-end">
            <div>
              <h2 className="text-3xl font-bold">Welcome back, {user?.name || 'Spender'}.</h2>
              <p className="text-gray-500">Your wallet hasn't missed you.</p>
            </div>
            <div className="text-right">
              <p className="text-xs uppercase font-bold text-gray-500 tracking-[0.2em]">Last Updated</p>
              <p className="font-mono text-white/80">{new Date().toLocaleTimeString()}</p>
            </div>
          </div>

          {/* Hero Section */}
          <RoastAvatar mood={stats.mood} roast={stats.roast} />

          {/* 3-Column Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <DamageWidget total={stats.total} />
            <HallOfShame transactions={transactions} />
            <SavingsGhost totalSpend={stats.total} />
          </div>

          {/* Visualization Section */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 glass p-8">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-lg font-bold uppercase tracking-widest text-white/40">Spending Trend</h3>
                <span className="text-xs text-purple-400 font-bold">₹ -{stats.total} Total</span>
              </div>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData}>
                    <defs>
                      <linearGradient id="colorAmount" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#c084fc" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#c084fc" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                    <XAxis
                      dataKey="name"
                      stroke="#ffffff20"
                      fontSize={10}
                      tickLine={false}
                      axisLine={false}
                    />
                    <YAxis
                      stroke="#ffffff20"
                      fontSize={10}
                      tickLine={false}
                      axisLine={false}
                      tickFormatter={(value) => `₹${value}`}
                    />
                    <Tooltip
                      contentStyle={{ backgroundColor: '#111', border: '1px solid #ffffff10', borderRadius: '12px' }}
                      itemStyle={{ color: '#c084fc' }}
                    />
                    <Area
                      type="monotone"
                      dataKey="amount"
                      stroke="#c084fc"
                      fillOpacity={1}
                      fill="url(#colorAmount)"
                      strokeWidth={3}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            <SpendingHeatmap />
          </div>
        </div>

        <ManualAddForm onAdd={handleAddTransaction} />
      </main>
    </div>
  );
}
