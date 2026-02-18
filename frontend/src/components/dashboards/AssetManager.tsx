import React from 'react';
import {
    Factory,
    Settings,
    Tool,
    AlertTriangle,
    CheckCircle2,
    History,
    Zap,
    Wind,
    Sun,
    Activity,
    Thermometer,
    Gauge
} from 'lucide-react';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    LineChart,
    Line,
    Legend
} from 'recharts';

const efficiencyData = [
    { name: 'Jan', solar: 85, wind: 78, hydro: 92 },
    { name: 'Feb', solar: 88, wind: 82, hydro: 90 },
    { name: 'Mar', solar: 92, wind: 85, hydro: 93 },
    { name: 'Apr', solar: 95, wind: 80, hydro: 91 },
    { name: 'May', solar: 98, wind: 75, hydro: 92 },
];

const maintenanceData = [
    { asset: 'Solar Farm Alpha', status: 'Optimal', health: 98, lastService: '2026-01-15' },
    { asset: 'Wind Turbine B4', status: 'Warning', health: 65, lastService: '2025-11-20' },
    { asset: 'Hydro Plant Center', status: 'Optimal', health: 92, lastService: '2026-02-01' },
    { asset: 'Battery Bank 1', status: 'Maintenance', health: 45, lastService: '2025-09-10' },
];

export default function AssetManager() {
    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Fleet Overview Header */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {[
                    { label: 'Total Assets', val: '142', icon: <Factory size={20} className="text-primary" /> },
                    { label: 'Avg Efficiency', val: '89.4%', icon: <Gauge size={20} className="text-green-500" /> },
                    { label: 'Active Alerts', val: '3', icon: <AlertTriangle size={20} className="text-yellow-500" /> },
                    { label: 'Uptime (YTD)', val: '99.2%', icon: <Activity size={20} className="text-blue-500" /> },
                ].map((stat, i) => (
                    <div key={i} className="glass-card p-5">
                        <div className="flex justify-between items-start mb-2">
                            <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">{stat.label}</span>
                            <div className="p-1.5 bg-secondary/20 rounded-lg">{stat.icon}</div>
                        </div>
                        <p className="text-2xl font-bold">{stat.val}</p>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Asset Health Table */}
                <div className="lg:col-span-2 glass-card p-6 overflow-hidden">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-lg font-bold flex items-center gap-2">
                            <Settings size={20} className="text-primary" />
                            Generation Fleet Status
                        </h3>
                        <button className="text-xs font-bold text-primary hover:underline">VIEW ALL ASSETS</button>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="text-left border-b border-border/50">
                                    <th className="pb-4 text-xs font-bold text-muted-foreground uppercase">Asset Name</th>
                                    <th className="pb-4 text-xs font-bold text-muted-foreground uppercase">Status</th>
                                    <th className="pb-4 text-xs font-bold text-muted-foreground uppercase">Health</th>
                                    <th className="pb-4 text-xs font-bold text-muted-foreground uppercase">Last Service</th>
                                    <th className="pb-4 text-right text-xs font-bold text-muted-foreground uppercase">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border/30">
                                {maintenanceData.map((asset, i) => (
                                    <tr key={i} className="hover:bg-secondary/5 transition-colors">
                                        <td className="py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="p-1.5 bg-secondary/20 rounded-lg">
                                                    {asset.asset.includes('Solar') ? <Sun size={16} className="text-yellow-500" /> :
                                                        asset.asset.includes('Wind') ? <Wind size={16} className="text-blue-500" /> : <Zap size={16} className="text-primary" />}
                                                </div>
                                                <span className="text-sm font-medium">{asset.asset}</span>
                                            </div>
                                        </td>
                                        <td className="py-4">
                                            <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${asset.status === 'Optimal' ? 'bg-green-500/10 text-green-500' :
                                                    asset.status === 'Warning' ? 'bg-yellow-500/10 text-yellow-500' : 'bg-red-500/10 text-red-500'
                                                }`}>
                                                {asset.status.toUpperCase()}
                                            </span>
                                        </td>
                                        <td className="py-4">
                                            <div className="flex items-center gap-2">
                                                <div className="w-16 h-1.5 bg-secondary/20 rounded-full overflow-hidden">
                                                    <div
                                                        className={`h-full rounded-full ${asset.health > 80 ? 'bg-green-500' :
                                                                asset.health > 50 ? 'bg-yellow-500' : 'bg-red-500'
                                                            }`}
                                                        style={{ width: `${asset.health}%` }}
                                                    />
                                                </div>
                                                <span className="text-xs font-medium">{asset.health}%</span>
                                            </div>
                                        </td>
                                        <td className="py-4 text-xs text-muted-foreground">{asset.lastService}</td>
                                        <td className="py-4 text-right">
                                            <button className="p-2 hover:bg-primary/10 rounded-lg transition-colors group">
                                                <Tool size={16} className="text-muted-foreground group-hover:text-primary" />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Maintenance Logs */}
                <div className="glass-card p-6">
                    <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                        <History size={20} className="text-blue-500" />
                        Upcoming Tasks
                    </h3>
                    <div className="space-y-4">
                        {[
                            { task: 'Battery Calibration', due: 'In 2 days', priority: 'High', type: 'System' },
                            { task: 'Inverter Inspection', due: 'In 5 days', priority: 'Medium', type: 'Hardware' },
                            { task: 'Blade Cleaning (Wind)', due: 'In 12 days', priority: 'Low', type: 'Physical' },
                            { task: 'Firmware Update v4.2', due: 'In 14 days', priority: 'Medium', type: 'Software' },
                        ].map((task, i) => (
                            <div key={i} className="p-3 bg-secondary/5 border border-border/30 rounded-xl">
                                <div className="flex justify-between items-start mb-1">
                                    <span className="text-[10px] font-bold text-primary bg-primary/10 px-2 py-0.5 rounded-full">{task.type}</span>
                                    <span className={`text-[10px] font-bold ${task.priority === 'High' ? 'text-red-500' :
                                            task.priority === 'Medium' ? 'text-yellow-500' : 'text-blue-500'
                                        }`}>{task.priority} Priority</span>
                                </div>
                                <p className="text-sm font-bold text-foreground">{task.task}</p>
                                <p className="text-[11px] text-muted-foreground mt-1">Due {task.due}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Performance Analytics */}
            <div className="glass-card p-6">
                <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                    <Activity size={20} className="text-green-500" />
                    Asset Performance Trends
                </h3>
                <div className="h-[300px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={efficiencyData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                            <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                            <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                            <Tooltip
                                contentStyle={{ backgroundColor: "hsl(var(--card))", borderColor: "hsl(var(--border))", borderRadius: "8px" }}
                            />
                            <Legend />
                            <Line type="monotone" dataKey="solar" stroke="#eab308" strokeWidth={2} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                            <Line type="monotone" dataKey="wind" stroke="#3b82f6" strokeWidth={2} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                            <Line type="monotone" dataKey="hydro" stroke="#22c55e" strokeWidth={2} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Component Life Monitor */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="glass-card p-5 flex items-center gap-6">
                    <div className="relative h-20 w-20 flex items-center justify-center">
                        <svg className="h-full w-full rotate-[-90deg]">
                            <circle cx="40" cy="40" r="35" className="stroke-secondary/20 fill-none stroke-[8px]" />
                            <circle cx="40" cy="40" r="35" className="stroke-primary fill-none stroke-[8px]" strokeDasharray="219.9" strokeDashoffset="44" />
                        </svg>
                        <span className="absolute text-sm font-bold">80%</span>
                    </div>
                    <div>
                        <h4 className="text-sm font-bold mb-1">Inverter Fleet Life</h4>
                        <p className="text-xs text-muted-foreground mb-3">Average expected life remaining across 40 units.</p>
                        <div className="flex gap-2 text-[10px]">
                            <span className="flex items-center gap-1 text-green-500"><CheckCircle2 size={10} /> 36 Good</span>
                            <span className="flex items-center gap-1 text-yellow-500"><AlertTriangle size={10} /> 4 Replace soon</span>
                        </div>
                    </div>
                </div>

                <div className="glass-card p-5 flex items-center gap-6">
                    <div className="p-4 bg-primary/10 rounded-2xl">
                        <Thermometer size={32} className="text-primary" />
                    </div>
                    <div>
                        <h4 className="text-sm font-bold mb-1">Thermal Monitoring</h4>
                        <p className="text-xs text-muted-foreground mb-3">Substation transformer temperature is within safe limits.</p>
                        <div className="flex gap-4">
                            <div><p className="text-[10px] text-muted-foreground uppercase">Current</p><p className="text-sm font-bold">42°C</p></div>
                            <div><p className="text-[10px] text-muted-foreground uppercase">Max (24h)</p><p className="text-sm font-bold">58°C</p></div>
                            <div><p className="text-[10px] text-muted-foreground uppercase">Status</p><p className="text-[10px] font-bold text-green-500 bg-green-500/10 px-2 py-0.5 rounded-full mt-0.5">NORMAL</p></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

