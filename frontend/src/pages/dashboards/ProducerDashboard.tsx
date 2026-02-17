import { useState } from 'react';
import { useAuthStore } from '../../store/authStore';
import {
    Zap,
    TrendingUp,
    DollarSign,
    Activity,
    Factory,
    Grid3x3,
    BarChart3,
    AlertCircle,
    LogOut,
    Settings,
} from 'lucide-react';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer
} from 'recharts';

export default function ProducerDashboard() {
    const { user, logout } = useAuthStore();
    const [activeTab, setActiveTab] = useState('overview');

    // Mock data
    const productionData = [
        { time: '00:00', production: 450, capacity: 500 },
        { time: '04:00', production: 420, capacity: 500 },
        { time: '08:00', production: 480, capacity: 500 },
        { time: '12:00', production: 500, capacity: 500 },
        { time: '16:00', production: 490, capacity: 500 },
        { time: '20:00', production: 470, capacity: 500 },
    ];

    const revenueData = [
        { month: 'Jan', revenue: 45000, forecast: 47000 },
        { month: 'Feb', revenue: 52000, forecast: 54000 },
        { month: 'Mar', revenue: 48000, forecast: 50000 },
        { month: 'Apr', revenue: 55000, forecast: 57000 },
        { month: 'May', revenue: 58000, forecast: 60000 },
        { month: 'Jun', revenue: 62000, forecast: 65000 },
    ];

    const assetPerformance = [
        { asset: 'Plant A', efficiency: 94, uptime: 98, output: 250 },
        { asset: 'Plant B', efficiency: 91, uptime: 96, output: 180 },
        { asset: 'Plant C', efficiency: 88, uptime: 94, output: 120 },
    ];

    const stats = [
        { label: 'Total Capacity', value: '500 MW', change: '+5%', icon: Factory, color: 'text-primary-500' },
        { label: 'Current Output', value: '462 MW', change: '+8%', icon: Zap, color: 'text-accent-500' },
        { label: 'Monthly Revenue', value: '$62K', change: '+12%', icon: DollarSign, color: 'text-green-500' },
        { label: 'Grid Status', value: 'Online', change: '100%', icon: Grid3x3, color: 'text-green-400' },
    ];

    const wholesaleTrades = [
        { id: 1, buyer: 'Grid Operator A', amount: '100 MW', price: '$0.08/kWh', total: '$8,000', status: 'Active' },
        { id: 2, buyer: 'Utility Company B', amount: '75 MW', price: '$0.09/kWh', total: '$6,750', status: 'Active' },
        { id: 3, buyer: 'Industrial Consumer', amount: '50 MW', price: '$0.085/kWh', total: '$4,250', status: 'Pending' },
    ];

    const alerts = [
        { id: 1, type: 'warning', message: 'Plant B efficiency dropped to 91%', time: '2 hours ago' },
        { id: 2, type: 'info', message: 'Scheduled maintenance for Plant C tomorrow', time: '5 hours ago' },
        { id: 3, type: 'success', message: 'New wholesale contract signed', time: '1 day ago' },
    ];

    return (
        <div className="min-h-screen">
            {/* Header */}
            <header className="glass-strong border-b border-dark-700">
                <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-display font-bold gradient-text">Energy Exchange</h1>
                        <p className="text-sm text-dark-400">Producer Dashboard</p>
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
                        {['Overview', 'Wholesale Trading', 'Asset Management', 'Grid Integration'].map((tab) => (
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
                            {/* Production vs Capacity */}
                            <div className="card">
                                <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                                    <Activity className="text-primary-500" size={24} />
                                    Production vs Capacity
                                </h3>
                                <ResponsiveContainer width="100%" height={300}>
                                    <AreaChart data={productionData}>
                                        <defs>
                                            <linearGradient id="colorProduction" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="#22c55e" stopOpacity={0.8} />
                                                <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                                            </linearGradient>
                                        </defs>
                                        <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                                        <XAxis dataKey="time" stroke="#94a3b8" />
                                        <YAxis stroke="#94a3b8" />
                                        <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155' }} />
                                        <Legend />
                                        <Area type="monotone" dataKey="production" stroke="#22c55e" fillOpacity={1} fill="url(#colorProduction)" name="Production (MW)" />
                                        <Line type="monotone" dataKey="capacity" stroke="#ef4444" strokeWidth={2} name="Capacity (MW)" />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>

                            {/* Revenue Forecast */}
                            <div className="card">
                                <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                                    <TrendingUp className="text-green-500" size={24} />
                                    Revenue & Forecast
                                </h3>
                                <ResponsiveContainer width="100%" height={300}>
                                    <BarChart data={revenueData}>
                                        <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                                        <XAxis dataKey="month" stroke="#94a3b8" />
                                        <YAxis stroke="#94a3b8" />
                                        <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155' }} />
                                        <Legend />
                                        <Bar dataKey="revenue" fill="#22c55e" name="Actual Revenue ($)" />
                                        <Bar dataKey="forecast" fill="#3b82f6" name="Forecast ($)" />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </div>

                        {/* Bottom Row */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            {/* Asset Performance */}
                            <div className="card">
                                <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                                    <BarChart3 className="text-accent-500" size={24} />
                                    Asset Performance
                                </h3>
                                <div className="space-y-4">
                                    {assetPerformance.map((asset, index) => (
                                        <div key={index} className="glass rounded-lg p-4">
                                            <div className="flex items-center justify-between mb-3">
                                                <h4 className="font-bold text-white">{asset.asset}</h4>
                                                <span className="text-primary-500 font-semibold">{asset.output} MW</span>
                                            </div>
                                            <div className="grid grid-cols-2 gap-4">
                                                <div>
                                                    <p className="text-dark-400 text-sm">Efficiency</p>
                                                    <p className="text-white font-bold">{asset.efficiency}%</p>
                                                </div>
                                                <div>
                                                    <p className="text-dark-400 text-sm">Uptime</p>
                                                    <p className="text-green-500 font-bold">{asset.uptime}%</p>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Alerts */}
                            <div className="card">
                                <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                                    <AlertCircle className="text-accent-500" size={24} />
                                    System Alerts
                                </h3>
                                <div className="space-y-3">
                                    {alerts.map((alert) => (
                                        <div key={alert.id} className={`glass rounded-lg p-4 border-l-4 ${alert.type === 'warning' ? 'border-accent-500' :
                                            alert.type === 'success' ? 'border-green-500' :
                                                'border-secondary-500'
                                            }`}>
                                            <p className="text-white font-semibold mb-1">{alert.message}</p>
                                            <p className="text-dark-400 text-sm">{alert.time}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </>
                )}

                {activeTab === 'wholesale-trading' && (
                    <div className="space-y-6">
                        <div className="card">
                            <h2 className="text-2xl font-bold text-white mb-6">Active Wholesale Contracts</h2>
                            <div className="space-y-4">
                                {wholesaleTrades.map((trade) => (
                                    <div key={trade.id} className="glass rounded-lg p-6">
                                        <div className="flex items-center justify-between mb-4">
                                            <div>
                                                <h3 className="text-xl font-bold text-white">{trade.buyer}</h3>
                                                <p className="text-dark-400">{trade.amount} @ {trade.price}</p>
                                            </div>
                                            <span className={`px-4 py-2 rounded-full font-semibold ${trade.status === 'Active' ? 'bg-green-500/20 text-green-500' :
                                                'bg-accent-500/20 text-accent-500'
                                                }`}>
                                                {trade.status}
                                            </span>
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <p className="text-2xl font-bold text-white">{trade.total}</p>
                                            <button className="btn-outline">View Details</button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <button className="btn-primary w-full mt-6">Create New Contract</button>
                        </div>
                    </div>
                )}

                {activeTab === 'asset-management' && (
                    <div className="space-y-6">
                        {assetPerformance.map((asset, index) => (
                            <div key={index} className="card">
                                <div className="flex items-center justify-between mb-6">
                                    <h2 className="text-2xl font-bold text-white">{asset.asset}</h2>
                                    <button className="btn-outline">
                                        <Settings className="inline mr-2" size={16} />
                                        Configure
                                    </button>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                                    <div className="glass rounded-lg p-4">
                                        <p className="text-dark-400 text-sm mb-1">Current Output</p>
                                        <p className="text-3xl font-bold text-primary-500">{asset.output} MW</p>
                                    </div>
                                    <div className="glass rounded-lg p-4">
                                        <p className="text-dark-400 text-sm mb-1">Efficiency</p>
                                        <p className="text-3xl font-bold text-white">{asset.efficiency}%</p>
                                    </div>
                                    <div className="glass rounded-lg p-4">
                                        <p className="text-dark-400 text-sm mb-1">Uptime</p>
                                        <p className="text-3xl font-bold text-green-500">{asset.uptime}%</p>
                                    </div>
                                    <div className="glass rounded-lg p-4">
                                        <p className="text-dark-400 text-sm mb-1">Status</p>
                                        <p className="text-xl font-bold text-green-500">Operational</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {activeTab === 'grid-integration' && (
                    <div className="card">
                        <h2 className="text-2xl font-bold text-white mb-6">Grid Connection Status</h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                            <div className="glass rounded-lg p-6">
                                <p className="text-dark-400 mb-2">Connection Status</p>
                                <p className="text-2xl font-bold text-green-500">Online</p>
                            </div>
                            <div className="glass rounded-lg p-6">
                                <p className="text-dark-400 mb-2">Grid Frequency</p>
                                <p className="text-2xl font-bold text-white">50.02 Hz</p>
                            </div>
                            <div className="glass rounded-lg p-6">
                                <p className="text-dark-400 mb-2">Power Factor</p>
                                <p className="text-2xl font-bold text-white">0.98</p>
                            </div>
                        </div>
                        <div className="glass rounded-lg p-6">
                            <h3 className="text-lg font-bold text-white mb-4">Interconnection Agreement</h3>
                            <p className="text-dark-400 mb-4">Agreement ID: ICA-2026-12345</p>
                            <p className="text-dark-400 mb-4">Maximum Export: 500 MW</p>
                            <p className="text-dark-400 mb-4">Compliance Status: ✅ Compliant</p>
                            <button className="btn-primary">View Full Agreement</button>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
}
