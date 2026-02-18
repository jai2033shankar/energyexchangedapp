import React from 'react';
import {
    TrendingUp,
    ArrowUpRight,
    Zap,
    Clock,
    ArrowRightLeft,
    TrendingDown,
    Activity,
    Factory
} from 'lucide-react';
import {
    AreaChart,
    Area,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer
} from 'recharts';

const spotPriceData = [
    { time: '00:00', price: 0.082 },
    { time: '04:00', price: 0.075 },
    { time: '08:00', price: 0.124 },
    { time: '12:00', price: 0.145 },
    { time: '16:00', price: 0.138 },
    { time: '20:00', price: 0.112 },
    { time: '23:59', price: 0.095 },
];

const contractData = [
    { period: 'Q1-26', price: 0.092, change: '+1.2%' },
    { period: 'Q2-26', price: 0.088, change: '-0.5%' },
    { period: 'Q3-26', price: 0.095, change: '+2.4%' },
    { period: 'Q4-26', price: 0.105, change: '+4.1%' },
];

export default function WholesaleDesk() {
    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Market Snapshot */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 glass-card p-6">
                    <div className="flex justify-between items-center mb-6">
                        <div>
                            <h3 className="text-lg font-bold">Local Wholesale Spot Market</h3>
                            <p className="text-sm text-muted-foreground">Real-time settlement prices for your grid region.</p>
                        </div>
                        <div className="text-right">
                            <span className="text-2xl font-bold">0.0954 ETH/MWh</span>
                            <div className="flex items-center justify-end gap-1 text-green-500 text-sm">
                                <ArrowUpRight size={14} /> +1.2%
                            </div>
                        </div>
                    </div>
                    <div className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={spotPriceData}>
                                <defs>
                                    <linearGradient id="colorWholesale" x1="0" y1="0" x2="0" y2="1">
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
                                <Area type="stepAfter" dataKey="price" stroke="hsl(var(--primary))" fillOpacity={1} fill="url(#colorWholesale)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="glass-card p-6">
                    <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                        <Clock size={20} className="text-primary" />
                        Next Block Auctions
                    </h3>
                    <div className="space-y-4">
                        {[
                            { name: 'Base Load (12:00-16:00)', bids: 12, vol: '250 MWh', time: '14m 20s' },
                            { name: 'Peak Load (16:00-20:00)', bids: 45, vol: '80 MWh', time: '1h 20m' },
                            { name: 'Night Load (20:00-00:00)', bids: 8, vol: '500 MWh', time: '5h 20m' },
                        ].map((auction, i) => (
                            <div key={i} className="p-3 bg-secondary/10 border border-border/50 rounded-xl space-y-2">
                                <div className="flex justify-between items-center">
                                    <span className="text-xs font-bold text-foreground">{auction.name}</span>
                                    <span className="text-[10px] bg-primary/20 text-primary px-2 py-0.5 rounded-full px-2">{auction.time} left</span>
                                </div>
                                <div className="flex justify-between text-xs">
                                    <span className="text-muted-foreground">Volume: {auction.vol}</span>
                                    <span className="text-muted-foreground">{auction.bids} Bids active</span>
                                </div>
                                <button className="w-full py-1.5 bg-primary/10 hover:bg-primary/20 text-primary text-xs font-bold rounded-lg transition-colors">
                                    PLACE BID
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Futures & PPA Sections */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="glass-card p-6">
                    <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                        <TrendingUp size={20} className="text-green-500" />
                        Quarterly Futures Performance
                    </h3>
                    <div className="space-y-4">
                        <div className="h-[200px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={contractData}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                                    <XAxis dataKey="period" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                                    <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                                    <Tooltip
                                        contentStyle={{ backgroundColor: "hsl(var(--card))", borderColor: "hsl(var(--border))", borderRadius: "8px" }}
                                    />
                                    <Bar dataKey="price" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                        <div className="grid grid-cols-4 gap-2">
                            {contractData.map((d, i) => (
                                <div key={i} className="text-center">
                                    <p className="text-[10px] text-muted-foreground uppercase">{d.period}</p>
                                    <p className="text-sm font-bold">{d.price}</p>
                                    <p className={`text-[10px] ${d.change.startsWith('+') ? 'text-green-500' : 'text-red-500'}`}>{d.change}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="glass-card p-6">
                    <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                        <ArrowRightLeft size={20} className="text-blue-500" />
                        Direct PPA Contracts
                    </h3>
                    <div className="space-y-3">
                        {[
                            { client: 'City Transit Authority', rate: '0.085', volume: '15,000 MWh/yr', type: 'Fixed', status: 'Active' },
                            { client: 'Industrial Hub X', rate: '0.082', volume: '50,000 MWh/yr', type: 'Index', status: 'Pending Renewal' },
                            { client: 'Regional Hospital Group', rate: '0.088', volume: '8,000 MWh/yr', type: 'Fixed', status: 'Active' },
                        ].map((ppa, i) => (
                            <div key={i} className="flex items-center justify-between p-4 bg-secondary/5 rounded-2xl border border-border/30">
                                <div className="flex items-center gap-4">
                                    <div className="p-2 bg-blue-500/10 rounded-xl">
                                        <Factory size={18} className="text-blue-500" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold text-foreground">{ppa.client}</p>
                                        <p className="text-xs text-muted-foreground">{ppa.volume} | {ppa.type}</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="text-sm font-bold text-foreground">{ppa.rate} ETH</p>
                                    <p className={`text-[10px] font-medium ${ppa.status === 'Active' ? 'text-green-500' : 'text-yellow-500'}`}>{ppa.status}</p>
                                </div>
                            </div>
                        ))}
                        <button className="w-full py-3 mt-2 border border-dashed border-primary/50 text-primary text-sm font-bold rounded-xl hover:bg-primary/5 transition-all">
                            + INITIATE NEW PPA PROPOSAL
                        </button>
                    </div>
                </div>
            </div>

            {/* Trading Summary Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="glass-card p-4">
                    <p className="text-[10px] uppercase tracking-wider text-muted-foreground mb-1">Market Position</p>
                    <p className="text-lg font-bold text-foreground">+250 MWh</p>
                </div>
                <div className="glass-card p-4">
                    <p className="text-[10px] uppercase tracking-wider text-muted-foreground mb-1">Unrealized P&L</p>
                    <p className="text-lg font-bold text-green-500">12.45 ETH</p>
                </div>
                <div className="glass-card p-4">
                    <p className="text-[10px] uppercase tracking-wider text-muted-foreground mb-1">Market Share</p>
                    <p className="text-lg font-bold text-foreground">1.2%</p>
                </div>
                <div className="glass-card p-4">
                    <p className="text-[10px] uppercase tracking-wider text-muted-foreground mb-1">Settlement Status</p>
                    <p className="text-lg font-bold text-blue-500">Processing</p>
                </div>
            </div>
        </div>
    );
}

