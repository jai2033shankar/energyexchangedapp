import { useState } from 'react';
import { useAuthStore } from '../../store/authStore';
import {
    Zap,
    Activity,
    TrendingUp,
    BarChart3,
    Leaf,
    DollarSign
} from 'lucide-react';
import { AreaChart, Area, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import Marketplace from '../../components/Marketplace';
import BillingHistory from '../../components/BillingHistory';
import EnergyOptimization from '../../components/EnergyOptimization';

export default function ConsumerDashboard() {
    const { user } = useAuthStore();
    const [activeTab, setActiveTab] = useState('overview');

    // Mock data
    const consumptionData = [
        { time: '00:00', consumption: 1.5 },
        { time: '06:00', consumption: 2.8 },
        { time: '09:00', consumption: 1.9 },
        { time: '12:00', consumption: 2.5 },
        { time: '15:00', consumption: 2.2 },
        { time: '18:00', consumption: 3.8 },
        { time: '21:00', consumption: 2.5 },
    ];

    const energyMixData = [
        { name: 'Solar', value: 45, color: '#eab308' },
        { name: 'Wind', value: 30, color: '#3b82f6' },
        { name: 'Grid', value: 25, color: '#64748b' },
    ];

    const stats = [
        { label: 'Monthly Consumption', value: '285 kWh', change: '-8%', icon: Zap, color: 'text-primary' },
        { label: 'Current Cost', value: '$128', change: '-12%', icon: DollarSign, color: 'text-energy-green' },
        { label: 'Avg Price/kWh', value: '$0.45', change: '+3%', icon: TrendingUp, color: 'text-yellow-500' },
        { label: 'Carbon Saved', value: '32 kg', change: '+15%', icon: Leaf, color: 'text-energy-green' },
    ];

    return (
        <div className="min-h-screen space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold">Consumer Dashboard</h1>
                    <p className="text-sm text-muted-foreground">Manage consumption an purchases</p>
                </div>
                <div className="flex items-center gap-4">
                    <div className="text-right hidden md:block">
                        <p className="text-sm text-muted-foreground">Welcome back,</p>
                        <p className="font-semibold text-foreground">{user?.name}</p>
                    </div>
                </div>
            </div>

            {/* Navigation Tabs */}
            <div className="border-b border-border/50">
                <nav className="flex space-x-6 overflow-x-auto">
                    {['Overview', 'Marketplace', 'Billing', 'Optimization'].map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab.toLowerCase())}
                            className={`pb-3 px-1 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${activeTab === tab.toLowerCase()
                                    ? 'border-primary text-primary'
                                    : 'border-transparent text-muted-foreground hover:text-foreground'
                                }`}
                        >
                            {tab}
                        </button>
                    ))}
                </nav>
            </div>

            <main className="space-y-6">
                {activeTab === 'overview' && (
                    <>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                            {stats.map((stat, index) => (
                                <div key={index} className="glass-card p-5">
                                    <div className="flex items-start justify-between mb-4">
                                        <div className={`p-2 rounded-lg bg-secondary/10 ${stat.color}`}>
                                            <stat.icon size={20} />
                                        </div>
                                        <span className={`text-xs font-semibold ${stat.change.startsWith('-') ? 'text-energy-green' : 'text-foreground'}`}>
                                            {stat.change}
                                        </span>
                                    </div>
                                    <p className="text-xs text-muted-foreground uppercase tracking-wider">{stat.label}</p>
                                    <p className="text-2xl font-bold text-foreground mt-1">{stat.value}</p>
                                </div>
                            ))}
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                            <div className="glass-card p-5 lg:col-span-2">
                                <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
                                    <Activity size={16} className="text-primary" />
                                    Daily Consumption (kWh)
                                </h3>
                                <ResponsiveContainer width="100%" height={300}>
                                    <AreaChart data={consumptionData}>
                                        <defs>
                                            <linearGradient id="colorConsumption" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                                                <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                                            </linearGradient>
                                        </defs>
                                        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                                        <XAxis dataKey="time" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                                        <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                                        <Tooltip
                                            contentStyle={{ backgroundColor: "hsl(var(--card))", borderColor: "hsl(var(--border))", borderRadius: "8px" }}
                                            itemStyle={{ color: "hsl(var(--foreground))" }}
                                        />
                                        <Area type="monotone" dataKey="consumption" stroke="hsl(var(--primary))" strokeWidth={2} fillOpacity={1} fill="url(#colorConsumption)" />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>

                            <div className="glass-card p-5">
                                <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
                                    <BarChart3 size={16} className="text-blue-500" />
                                    Energy Sources
                                </h3>
                                <ResponsiveContainer width="100%" height={250}>
                                    <PieChart>
                                        <Pie
                                            data={energyMixData}
                                            cx="50%"
                                            cy="50%"
                                            innerRadius={60}
                                            outerRadius={80}
                                            paddingAngle={5}
                                            dataKey="value"
                                        >
                                            {energyMixData.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={entry.color} stroke="transparent" />
                                            ))}
                                        </Pie>
                                        <Tooltip
                                            contentStyle={{ backgroundColor: "hsl(var(--card))", borderColor: "hsl(var(--border))", borderRadius: "8px" }}
                                        />
                                    </PieChart>
                                </ResponsiveContainer>
                                <div className="mt-4 space-y-2">
                                    {energyMixData.map((item, i) => (
                                        <div key={i} className="flex items-center justify-between text-sm">
                                            <div className="flex items-center gap-2">
                                                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                                                <span className="text-muted-foreground">{item.name}</span>
                                            </div>
                                            <span className="font-medium text-foreground">{item.value}%</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </>
                )}

                {activeTab === 'marketplace' && <Marketplace />}
                {activeTab === 'billing' && <BillingHistory />}
                {activeTab === 'optimization' && <EnergyOptimization />}
            </main>
        </div>
    );
}
