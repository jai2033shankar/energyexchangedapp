import React from 'react';
import {
    Eye,
    AlertTriangle,
    BarChart3,
    Activity,
    Zap,
    ShieldAlert,
    TrendingUp,
    TrendingDown,
    Search,
    Download
} from 'lucide-react';
import {
    ScatterChart,
    Scatter,
    XAxis,
    YAxis,
    ZAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    LineChart,
    Line
} from 'recharts';

const priceVolatilityData = [
    { x: 10, y: 30, z: 200, name: 'Normal' },
    { x: 12, y: 35, z: 260, name: 'Normal' },
    { x: 15, y: 40, z: 400, name: 'Normal' },
    { x: 18, y: 45, z: 200, name: 'Normal' },
    { x: 20, y: 95, z: 800, name: 'ANOMALY - Pump Detected' },
    { x: 22, y: 38, z: 240, name: 'Normal' },
    { x: 25, y: 32, z: 220, name: 'Normal' },
    { x: 28, y: 15, z: 1500, name: 'ANOMALY - Flash Crash' },
];

const alertLog = [
    { id: 'AL-102', entity: 'Trader XYZ', type: 'Wash Trading', time: '14:20', severity: 'High', status: 'Under Investigation' },
    { id: 'AL-105', entity: 'Metro Pool B', type: 'Price Manipulation', time: '12:15', severity: 'Critical', status: 'Paused' },
    { id: 'AL-108', entity: 'Producer Alpha', type: 'Inaccurate Reporting', time: '09:45', severity: 'Medium', status: 'Resolved' },
];

export default function MarketSurveillance() {
    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Surveillance Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="glass-card p-6 border-l-4 border-l-primary/50">
                    <div className="flex justify-between items-start mb-4">
                        <div className="p-2 bg-primary/10 rounded-lg">
                            <Eye size={20} className="text-primary" />
                        </div>
                        <span className="text-[10px] bg-green-500/10 text-green-500 px-2 py-0.5 rounded-full font-bold">LIVE</span>
                    </div>
                    <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-1">Market Sentiment Index</h4>
                    <p className="text-3xl font-black">68/100</p>
                    <div className="flex items-center gap-1 text-green-500 text-xs mt-1">
                        <TrendingUp size={12} /> Bullish Stability
                    </div>
                </div>

                <div className="glass-card p-6 border-l-4 border-l-yellow-500/50">
                    <div className="flex justify-between items-start mb-4">
                        <div className="p-2 bg-yellow-500/10 rounded-lg">
                            <Activity size={20} className="text-yellow-500" />
                        </div>
                    </div>
                    <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-1">Volatility Coefficient</h4>
                    <p className="text-3xl font-black">2.45%</p>
                    <div className="flex items-center gap-1 text-yellow-500 text-xs mt-1">
                        <AlertTriangle size={12} /> Above Threshold (1.5%)
                    </div>
                </div>

                <div className="glass-card p-6 border-l-4 border-l-red-500/50">
                    <div className="flex justify-between items-start mb-4">
                        <div className="p-2 bg-red-500/10 rounded-lg">
                            <ShieldAlert size={20} className="text-red-500" />
                        </div>
                    </div>
                    <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-1">Detected Anomalies</h4>
                    <p className="text-3xl font-black">02</p>
                    <div className="flex items-center gap-1 text-red-500 text-xs mt-1">
                        <AlertTriangle size={12} /> Immediate Action Required
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Anomaly Detection Scatter Plot */}
                <div className="lg:col-span-2 glass-card p-6 min-h-[450px]">
                    <div className="flex justify-between items-center mb-6">
                        <div>
                            <h3 className="text-lg font-bold">Anomaly Detection Engine</h3>
                            <p className="text-sm text-muted-foreground">Price vs Volume Correlation (AI-Driven)</p>
                        </div>
                        <button className="p-2 bg-secondary/20 rounded-lg hover:bg-secondary/30 transition-colors">
                            <Search size={16} />
                        </button>
                    </div>

                    <div className="h-[350px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                                <XAxis type="number" dataKey="x" name="Price" unit=" ETH" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis type="number" dataKey="y" name="Volume" unit=" MWh" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                                <ZAxis type="number" dataKey="z" range={[60, 400]} name="Confidence" />
                                <Tooltip
                                    cursor={{ strokeDasharray: '3 3' }}
                                    contentStyle={{ backgroundColor: "hsl(var(--card))", borderColor: "hsl(var(--border))", borderRadius: "8px" }}
                                />
                                <Scatter name="Market Trades" data={priceVolatilityData} fill="hsl(var(--primary))">
                                    {priceVolatilityData.map((entry, index) => (
                                        <circle
                                            key={`cell-${index}`}
                                            cx={0} cy={0} r={0}
                                            fill={entry.name.includes('ANOMALY') ? 'hsl(var(--destructive))' : 'hsl(var(--primary))'}
                                            className={entry.name.includes('ANOMALY') ? 'animate-pulse' : ''}
                                        />
                                    ))}
                                </Scatter>
                            </ScatterChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Surveillance Alerts Log */}
                <div className="glass-card p-6">
                    <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                        <ShieldAlert size={20} className="text-red-500" />
                        Live Security Alerts
                    </h3>
                    <div className="space-y-4">
                        {alertLog.map((alert, i) => (
                            <div key={i} className={`p-4 rounded-2xl border ${alert.severity === 'Critical' ? 'bg-red-500/5 border-red-500/20' :
                                    alert.severity === 'High' ? 'bg-orange-500/5 border-orange-500/20' : 'bg-yellow-500/5 border-yellow-500/20'
                                }`}>
                                <div className="flex justify-between items-start mb-2">
                                    <span className={`text-[10px] font-black px-2 py-0.5 rounded-full ${alert.severity === 'Critical' ? 'bg-red-500 text-white' :
                                            alert.severity === 'High' ? 'bg-orange-500 text-white' : 'bg-yellow-500 text-white'
                                        }`}>
                                        {alert.severity.toUpperCase()}
                                    </span>
                                    <span className="text-[10px] text-muted-foreground font-mono">{alert.time}</span>
                                </div>
                                <p className="text-sm font-black text-foreground">{alert.type}</p>
                                <p className="text-[11px] text-muted-foreground mt-1">Entity: {alert.entity}</p>
                                <div className="flex items-center justify-between mt-3">
                                    <span className="text-[10px] font-bold text-muted-foreground">{alert.status}</span>
                                    <button className="text-[10px] font-black text-primary hover:underline">INVESTIGATE</button>
                                </div>
                            </div>
                        ))}
                    </div>
                    <button className="w-full py-3 mt-4 text-xs font-bold bg-secondary/10 hover:bg-secondary/20 rounded-xl transition-all border border-border/30 flex items-center justify-center gap-2">
                        <Download size={14} /> EXPORT FULL INCIDENT LOG
                    </button>
                </div>
            </div>

            {/* Trading Volume Heatmap (Mocked) */}
            <div className="glass-card p-6">
                <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                    <BarChart3 size={20} className="text-blue-500" />
                    Global Pool Liquidity Monitoring
                </h3>
                <div className="grid grid-cols-7 gap-2">
                    {Array.from({ length: 28 }).map((_, i) => (
                        <div key={i} className={`h-12 rounded-lg transition-all hover:scale-105 cursor-pointer ${i % 5 === 0 ? 'bg-primary shadow-lg shadow-primary/20' :
                                i % 3 === 0 ? 'bg-primary/60' :
                                    i % 2 === 0 ? 'bg-primary/30' : 'bg-secondary/10'
                            }`} title={`Pool ${i + 1}: ${Math.floor(Math.random() * 100)}% Cap`} />
                    ))}
                </div>
                <div className="flex justify-between mt-4">
                    <span className="text-[10px] text-muted-foreground uppercase">Low Activity</span>
                    <span className="text-[10px] text-muted-foreground uppercase">High Liquidity (Audit Match)</span>
                </div>
            </div>
        </div>
    );
}

