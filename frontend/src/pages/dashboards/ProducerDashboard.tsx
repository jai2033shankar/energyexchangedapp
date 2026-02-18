import { Routes, Route, Link, useLocation } from 'react-router-dom';
import WholesaleDesk from '../../components/dashboards/WholesaleDesk';
import AssetManager from '../../components/dashboards/AssetManager';
import { useAuthStore } from '../../store/authStore';
import {
    Zap,
    TrendingUp,
    DollarSign,
    Activity,
    Factory,
    Grid3x3,
    AlertCircle,
    BarChart3,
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
    ResponsiveContainer,
    AreaChart,
    Area,
    Line
} from 'recharts';

interface ProducerOverviewProps {
    stats: any[];
    productionData: any[];
    revenueData: any[];
    assetPerformance: any[];
}

export default function ProducerDashboard() {
    const { user } = useAuthStore();
    const location = useLocation();
    const currentTab = location.pathname.split('/').pop() || 'overview';
    const activeTab = currentTab === 'producer' ? 'overview' : currentTab;

    // ... (mock data remains same)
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
        { label: 'Total Capacity', value: '500 MW', change: '+5%', icon: Factory, color: 'text-blue-500' },
        { label: 'Current Output', value: '462 MW', change: '+8%', icon: Zap, color: 'text-yellow-500' },
        { label: 'Monthly Revenue', value: '$62K', change: '+12%', icon: DollarSign, color: 'text-green-500' },
        { label: 'Grid Status', value: 'Online', change: '100%', icon: Grid3x3, color: 'text-green-400' },
    ];

    return (
        <div className="min-h-screen space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold">Producer Dashboard</h1>
                    <p className="text-sm text-muted-foreground">Monitor generation assets and grid integration</p>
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
                        { name: 'Overview', path: '/producer' },
                        { name: 'Wholesale Trading', path: '/producer/wholesale' },
                        { name: 'Asset Management', path: '/producer/assets' },
                        { name: 'Grid Integration', path: '/producer/grid' }
                    ].map((tab) => (
                        <Link
                            key={tab.name}
                            to={tab.path}
                            className={`pb-3 px-1 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${(tab.path === '/producer' && activeTab === 'overview') || (activeTab === tab.path.split('/').pop())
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
                <Route index element={<ProducerOverview stats={stats} productionData={productionData} revenueData={revenueData} assetPerformance={assetPerformance} />} />
                <Route path="wholesale" element={<WholesaleDesk />} />
                <Route path="assets" element={<AssetManager />} />
                <Route path="grid" element={<GridView />} />
            </Routes>
        </div>
    );
}

function ProducerOverview({ stats, productionData, revenueData, assetPerformance }: ProducerOverviewProps) {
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

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="glass-card p-5">
                        <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
                            <Activity size={16} className="text-primary" />
                            Production vs Capacity (MW)
                        </h3>
                        <ResponsiveContainer width="100%" height={300}>
                            <AreaChart data={productionData}>
                                <defs>
                                    <linearGradient id="colorProduction" x1="0" y1="0" x2="0" y2="1">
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
                                <Legend />
                                <Area type="monotone" dataKey="production" stroke="hsl(var(--primary))" fillOpacity={1} fill="url(#colorProduction)" />
                                <Line type="monotone" dataKey="capacity" stroke="hsl(var(--destructive))" strokeWidth={2} dot={false} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>

                    <div className="glass-card p-5">
                        <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
                            <TrendingUp size={16} className="text-green-500" />
                            Revenue Forecast
                        </h3>
                        <ResponsiveContainer width="100%" height={300}>
                            <BarChart data={revenueData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                                <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                                <Tooltip
                                    contentStyle={{ backgroundColor: "hsl(var(--card))", borderColor: "hsl(var(--border))", borderRadius: "8px" }}
                                    cursor={{ fill: "hsl(var(--muted)/0.2)" }}
                                />
                                <Legend />
                                <Bar dataKey="revenue" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} name="Actual" />
                                <Bar dataKey="forecast" fill="hsl(var(--muted))" radius={[4, 4, 0, 0]} name="Forecast" />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2 glass-card p-5">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
                                <BarChart3 size={16} className="text-blue-500" />
                                Asset Performance
                            </h3>
                            <button className="text-xs text-primary hover:text-primary/80">View All Assets</button>
                        </div>
                        <div className="space-y-3">
                            {assetPerformance.map((asset, index) => (
                                <div key={index} className="p-3 bg-secondary/5 rounded-lg border border-border/50 flex flex-col md:flex-row md:items-center justify-between gap-4">
                                    <div className="flex items-center gap-3">
                                        <div className="p-2 bg-background border border-border rounded-md">
                                            <Factory size={18} className="text-muted-foreground" />
                                        </div>
                                        <div>
                                            <p className="font-semibold text-sm">{asset.asset}</p>
                                            <p className="text-xs text-muted-foreground">Output: {asset.output} MW</p>
                                        </div>
                                    </div>
                                    <div className="flex gap-6 text-sm">
                                        <div>
                                            <span className="text-muted-foreground text-xs block">Efficiency</span>
                                            <span className={`font-medium ${asset.efficiency > 90 ? 'text-green-500' : 'text-yellow-500'}`}>{asset.efficiency}%</span>
                                        </div>
                                        <div>
                                            <span className="text-muted-foreground text-xs block">Uptime</span>
                                            <span className="font-medium text-foreground">{asset.uptime}%</span>
                                        </div>
                                        <div>
                                            <span className="text-muted-foreground text-xs block">Status</span>
                                            <span className="font-medium text-green-500">Active</span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="glass-card p-5">
                        <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
                            <AlertCircle size={16} className="text-red-500" />
                            System Alerts
                        </h3>
                        <div className="space-y-3">
                            <div className="p-3 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
                                <div className="flex items-start gap-2">
                                    <AlertCircle size={16} className="text-yellow-500 shrink-0 mt-0.5" />
                                    <div>
                                        <p className="text-xs font-semibold text-yellow-600">Maintenance Warning</p>
                                        <p className="text-xs text-muted-foreground mt-1">Plant B efficiency below optimal threshold.</p>
                                    </div>
                                </div>
                            </div>
                            <div className="p-3 bg-blue-500/10 border border-blue-500/20 rounded-lg">
                                <div className="flex items-start gap-2">
                                    <Settings size={16} className="text-blue-500 shrink-0 mt-0.5" />
                                    <div>
                                        <p className="text-xs font-semibold text-blue-600">Calibration Update</p>
                                        <p className="text-xs text-muted-foreground mt-1">Scheduled for tomorrow.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </>
        </main>
    );
}


function GridView() {
    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="glass-card p-6">
                <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                    <Zap size={20} className="text-primary" />
                    Grid Interaction Stats
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="p-6 bg-primary/5 rounded-2xl border border-primary/20">
                        <h4 className="text-sm font-black uppercase tracking-widest mb-4">Total Energy Exported</h4>
                        <p className="text-3xl font-black text-foreground">1,240 <span className="text-sm font-normal text-muted-foreground">MWh</span></p>
                    </div>
                    <div className="p-6 bg-blue-500/5 rounded-2xl border border-blue-500/20">
                        <h4 className="text-sm font-black uppercase tracking-widest mb-4">Current Feed-in Rate</h4>
                        <p className="text-3xl font-black text-foreground">0.082 <span className="text-sm font-normal text-muted-foreground">ETH/MWh</span></p>
                    </div>
                </div>
            </div>
        </div>
    );
}
