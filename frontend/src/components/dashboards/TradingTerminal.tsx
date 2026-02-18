import React, { useState } from 'react';
import {
    CandlestickChart,
    ArrowUpRight,
    ArrowDownRight,
    Zap,
    BarChart2,
    Layers,
    Clock,
    DollarSign
} from 'lucide-react';
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer
} from 'recharts';

const mockChartData = [
    { time: '09:00', price: 0.125 },
    { time: '10:00', price: 0.132 },
    { time: '11:00', price: 0.128 },
    { time: '12:00', price: 0.145 },
    { time: '13:00', price: 0.150 },
    { time: '14:00', price: 0.142 },
    { time: '15:00', price: 0.135 },
];

const buyOrders = [
    { price: 0.134, amount: '45.0', total: '6.03' },
    { price: 0.133, amount: '120.5', total: '16.02' },
    { price: 0.132, amount: '88.2', total: '11.64' },
    { price: 0.131, amount: '250.0', total: '32.75' },
];

const sellOrders = [
    { price: 0.136, amount: '32.5', total: '4.42' },
    { price: 0.137, amount: '95.0', total: '13.01' },
    { price: 0.138, amount: '150.2', total: '20.72' },
    { price: 0.139, amount: '400.0', total: '55.60' },
];

export default function TradingTerminal() {
    const [side, setSide] = useState<'buy' | 'sell'>('buy');
    const [orderType, setOrderType] = useState('limit');

    return (
        <div className="grid grid-cols-1 xl:grid-cols-4 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Main Chart Section */}
            <div className="xl:col-span-3 space-y-6">
                <div className="glass-card p-6">
                    <div className="flex justify-between items-center mb-6">
                        <div className="flex items-center gap-4">
                            <div className="p-2 bg-primary/10 rounded-lg">
                                <Zap size={24} className="text-primary" />
                            </div>
                            <div>
                                <h3 className="text-lg font-bold">ETH / MWh</h3>
                                <div className="flex items-center gap-2">
                                    <span className="text-2xl font-bold">0.13542</span>
                                    <span className="text-sm text-green-500 flex items-center">
                                        <ArrowUpRight size={14} /> +2.45%
                                    </span>
                                </div>
                            </div>
                        </div>
                        <div className="flex gap-2">
                            {['1H', '4H', '1D', '1W'].map(tf => (
                                <button key={tf} className="px-3 py-1 text-xs rounded-md bg-secondary/20 hover:bg-primary/20 transition-colors">
                                    {tf}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="h-[400px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={mockChartData}>
                                <defs>
                                    <linearGradient id="colorTerminal" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                                <XAxis dataKey="time" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                                <Tooltip
                                    contentStyle={{ backgroundColor: "hsl(var(--card))", borderColor: "hsl(var(--border))", borderRadius: "8px" }}
                                />
                                <Area type="monotone" dataKey="price" stroke="hsl(var(--primary))" fillOpacity={1} fill="url(#colorTerminal)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Order Book & Recent Trades */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="glass-card p-5">
                        <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
                            <Layers size={16} className="text-primary" />
                            Order Book
                        </h4>
                        <div className="space-y-4">
                            <div className="grid grid-cols-3 text-xs text-muted-foreground uppercase mb-1">
                                <span>Price (ETH)</span>
                                <span className="text-right">Amount</span>
                                <span className="text-right">Total</span>
                            </div>
                            <div className="space-y-1">
                                {sellOrders.map((order, i) => (
                                    <div key={i} className="grid grid-cols-3 text-xs py-1 hover:bg-red-500/5 transition-colors">
                                        <span className="text-red-500 font-medium">{order.price}</span>
                                        <span className="text-right text-foreground">{order.amount}</span>
                                        <span className="text-right text-muted-foreground">{order.total}</span>
                                    </div>
                                ))}
                            </div>
                            <div className="py-2 border-y border-border/50 text-center">
                                <span className="text-lg font-bold text-foreground">0.13542</span>
                            </div>
                            <div className="space-y-1">
                                {buyOrders.map((order, i) => (
                                    <div key={i} className="grid grid-cols-3 text-xs py-1 hover:bg-green-500/5 transition-colors">
                                        <span className="text-green-500 font-medium">{order.price}</span>
                                        <span className="text-right text-foreground">{order.amount}</span>
                                        <span className="text-right text-muted-foreground">{order.total}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="glass-card p-5">
                        <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
                            <Clock size={16} className="text-blue-500" />
                            Recent Trades
                        </h4>
                        <div className="space-y-3">
                            {[
                                { price: 0.13542, size: 12.5, time: '14:32:10', side: 'buy' },
                                { price: 0.13541, size: 45.0, time: '14:31:55', side: 'sell' },
                                { price: 0.13545, size: 8.2, time: '14:31:22', side: 'buy' },
                                { price: 0.13540, size: 120.0, time: '14:30:45', side: 'sell' },
                                { price: 0.13538, size: 15.5, time: '14:30:10', side: 'sell' },
                                { price: 0.13542, size: 2.4, time: '14:29:33', side: 'buy' },
                            ].map((trade, i) => (
                                <div key={i} className="flex justify-between items-center text-xs p-2 bg-secondary/5 rounded-md">
                                    <span className={trade.side === 'buy' ? 'text-green-500 font-medium' : 'text-red-500 font-medium'}>
                                        {trade.price}
                                    </span>
                                    <span className="text-foreground">{trade.size} MWh</span>
                                    <span className="text-muted-foreground">{trade.time}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Trading Panel */}
            <div className="space-y-6">
                <div className="glass-card p-6">
                    <div className="flex p-1 bg-secondary/20 rounded-lg mb-6">
                        <button
                            onClick={() => setSide('buy')}
                            className={`flex-1 py-2 text-sm font-bold rounded-md transition-all ${side === 'buy' ? 'bg-green-500 text-white shadow-lg shadow-green-500/20' : 'text-muted-foreground hover:text-foreground'}`}
                        >
                            BUY
                        </button>
                        <button
                            onClick={() => setSide('sell')}
                            className={`flex-1 py-2 text-sm font-bold rounded-md transition-all ${side === 'sell' ? 'bg-red-500 text-white shadow-lg shadow-red-500/20' : 'text-muted-foreground hover:text-foreground'}`}
                        >
                            SELL
                        </button>
                    </div>

                    <div className="space-y-4">
                        <div className="flex gap-2">
                            {['limit', 'market', 'stop'].map(t => (
                                <button
                                    key={t}
                                    onClick={() => setOrderType(t)}
                                    className={`flex-1 py-1 text-[10px] uppercase font-bold rounded border transition-all ${orderType === t ? 'border-primary bg-primary/10 text-primary' : 'border-border text-muted-foreground'}`}
                                >
                                    {t}
                                </button>
                            ))}
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs text-muted-foreground">Price (ETH)</label>
                            <div className="relative">
                                <input type="number" defaultValue="0.13542" className="w-full bg-secondary/10 border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary" />
                                <span className="absolute right-3 top-2 text-xs text-muted-foreground">ETH</span>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs text-muted-foreground">Amount (MWh)</label>
                            <div className="relative">
                                <input type="number" placeholder="0.00" className="w-full bg-secondary/10 border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary" />
                                <span className="absolute right-3 top-2 text-xs text-muted-foreground">MWh</span>
                            </div>
                        </div>

                        <div className="flex justify-between gap-1">
                            {[25, 50, 75, 100].map(p => (
                                <button key={p} className="flex-1 py-1 text-[10px] bg-secondary/10 rounded hover:bg-secondary/20 transition-colors text-muted-foreground">
                                    {p}%
                                </button>
                            ))}
                        </div>

                        <div className="pt-4 border-t border-border/50 space-y-2">
                            <div className="flex justify-between text-xs">
                                <span className="text-muted-foreground">Total</span>
                                <span className="text-foreground font-bold">0.00 ETH</span>
                            </div>
                            <div className="flex justify-between text-xs">
                                <span className="text-muted-foreground">Fee (0.1%)</span>
                                <span className="text-foreground">0.00 ETH</span>
                            </div>
                        </div>

                        <button className={`w-full py-3 rounded-xl font-bold transition-all transform active:scale-95 shadow-lg ${side === 'buy' ? 'bg-green-500 hover:bg-green-600 shadow-green-500/20' : 'bg-red-500 hover:bg-red-600 shadow-red-500/20'} text-white`}>
                            {side === 'buy' ? 'PLACE BUY ORDER' : 'PLACE SELL ORDER'}
                        </button>
                    </div>
                </div>

                <div className="glass-card p-5">
                    <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
                        <BarChart2 size={16} className="text-yellow-500" />
                        Quick Stats
                    </h4>
                    <div className="space-y-4">
                        <div className="flex justify-between items-center">
                            <span className="text-xs text-muted-foreground text-nowrap">24h High</span>
                            <span className="text-xs font-medium text-foreground">0.15042</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-xs text-muted-foreground text-nowrap">24h Low</span>
                            <span className="text-xs font-medium text-foreground">0.12450</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-xs text-muted-foreground text-nowrap">24h Volume</span>
                            <span className="text-xs font-medium text-foreground">1,245.5 MWh</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

