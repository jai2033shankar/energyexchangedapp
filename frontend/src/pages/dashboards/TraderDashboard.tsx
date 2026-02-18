import { Routes, Route, Link, useLocation } from 'react-router-dom';
import TradingTerminal from '../../components/dashboards/TradingTerminal';
import RiskAnalyzer from '../../components/dashboards/RiskAnalyzer';
import { useAuthStore } from '../../store/authStore';
import {
    Activity,
    ArrowDownRight,
    ArrowUpRight,
    BarChart2,
    DollarSign,
    Layers,
    PieChart as PieChartIcon,
    TrendingUp,
    Wallet
} from 'lucide-react';
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell
} from 'recharts';

interface TraderOverviewProps {
    stats: any[];
    priceData: any[];
    portfolioData: any[];
    activeOrders: any[];
}

export default function TraderDashboard() {
    const { user } = useAuthStore();
    const location = useLocation();

    // Mapping of paths to tabs for the nav UI highlight
    const currentTab = location.pathname.split('/').pop() || 'overview';
    const activeTab = currentTab === 'trader' ? 'overview' : currentTab;

    // ... (rest of mock data remains same)
    const priceData = [
        { time: '09:00', price: 0.12 },
        { time: '10:00', price: 0.14 },
        { time: '11:00', price: 0.13 },
        { time: '12:00', price: 0.15 },
        { time: '13:00', price: 0.16 },
        { time: '14:00', price: 0.14 },
        { time: '15:00', price: 0.13 },
    ];

    const portfolioData = [
        { name: 'Solar Futures', value: 45, color: '#eab308' },
        { name: 'Wind Futures', value: 30, color: '#3b82f6' },
        { name: 'Spot Energy', value: 25, color: '#22c55e' },
    ];

    const stats = [
        { label: 'Portfolio Value', value: '$124,500', change: '+4.2%', icon: Wallet, color: 'text-primary' },
        { label: '24h Volume', value: '450 MWh', change: '+12%', icon: BarChart2, color: 'text-blue-500' },
        { label: 'Open Positions', value: '18', change: '2 Active', icon: Layers, color: 'text-yellow-500' },
        { label: 'Net Profit (Today)', value: '$3,240', change: '+8.5%', icon: DollarSign, color: 'text-green-500' },
    ];

    const activeOrders = [
        { id: 1, type: 'Buy', asset: 'Solar Futures (DEC)', amount: '100 MWh', price: '$0.12', status: 'Open' },
        { id: 2, type: 'Sell', asset: 'Wind Spot', amount: '50 MWh', price: '$0.14', status: 'Filled' },
        { id: 3, type: 'Buy', asset: 'Grid Capacity', amount: '200 MWh', price: '$0.11', status: 'Partially Filled' },
    ];

    return (
        <div className="min-h-screen space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold">Trader Dashboard</h1>
                    <p className="text-sm text-muted-foreground">Energy trading terminal and portfolio management</p>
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
                    {[
                        { name: 'Overview', path: '/trader' },
                        { name: 'Exchange', path: '/trader/exchange' },
                        { name: 'Portfolio', path: '/trader/portfolio' },
                        { name: 'Analytics', path: '/trader/analytics' }
                    ].map((tab) => (
                        <Link
                            key={tab.name}
                            to={tab.path}
                            className={`pb-3 px-1 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${(tab.path === '/trader' && activeTab === 'overview') || (activeTab === tab.name.toLowerCase())
                                ? 'border-primary text-primary'
                                : 'border-transparent text-muted-foreground hover:text-foreground'
                                }`}
                        >
                            {tab.name}
                        </Link>
                    ))}
                </nav>
            </div>

            <Routes>
                <Route index element={<TraderOverview stats={stats} priceData={priceData} portfolioData={portfolioData} activeOrders={activeOrders} />} />
                <Route path="exchange" element={<TradingTerminal />} />
                <Route path="portfolio" element={<RiskAnalyzer />} />
                <Route path="analytics" element={<AnalyticsView />} />
            </Routes>
        </div>
    );
}

function TraderOverview({ stats, priceData, portfolioData, activeOrders }: TraderOverviewProps) {
    return (
        <main className="space-y-6">
            <>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {stats.map((stat, index) => (
                        <div key={index} className="glass-card p-5">
                            <div className="flex items-start justify-between mb-4">
                                <div className={`p-2 rounded-lg bg-secondary/10 ${stat.color}`}>
                                    <stat.icon size={20} />
                                </div>
                                <span className={`text-xs font-semibold ${stat.change.startsWith('-') ? 'text-red-500' : 'text-green-500'}`}>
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
                            Market Price Trends (ETH/kWh)
                        </h3>
                        <ResponsiveContainer width="100%" height={300}>
                            <AreaChart data={priceData}>
                                <defs>
                                    <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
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
                                <Area type="monotone" dataKey="price" stroke="hsl(var(--primary))" fillOpacity={1} fill="url(#colorPrice)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>

                    <div className="glass-card p-5">
                        <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
                            <PieChartIcon size={16} className="text-blue-500" />
                            Portfolio Allocation
                        </h3>
                        <ResponsiveContainer width="100%" height={250}>
                            <PieChart>
                                <Pie
                                    data={portfolioData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={80}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {portfolioData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} stroke="transparent" />
                                    ))}
                                </Pie>
                                <Tooltip
                                    contentStyle={{ backgroundColor: "hsl(var(--card))", borderColor: "hsl(var(--border))", borderRadius: "8px" }}
                                />
                                <Legend />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="glass-card p-5">
                    <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
                        <Layers size={16} className="text-yellow-500" />
                        Active Orders
                    </h3>
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left">
                            <thead className="text-xs text-muted-foreground uppercase bg-secondary/10">
                                <tr>
                                    <th className="px-4 py-3 rounded-l-lg">Type</th>
                                    <th className="px-4 py-3">Asset</th>
                                    <th className="px-4 py-3">Amount</th>
                                    <th className="px-4 py-3">Price</th>
                                    <th className="px-4 py-3 rounded-r-lg">Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {activeOrders.map((order) => (
                                    <tr key={order.id} className="border-b border-border/50 hover:bg-secondary/5 transition-colors">
                                        <td className="px-4 py-3">
                                            <span className={`flex items-center gap-1 font-medium ${order.type === 'Buy' ? 'text-green-500' : 'text-red-500'
                                                }`}>
                                                {order.type === 'Buy' ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                                                {order.type}
                                            </span>
                                        </td>
                                        <td className="px-4 py-3 font-medium">{order.asset}</td>
                                        <td className="px-4 py-3 text-muted-foreground">{order.amount}</td>
                                        <td className="px-4 py-3 text-muted-foreground">{order.price}</td>
                                        <td className="px-4 py-3">
                                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${order.status === 'Filled' ? 'bg-green-500/10 text-green-500' :
                                                order.status === 'Open' ? 'bg-blue-500/10 text-blue-500' :
                                                    'bg-yellow-500/10 text-yellow-500'
                                                }`}>
                                                {order.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </>
        </main>
    );
}

function AnalyticsView() {
    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="glass-card p-6">
                <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                    <Activity size={20} className="text-yellow-500" />
                    Predictive Market Analytics
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="p-6 bg-primary/5 rounded-2xl border border-primary/20">
                        <h4 className="text-sm font-black uppercase tracking-widest mb-4">Price Prediction (24h)</h4>
                        <p className="text-3xl font-black text-foreground">0.14250 <span className="text-sm font-normal text-muted-foreground">ETH</span></p>
                        <p className="text-xs text-green-500 font-bold mt-1 flex items-center gap-1">
                            <TrendingUp size={14} /> +5.2% Confident Upswing
                        </p>
                    </div>
                    <div className="p-6 bg-blue-500/5 rounded-2xl border border-blue-500/20">
                        <h4 className="text-sm font-black uppercase tracking-widest mb-4">Volatility Forecast</h4>
                        <p className="text-3xl font-black text-foreground">LOW <span className="text-sm font-normal text-muted-foreground">Stable</span></p>
                        <p className="text-xs text-blue-500 font-bold mt-1">92% Signal Strength</p>
                    </div>
                </div>
                <div className="mt-8 p-10 flex flex-col items-center justify-center text-center border-t border-border/50">
                    <BarChart2 size={48} className="text-primary/20 mb-4" />
                    <p className="text-muted-foreground max-w-md">Advanced AI-powered regression models are currently calculating the next week's liquidity depth. Check back soon for the full interactive report.</p>
                </div>
            </div>
        </div>
    );
}
