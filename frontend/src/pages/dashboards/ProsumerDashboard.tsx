import { useState } from 'react';
import { useAuthStore } from '../../store/authStore';
import {
    Zap,
    TrendingUp,
    Battery,
    Leaf,
    DollarSign,
    Activity,
    BarChart3,
    Sun,
    Wind,
    LogOut,
} from 'lucide-react';
import { LineChart, Line, AreaChart, Area, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import TradingInterface from '../../components/TradingInterface';
import DERManagement from '../../components/DERManagement';
import CarbonTracker from '../../components/CarbonTracker';

export default function ProsumerDashboard() {
    const { user, logout } = useAuthStore();
    const [activeTab, setActiveTab] = useState('overview');

    // Mock data
    const energyData = [
        { time: '00:00', production: 0, consumption: 2 },
        { time: '06:00', production: 1, consumption: 3 },
        { time: '09:00', production: 4, consumption: 2 },
        { time: '12:00', production: 6, consumption: 3 },
        { time: '15:00', production: 5, consumption: 2 },
        { time: '18:00', production: 2, consumption: 4 },
        { time: '21:00', production: 0, consumption: 3 },
    ];

    const revenueData = [
        { month: 'Jan', revenue: 450 },
        { month: 'Feb', revenue: 520 },
        { month: 'Mar', revenue: 680 },
        { month: 'Apr', revenue: 750 },
        { month: 'May', revenue: 820 },
        { month: 'Jun', revenue: 950 },
    ];

    const energyMixData = [
        { name: 'Solar', value: 65, color: '#eab308' },
        { name: 'Grid', value: 25, color: '#64748b' },
        { name: 'Battery', value: 10, color: '#22c55e' },
    ];

    const stats = [
        { label: 'Energy Produced', value: '156 kWh', change: '+12%', icon: Sun, color: 'text-accent-500' },
        { label: 'Energy Consumed', value: '98 kWh', change: '-5%', icon: Zap, color: 'text-primary-500' },
        { label: 'Net Revenue', value: '$234', change: '+18%', icon: DollarSign, color: 'text-green-500' },
        { label: 'Carbon Offset', value: '45 kg', change: '+22%', icon: Leaf, color: 'text-green-400' },
    ];

    const recentTrades = [
        { id: 1, type: 'Sell', amount: '15 kWh', price: '$0.15/kWh', total: '$2.25', time: '2 hours ago', status: 'Completed' },
        { id: 2, type: 'Buy', amount: '8 kWh', price: '$0.12/kWh', total: '$0.96', time: '5 hours ago', status: 'Completed' },
        { id: 3, type: 'Sell', amount: '22 kWh', price: '$0.14/kWh', total: '$3.08', time: '1 day ago', status: 'Completed' },
    ];

    return (
        <div className="min-h-screen">
            {/* Header */}
            <header className="glass-strong border-b border-dark-700">
                <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-display font-bold gradient-text">Energy Exchange</h1>
                        <p className="text-sm text-dark-400">Prosumer Dashboard</p>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="text-right">
                            <p className="text-sm text-dark-400">Welcome back,</p>
                            <p className="font-semibold text-white">{user?.name}</p>
                        </div>
                        <button
                            onClick={logout}
                            className="p-2 hover:bg-dark-700 rounded-lg transition-colors"
                            title="Logout"
                        >
                            <LogOut size={20} />
                        </button>
                    </div>
                </div>
            </header>

            {/* Navigation */}
            <nav className="glass border-b border-dark-700">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="flex gap-6">
                        {['Overview', 'Trading', 'DER Management', 'Carbon Footprint', 'Analytics'].map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab.toLowerCase().replace(' ', '-'))}
                                className={`py-4 px-2 font-semibold border-b-2 transition-colors ${activeTab === tab.toLowerCase().replace(' ', '-')
                                        ? 'border-primary-500 text-primary-500'
                                        : 'border-transparent text-dark-400 hover:text-white'
                                    }`}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>
                </div>
            </nav>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-6 py-8">
                {activeTab === 'overview' && (
                    <>
                        {/* Stats Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                            {stats.map((stat, index) => (
                                <div key={index} className="card">
                                    <div className="flex items-start justify-between mb-4">
                                        <div className={`p-3 rounded-lg bg-dark-800 ${stat.color}`}>
                                            <stat.icon size={24} />
                                        </div>
                                        <span className="text-sm text-green-500 font-semibold">{stat.change}</span>
                                    </div>
                                    <p className="text-dark-400 text-sm mb-1">{stat.label}</p>
                                    <p className="text-3xl font-bold text-white">{stat.value}</p>
                                </div>
                            ))}
                        </div>

                        {/* Charts Row */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                            {/* Energy Production vs Consumption */}
                            <div className="card">
                                <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                                    <Activity className="text-primary-500" size={24} />
                                    Energy Flow (24h)
                                </h3>
                                <ResponsiveContainer width="100%" height={300}>
                                    <AreaChart data={energyData}>
                                        <defs>
                                            <linearGradient id="colorProduction" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="#22c55e" stopOpacity={0.8} />
                                                <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                                            </linearGradient>
                                            <linearGradient id="colorConsumption" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8} />
                                                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                            </linearGradient>
                                        </defs>
                                        <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                                        <XAxis dataKey="time" stroke="#94a3b8" />
                                        <YAxis stroke="#94a3b8" />
                                        <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155' }} />
                                        <Legend />
                                        <Area type="monotone" dataKey="production" stroke="#22c55e" fillOpacity={1} fill="url(#colorProduction)" name="Production (kWh)" />
                                        <Area type="monotone" dataKey="consumption" stroke="#3b82f6" fillOpacity={1} fill="url(#colorConsumption)" name="Consumption (kWh)" />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>

                            {/* Revenue Trend */}
                            <div className="card">
                                <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                                    <TrendingUp className="text-green-500" size={24} />
                                    Revenue Trend
                                </h3>
                                <ResponsiveContainer width="100%" height={300}>
                                    <LineChart data={revenueData}>
                                        <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                                        <XAxis dataKey="month" stroke="#94a3b8" />
                                        <YAxis stroke="#94a3b8" />
                                        <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155' }} />
                                        <Line type="monotone" dataKey="revenue" stroke="#22c55e" strokeWidth={3} dot={{ fill: '#22c55e', r: 6 }} name="Revenue ($)" />
                                    </LineChart>
                                </ResponsiveContainer>
                            </div>
                        </div>

                        {/* Bottom Row */}
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                            {/* Energy Mix */}
                            <div className="card">
                                <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                                    <BarChart3 className="text-accent-500" size={24} />
                                    Energy Mix
                                </h3>
                                <ResponsiveContainer width="100%" height={250}>
                                    <PieChart>
                                        <Pie
                                            data={energyMixData}
                                            cx="50%"
                                            cy="50%"
                                            labelLine={false}
                                            label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                                            outerRadius={80}
                                            fill="#8884d8"
                                            dataKey="value"
                                        >
                                            {energyMixData.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={entry.color} />
                                            ))}
                                        </Pie>
                                        <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155' }} />
                                    </PieChart>
                                </ResponsiveContainer>
                            </div>

                            {/* Recent Trades */}
                            <div className="card lg:col-span-2">
                                <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                                    <Zap className="text-primary-500" size={24} />
                                    Recent Trades
                                </h3>
                                <div className="space-y-3">
                                    {recentTrades.map((trade) => (
                                        <div key={trade.id} className="glass rounded-lg p-4 flex items-center justify-between">
                                            <div className="flex items-center gap-4">
                                                <div className={`p-2 rounded-lg ${trade.type === 'Sell' ? 'bg-green-500/20 text-green-500' : 'bg-secondary-500/20 text-secondary-500'}`}>
                                                    {trade.type === 'Sell' ? <TrendingUp size={20} /> : <Zap size={20} />}
                                                </div>
                                                <div>
                                                    <p className="font-semibold text-white">{trade.type} {trade.amount}</p>
                                                    <p className="text-sm text-dark-400">{trade.time}</p>
                                                </div>
                                            </div>
                                            <div className="text-right">
                                                <p className="font-semibold text-white">{trade.total}</p>
                                                <p className="text-sm text-dark-400">{trade.price}</p>
                                            </div>
                                            <span className="px-3 py-1 rounded-full bg-green-500/20 text-green-500 text-sm font-semibold">
                                                {trade.status}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                                <button className="btn-primary w-full mt-4">View All Trades</button>
                            </div>
                        </div>
                    </>
                )}

                {activeTab === 'trading' && <TradingInterface />}
                {activeTab === 'der-management' && <DERManagement />}
                {activeTab === 'carbon-footprint' && <CarbonTracker />}

                {activeTab === 'analytics' && (
                    <div className="card text-center py-20">
                        <h2 className="text-3xl font-bold text-white mb-4">Advanced Analytics</h2>
                        <p className="text-dark-400">AI-powered insights and forecasting coming soon</p>
                    </div>
                )}
            </main>
        </div>
    );
}
