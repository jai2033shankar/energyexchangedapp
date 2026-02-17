import { useState, useEffect } from 'react';
import { useAuthStore } from '../../store/authStore';
import {
    Zap,
    TrendingDown,
    DollarSign,
    Leaf,
    ShoppingCart,
    Clock,
    Filter,
    Search,
    LogOut,
    BarChart3,
} from 'lucide-react';
import { LineChart, Line, AreaChart, Area, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import axios from 'axios';

export default function ConsumerDashboard() {
    const { user, logout } = useAuthStore();
    const [activeTab, setActiveTab] = useState('overview');
    const [marketplaceFilter, setMarketplaceFilter] = useState('all');
    const [searchTerm, setSearchTerm] = useState('');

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

    const costData = [
        { month: 'Jan', cost: 145 },
        { month: 'Feb', cost: 152 },
        { month: 'Mar', cost: 138 },
        { month: 'Apr', cost: 165 },
        { month: 'May', cost: 142 },
        { month: 'Jun', cost: 128 },
    ];

    const energyMixData = [
        { name: 'Solar', value: 45, color: '#eab308' },
        { name: 'Wind', value: 30, color: '#3b82f6' },
        { name: 'Grid', value: 25, color: '#64748b' },
    ];

    const stats = [
        { label: 'Monthly Consumption', value: '285 kWh', change: '-8%', icon: Zap, color: 'text-primary-500' },
        { label: 'Current Cost', value: '$128', change: '-12%', icon: DollarSign, color: 'text-green-500' },
        { label: 'Avg Price/kWh', value: '$0.45', change: '+3%', icon: TrendingDown, color: 'text-secondary-500' },
        { label: 'Carbon Saved', value: '32 kg', change: '+15%', icon: Leaf, color: 'text-green-400' },
    ];

    const marketplaceOffers = [
        { id: 1, seller: 'Solar Farm A', source: 'solar', price: 0.12, available: 500, location: '5 km away', rating: 4.8 },
        { id: 2, seller: 'Wind Energy Co', source: 'wind', price: 0.14, available: 300, location: '12 km away', rating: 4.9 },
        { id: 3, seller: 'Community Solar', source: 'solar', price: 0.13, available: 200, location: '3 km away', rating: 4.7 },
        { id: 4, seller: 'Green Power LLC', source: 'hydro', price: 0.11, available: 450, location: '8 km away', rating: 4.6 },
        { id: 5, seller: 'Local Prosumer', source: 'solar', price: 0.15, available: 50, location: '1 km away', rating: 5.0 },
    ];

    const recentPurchases = [
        { id: 1, seller: 'Solar Farm A', amount: '25 kWh', price: '$0.12/kWh', total: '$3.00', date: '2 days ago' },
        { id: 2, seller: 'Wind Energy Co', amount: '30 kWh', price: '$0.14/kWh', total: '$4.20', date: '5 days ago' },
        { id: 3, seller: 'Community Solar', amount: '20 kWh', price: '$0.13/kWh', total: '$2.60', date: '1 week ago' },
    ];

    const optimizationTips = [
        { title: 'Peak Hour Savings', description: 'Shift 30% of usage to off-peak hours to save $15/month', impact: 'High', savings: '$15' },
        { title: 'Solar Energy', description: 'Switch to 100% solar sources to reduce carbon by 25kg/month', impact: 'Medium', savings: '$8' },
        { title: 'Energy Efficiency', description: 'Reduce consumption by 10% through efficiency measures', impact: 'Medium', savings: '$12' },
    ];

    const filteredOffers = marketplaceOffers.filter(offer => {
        const matchesFilter = marketplaceFilter === 'all' || offer.source === marketplaceFilter;
        const matchesSearch = offer.seller.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesFilter && matchesSearch;
    });

    const handlePurchase = (offerId: number) => {
        alert(`Purchase initiated for offer ${offerId}. This would trigger a smart contract transaction.`);
    };

    return (
        <div className="min-h-screen">
            {/* Header */}
            <header className="glass-strong border-b border-dark-700">
                <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-display font-bold gradient-text">Energy Exchange</h1>
                        <p className="text-sm text-dark-400">Consumer Dashboard</p>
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
                        {['Overview', 'Marketplace', 'Billing', 'Optimization'].map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab.toLowerCase())}
                                className={`py-4 px-2 font-semibold border-b-2 transition-colors ${activeTab === tab.toLowerCase()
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
                                        <span className={`text-sm font-semibold ${stat.change.startsWith('-') ? 'text-green-500' : 'text-red-500'}`}>
                                            {stat.change}
                                        </span>
                                    </div>
                                    <p className="text-dark-400 text-sm mb-1">{stat.label}</p>
                                    <p className="text-3xl font-bold text-white">{stat.value}</p>
                                </div>
                            ))}
                        </div>

                        {/* Charts Row */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                            {/* Consumption Trend */}
                            <div className="card">
                                <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                                    <Zap className="text-primary-500" size={24} />
                                    Daily Consumption
                                </h3>
                                <ResponsiveContainer width="100%" height={300}>
                                    <AreaChart data={consumptionData}>
                                        <defs>
                                            <linearGradient id="colorConsumption" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8} />
                                                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                            </linearGradient>
                                        </defs>
                                        <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                                        <XAxis dataKey="time" stroke="#94a3b8" />
                                        <YAxis stroke="#94a3b8" />
                                        <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155' }} />
                                        <Area type="monotone" dataKey="consumption" stroke="#3b82f6" fillOpacity={1} fill="url(#colorConsumption)" name="Consumption (kWh)" />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>

                            {/* Cost Trend */}
                            <div className="card">
                                <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                                    <DollarSign className="text-green-500" size={24} />
                                    Monthly Cost
                                </h3>
                                <ResponsiveContainer width="100%" height={300}>
                                    <LineChart data={costData}>
                                        <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                                        <XAxis dataKey="month" stroke="#94a3b8" />
                                        <YAxis stroke="#94a3b8" />
                                        <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155' }} />
                                        <Line type="monotone" dataKey="cost" stroke="#22c55e" strokeWidth={3} dot={{ fill: '#22c55e', r: 6 }} name="Cost ($)" />
                                    </LineChart>
                                </ResponsiveContainer>
                            </div>
                        </div>

                        {/* Bottom Row */}
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                            {/* Energy Source Mix */}
                            <div className="card">
                                <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                                    <BarChart3 className="text-accent-500" size={24} />
                                    Energy Sources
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

                            {/* Recent Purchases */}
                            <div className="card lg:col-span-2">
                                <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                                    <ShoppingCart className="text-primary-500" size={24} />
                                    Recent Purchases
                                </h3>
                                <div className="space-y-3">
                                    {recentPurchases.map((purchase) => (
                                        <div key={purchase.id} className="glass rounded-lg p-4 flex items-center justify-between">
                                            <div>
                                                <p className="font-semibold text-white">{purchase.seller}</p>
                                                <p className="text-sm text-dark-400">{purchase.amount} • {purchase.date}</p>
                                            </div>
                                            <div className="text-right">
                                                <p className="font-semibold text-white">{purchase.total}</p>
                                                <p className="text-sm text-dark-400">{purchase.price}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </>
                )}

                {activeTab === 'marketplace' && (
                    <div className="space-y-6">
                        {/* Filters */}
                        <div className="card">
                            <div className="flex flex-col md:flex-row gap-4">
                                <div className="flex-1">
                                    <div className="relative">
                                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-dark-400" size={20} />
                                        <input
                                            type="text"
                                            placeholder="Search sellers..."
                                            value={searchTerm}
                                            onChange={(e) => setSearchTerm(e.target.value)}
                                            className="input pl-10"
                                        />
                                    </div>
                                </div>
                                <div className="flex gap-2">
                                    {['all', 'solar', 'wind', 'hydro'].map((filter) => (
                                        <button
                                            key={filter}
                                            onClick={() => setMarketplaceFilter(filter)}
                                            className={`px-4 py-2 rounded-lg font-semibold capitalize transition-colors ${marketplaceFilter === filter
                                                    ? 'bg-primary-500 text-white'
                                                    : 'bg-dark-800 text-dark-400 hover:bg-dark-700'
                                                }`}
                                        >
                                            {filter}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Marketplace Offers */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            {filteredOffers.map((offer) => (
                                <div key={offer.id} className="card-hover">
                                    <div className="flex items-start justify-between mb-4">
                                        <div>
                                            <h3 className="text-xl font-bold text-white">{offer.seller}</h3>
                                            <p className="text-dark-400 text-sm capitalize">{offer.source} Energy</p>
                                        </div>
                                        <span className="px-3 py-1 rounded-full bg-accent-500/20 text-accent-500 text-sm font-semibold">
                                            ⭐ {offer.rating}
                                        </span>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4 mb-4">
                                        <div className="glass rounded-lg p-3">
                                            <p className="text-dark-400 text-sm mb-1">Price</p>
                                            <p className="text-primary-500 font-bold text-lg">${offer.price}/kWh</p>
                                        </div>
                                        <div className="glass rounded-lg p-3">
                                            <p className="text-dark-400 text-sm mb-1">Available</p>
                                            <p className="text-white font-bold text-lg">{offer.available} kWh</p>
                                        </div>
                                    </div>

                                    <p className="text-dark-400 text-sm mb-4">📍 {offer.location}</p>

                                    <button
                                        onClick={() => handlePurchase(offer.id)}
                                        className="btn-primary w-full"
                                    >
                                        <ShoppingCart className="inline mr-2" size={16} />
                                        Purchase Energy
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {activeTab === 'billing' && (
                    <div className="space-y-6">
                        <div className="card">
                            <h2 className="text-2xl font-bold text-white mb-6">Billing History</h2>
                            <div className="space-y-3">
                                {[
                                    { month: 'June 2026', amount: '$128.45', status: 'Paid', date: 'Jul 1, 2026' },
                                    { month: 'May 2026', amount: '$142.30', status: 'Paid', date: 'Jun 1, 2026' },
                                    { month: 'April 2026', amount: '$165.20', status: 'Paid', date: 'May 1, 2026' },
                                    { month: 'March 2026', amount: '$138.90', status: 'Paid', date: 'Apr 1, 2026' },
                                ].map((bill, index) => (
                                    <div key={index} className="glass rounded-lg p-4 flex items-center justify-between">
                                        <div>
                                            <p className="font-semibold text-white">{bill.month}</p>
                                            <p className="text-sm text-dark-400">Due: {bill.date}</p>
                                        </div>
                                        <div className="flex items-center gap-4">
                                            <p className="text-2xl font-bold text-white">{bill.amount}</p>
                                            <span className="px-3 py-1 rounded-full bg-green-500/20 text-green-500 text-sm font-semibold">
                                                {bill.status}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'optimization' && (
                    <div className="space-y-6">
                        <div className="card">
                            <h2 className="text-2xl font-bold text-white mb-6">AI-Powered Recommendations</h2>
                            <div className="space-y-4">
                                {optimizationTips.map((tip, index) => (
                                    <div key={index} className="glass rounded-lg p-6">
                                        <div className="flex items-start justify-between mb-3">
                                            <div>
                                                <h3 className="text-lg font-bold text-white mb-2">{tip.title}</h3>
                                                <p className="text-dark-400">{tip.description}</p>
                                            </div>
                                            <span className={`px-3 py-1 rounded-full text-sm font-semibold ${tip.impact === 'High' ? 'bg-green-500/20 text-green-500' :
                                                    'bg-accent-500/20 text-accent-500'
                                                }`}>
                                                {tip.impact} Impact
                                            </span>
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <p className="text-green-500 font-bold text-xl">Save {tip.savings}/month</p>
                                            <button className="btn-primary">Apply Recommendation</button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
}
