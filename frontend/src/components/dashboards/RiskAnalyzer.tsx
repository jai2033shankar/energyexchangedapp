import React from 'react';
import {
    ShieldAlert,
    TrendingDown,
    AlertTriangle,
    Target,
    Activity,
    BarChart3,
    PieChart as PieIcon
} from 'lucide-react';
import {
    PieChart,
    Pie,
    Cell,
    ResponsiveContainer,
    RadarChart,
    PolarGrid,
    PolarAngleAxis,
    PolarRadiusAxis,
    Radar,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend
} from 'recharts';

const riskData = [
    { subject: 'Market Volatility', A: 120, fullMark: 150 },
    { subject: 'Liquidity', A: 98, fullMark: 150 },
    { subject: 'Counterparty', A: 86, fullMark: 150 },
    { subject: 'Regulatory', A: 99, fullMark: 150 },
    { subject: 'Operational', A: 85, fullMark: 150 },
];

const concentrationData = [
    { name: 'Solar', value: 400, color: '#eab308' },
    { name: 'Wind', value: 300, color: '#3b82f6' },
    { name: 'Hydro', value: 300, color: '#22c55e' },
    { name: 'Grid Storage', value: 200, color: '#8b5cf6' },
];

const varData = [
    { day: 'Mon', var: 2400 },
    { day: 'Tue', var: 1398 },
    { day: 'Wed', var: 9800 },
    { day: 'Thu', var: 3908 },
    { day: 'Fri', var: 4800 },
];

export default function RiskAnalyzer() {
    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Risk Summary Header */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="glass-card p-6 border-l-4 border-l-primary/50">
                    <div className="flex items-center gap-3 mb-2">
                        <Target className="text-primary" size={20} />
                        <h4 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Overall Risk Score</h4>
                    </div>
                    <div className="flex items-baseline gap-2">
                        <span className="text-3xl font-bold">72</span>
                        <span className="text-sm text-muted-foreground">/ 100</span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-2 italic">Moderately High volatility detected in DEC futures.</p>
                </div>

                <div className="glass-card p-6 border-l-4 border-l-red-500/50">
                    <div className="flex items-center gap-3 mb-2">
                        <AlertTriangle className="text-red-500" size={20} />
                        <h4 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Value at Risk (Daily)</h4>
                    </div>
                    <div className="flex items-baseline gap-2">
                        <span className="text-3xl font-bold">$12,450</span>
                        <span className="text-xs text-red-500 font-medium">+5.2% WoW</span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-2">Maximum expected loss at 95% confidence level.</p>
                </div>

                <div className="glass-card p-6 border-l-4 border-l-green-500/50">
                    <div className="flex items-center gap-3 mb-2">
                        <TrendingDown className="text-green-500" size={20} />
                        <h4 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Hedging Ratio</h4>
                    </div>
                    <div className="flex items-baseline gap-2">
                        <span className="text-3xl font-bold">84%</span>
                        <span className="text-xs text-green-500 font-medium">Optimal</span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-2">Portfolio is 84% shielded against broad market drops.</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Risk Profile Radar */}
                <div className="glass-card p-6">
                    <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                        <ShieldAlert className="text-primary" size={20} />
                        Composite Risk Profile
                    </h3>
                    <div className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <RadarChart outerRadius={90} data={riskData}>
                                <PolarGrid stroke="hsl(var(--border))" />
                                <PolarAngleAxis dataKey="subject" tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }} />
                                <PolarRadiusAxis angle={30} domain={[0, 150]} stroke="hsl(var(--border))" />
                                <Radar
                                    name="Current Risk"
                                    dataKey="A"
                                    stroke="hsl(var(--primary))"
                                    fill="hsl(var(--primary))"
                                    fillOpacity={0.6}
                                />
                                <Tooltip
                                    contentStyle={{ backgroundColor: "hsl(var(--card))", borderColor: "hsl(var(--border))", borderRadius: "8px" }}
                                />
                            </RadarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Asset Concentration */}
                <div className="glass-card p-6">
                    <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                        <PieIcon className="text-blue-500" size={20} />
                        Asset Concentration
                    </h3>
                    <div className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={concentrationData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={70}
                                    outerRadius={90}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {concentrationData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} stroke="transparent" />
                                    ))}
                                </Pie>
                                <Tooltip
                                    contentStyle={{ backgroundColor: "hsl(var(--card))", borderColor: "hsl(var(--border))", borderRadius: "8px" }}
                                />
                                <Legend verticalAlign="bottom" height={36} />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            {/* Historical VaR Trend */}
            <div className="glass-card p-6">
                <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                    <BarChart3 className="text-yellow-500" size={20} />
                    Value at Risk (VaR) Historical Trend
                </h3>
                <div className="h-[300px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={varData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                            <XAxis dataKey="day" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                            <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                            <Tooltip
                                contentStyle={{ backgroundColor: "hsl(var(--card))", borderColor: "hsl(var(--border))", borderRadius: "8px" }}
                                cursor={{ fill: "hsl(var(--muted)/0.2)" }}
                            />
                            <Bar dataKey="var" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Risk Warnings List */}
            <div className="glass-card p-5">
                <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
                    <Activity size={16} className="text-primary" />
                    Market Anomalies & Warnings
                </h4>
                <div className="space-y-3">
                    <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-lg flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <ShieldAlert size={18} className="text-red-500" />
                            <div>
                                <p className="text-sm font-bold text-foreground">Extreme Concentration</p>
                                <p className="text-xs text-muted-foreground">Portfolio is 65% overweight in Solar Spot price (2.5x threshold).</p>
                            </div>
                        </div>
                        <button className="text-xs font-bold text-red-500 hover:underline">REBALANCE</button>
                    </div>
                    <div className="p-3 bg-yellow-500/10 border border-yellow-500/20 rounded-lg flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <AlertTriangle size={18} className="text-yellow-500" />
                            <div>
                                <p className="text-sm font-bold text-foreground">Liquidity Gap</p>
                                <p className="text-xs text-muted-foreground">Spread on Grid Capacity DEC-26 has widened by 140%.</p>
                            </div>
                        </div>
                        <button className="text-xs font-bold text-yellow-500 hover:underline">VIEW SPREADS</button>
                    </div>
                </div>
            </div>
        </div>
    );
}

