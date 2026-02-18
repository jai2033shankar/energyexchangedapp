import { useState, useEffect } from 'react';
import axios from 'axios';
import { ethers } from 'ethers';
import { useAuthStore } from '../../store/authStore';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { motion } from "framer-motion";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { Zap, TrendingUp, Battery, DollarSign, ArrowUpRight, ArrowDownRight, BarChart3 } from "lucide-react";
import StatCard from "@/components/common/StatCard";
import TradingInterface from '../../components/TradingInterface';
import DERManagement from '../../components/DERManagement';
import CarbonTracker from '../../components/CarbonTracker';

export default function ProsumerDashboard() {
    const { user, token } = useAuthStore();
    const location = useLocation();
    const [stats, setStats] = useState<any>({
        totalTrades: 0,
        totalVolume: '0 kWh',
        totalRevenue: '$0.00',
        carbonOffset: '0 kg'
    });
    const [recentTrades, setRecentTrades] = useState<any[]>([]);

    useEffect(() => {
        const fetchData = async () => {
            if (!token) return;
            try {
                const statsRes = await axios.get('/api/users/stats', {
                    headers: { Authorization: `Bearer ${token}` }
                });
                if (statsRes.data) {
                    setStats({
                        totalTrades: statsRes.data.totalTrades,
                        totalVolume: statsRes.data.totalVolume,
                        totalRevenue: statsRes.data.totalRevenue,
                        carbonOffset: statsRes.data.carbonOffset
                    });
                }

                if (user?.walletAddress) {
                    const tradesRes = await axios.get(`/api/trade/trades/user/${user.walletAddress}`, {
                        headers: { Authorization: `Bearer ${token}` }
                    });
                    const trades = tradesRes.data.trades.map((t: any) => ({
                        id: t.tradeId,
                        type: t.buyer.toLowerCase() === user.walletAddress.toLowerCase() ? 'buy' : 'sell',
                        amount: ethers.formatEther(t.energyAmount),
                        price: parseFloat(ethers.formatEther(t.pricePerKwh)),
                        source: 'Grid', // Mock source
                        time: new Date(Number(t.timestamp) * 1000).toLocaleTimeString(),
                    })).slice(0, 5);
                    setRecentTrades(trades.reverse());
                }

            } catch (error) {
                console.error('Failed to fetch dashboard data', error);
            }
        };

        fetchData();
    }, [token, user?.walletAddress]);

    return (
        <div className="min-h-screen">
            <Routes>
                <Route index element={<ProsumerOverview stats={stats} recentTrades={recentTrades} />} />
                <Route path="trading" element={<TradingInterface />} />
                <Route path="ders" element={<DERManagement />} />
                <Route path="carbon" element={<CarbonTracker />} />
                <Route path="analytics" element={<ComingSoon feature="Advanced Analytics" />} />
            </Routes>
        </div>
    );
}

function ComingSoon({ feature }: { feature: string }) {
    return (
        <div className="flex flex-col items-center justify-center h-[60vh] text-center space-y-4">
            <div className="p-4 rounded-full bg-primary/10 text-primary">
                <BarChart3 size={48} />
            </div>
            <div>
                <h2 className="text-3xl font-bold">{feature}</h2>
                <p className="text-muted-foreground mt-2 max-w-md mx-auto italic">
                    We are currently integrating machine learning models for high-fidelity forecasting and grid edge analytics.
                </p>
                <Link to="/prosumer" className="inline-block mt-8 text-primary font-bold hover:underline">
                    ← Back to Overview
                </Link>
            </div>
        </div>
    );
}

function ProsumerOverview({ stats, recentTrades }: { stats: any, recentTrades: any[] }) {
    // Mock chart data (moved into sub-component)
    const energyProductionData = [
        { time: "00:00", solar: 0, wind: 5, consumption: 2 },
        { time: "04:00", solar: 0, wind: 8, consumption: 3 },
        { time: "08:00", solar: 15, wind: 6, consumption: 8 },
        { time: "12:00", solar: 45, wind: 4, consumption: 12 },
        { time: "16:00", solar: 30, wind: 7, consumption: 10 },
        { time: "20:00", solar: 5, wind: 9, consumption: 15 },
        { time: "23:59", solar: 0, wind: 6, consumption: 5 },
    ];


    // Default Overview Dashboard
    return (
        <div className="space-y-6">
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                <h1 className="text-2xl font-bold">Prosumer Dashboard</h1>
                <p className="text-sm text-muted-foreground">Real-time energy production, consumption & trading overview</p>
            </motion.div>

            {/* Stats */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <StatCard
                    title="Net Production"
                    value={stats.totalVolume}
                    change="+12% vs last week"
                    changeType="positive"
                    icon={<Zap size={20} />}
                />
                <StatCard
                    title="Revenue Total"
                    value={stats.totalRevenue}
                    change="+18% growth"
                    changeType="positive"
                    icon={<DollarSign size={20} />}
                    glowClass="glow-cyan"
                />
                <StatCard
                    title="Battery Level"
                    value="78%"
                    change="Charging • 6.2 kWh"
                    changeType="neutral"
                    icon={<Battery size={20} />}
                    glowClass="glow-amber"
                />
                <StatCard
                    title="Carbon Offset"
                    value={stats.carbonOffset}
                    change={stats.carbonOffset !== '0 kg' ? "Active contribution" : "No data"}
                    changeType="positive"
                    icon={<TrendingUp size={20} />}
                />
            </div>

            {/* Charts Row */}
            <div className="grid gap-4 lg:grid-cols-3">
                <div className="glass-card p-5 lg:col-span-2">
                    <h3 className="mb-4 text-sm font-semibold text-foreground">Energy Production vs Consumption</h3>
                    <ResponsiveContainer width="100%" height={280}>
                        <AreaChart data={energyProductionData}>
                            <defs>
                                <linearGradient id="solarGrad" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0%" stopColor="hsl(142, 70%, 45%)" stopOpacity={0.3} />
                                    <stop offset="100%" stopColor="hsl(142, 70%, 45%)" stopOpacity={0} />
                                </linearGradient>
                                <linearGradient id="consumeGrad" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0%" stopColor="hsl(0, 70%, 50%)" stopOpacity={0.2} />
                                    <stop offset="100%" stopColor="hsl(0, 70%, 50%)" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <XAxis dataKey="time" stroke="hsl(215, 15%, 40%)" fontSize={11} tickLine={false} axisLine={false} />
                            <YAxis stroke="hsl(215, 15%, 40%)" fontSize={11} tickLine={false} axisLine={false} />
                            <Tooltip
                                contentStyle={{ backgroundColor: "hsl(220, 20%, 10%)", border: "1px solid hsl(220, 15%, 20%)", borderRadius: 8, fontSize: 12 }}
                                labelStyle={{ color: "hsl(210, 20%, 70%)" }}
                            />
                            <Area type="monotone" dataKey="solar" stroke="hsl(142, 70%, 45%)" fill="url(#solarGrad)" strokeWidth={2} />
                            <Area type="monotone" dataKey="wind" stroke="hsl(190, 80%, 40%)" fill="none" strokeWidth={1.5} strokeDasharray="4 4" />
                            <Area type="monotone" dataKey="consumption" stroke="hsl(0, 70%, 50%)" fill="url(#consumeGrad)" strokeWidth={1.5} />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>

                <div className="glass-card p-5">
                    <h3 className="mb-4 text-sm font-semibold text-foreground">Quick Action</h3>
                    <div className="space-y-4">
                        <div className="p-4 rounded-lg bg-muted/30 border border-border/50">
                            <h4 className="text-sm font-medium mb-2">Sell Excess Energy</h4>
                            <p className="text-xs text-muted-foreground mb-4">Current market price is high. Selling 10kWh could earn ~$2.40.</p>
                            <button className="w-full py-2 bg-primary text-primary-foreground rounded-md text-sm font-medium hover:bg-primary/90 transition-colors">
                                Auto-Sell Now
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Recent Trades */}
            <div className="glass-card p-5">
                <h3 className="mb-4 text-sm font-semibold text-foreground">Recent Trades</h3>
                <div className="overflow-x-auto">
                    <table className="w-full text-xs">
                        <thead>
                            <tr className="border-b border-border/50 text-muted-foreground">
                                <th className="pb-2 text-left font-medium">ID</th>
                                <th className="pb-2 text-left font-medium">Type</th>
                                <th className="pb-2 text-right font-medium">Amount (kWh)</th>
                                <th className="pb-2 text-right font-medium">Price (ETH)</th>
                                <th className="pb-2 text-left font-medium pl-4">Source</th>
                                <th className="pb-2 text-right font-medium">Time</th>
                            </tr>
                        </thead>
                        <tbody>
                            {recentTrades.map((trade) => (
                                <tr key={trade.id} className="border-b border-border/30 last:border-0 hover:bg-muted/10 transition-colors">
                                    <td className="py-2.5 font-mono text-foreground">{trade.id.substring(0, 8)}...</td>
                                    <td className="py-2.5">
                                        <span className={`inline-flex items-center gap-1 ${trade.type === "sell" ? "text-energy-green" : "text-energy-red"}`}>
                                            {trade.type === "sell" ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                                            {trade.type.toUpperCase()}
                                        </span>
                                    </td>
                                    <td className="py-2.5 text-right text-foreground">{trade.amount}</td>
                                    <td className="py-2.5 text-right text-foreground">{trade.price.toFixed(4)}</td>
                                    <td className="py-2.5 text-muted-foreground pl-4">{trade.source}</td>
                                    <td className="py-2.5 text-right text-muted-foreground">{trade.time}</td>
                                </tr>
                            ))}
                            {recentTrades.length === 0 && (
                                <tr>
                                    <td colSpan={6} className="py-6 text-center text-muted-foreground">No recent trades found</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
