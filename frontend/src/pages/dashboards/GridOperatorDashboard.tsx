import { Routes, Route, Link, useLocation } from 'react-router-dom';
import NetworkTopology from '../../components/dashboards/NetworkTopology';
import OutageCenter from '../../components/dashboards/OutageCenter';
import { useAuthStore } from '../../store/authStore';
import {
    Zap,
    Activity,
    AlertTriangle,
    CheckCircle
} from 'lucide-react';
import { Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';

export default function GridOperatorDashboard() {
    const { user } = useAuthStore();
    const location = useLocation();
    const currentTab = location.pathname.split('/').pop() || 'overview';
    const activeTab = currentTab === 'grid-operator' ? 'overview' : currentTab;

    // ... (mock data remains same)
    const loadData = [
        { time: '00:00', load: 3200, capacity: 5000 },
        { time: '04:00', load: 2800, capacity: 5000 },
        { time: '08:00', load: 4200, capacity: 5000 },
        { time: '12:00', load: 4800, capacity: 5000 },
        { time: '16:00', load: 4500, capacity: 5000 },
        { time: '20:00', load: 4100, capacity: 5000 },
    ];

    const gridHealth = [
        { metric: 'Voltage', value: 98 },
        { metric: 'Frequency', value: 99 },
        { metric: 'Load Balance', value: 92 },
        { metric: 'Reliability', value: 97 },
        { metric: 'Efficiency', value: 94 },
    ];

    const stats = [
        { label: 'Grid Load', value: '4.5 GW', change: '+5%', icon: Activity, color: 'text-primary' },
        { label: 'Capacity', value: '5.0 GW', change: '0%', icon: Zap, color: 'text-blue-500' },
        { label: 'Active Outages', value: '2', change: '-50%', icon: AlertTriangle, color: 'text-yellow-500' },
        { label: 'Grid Health', value: '96%', change: '+2%', icon: CheckCircle, color: 'text-green-500' },
    ];

    const congestionPoints = [
        { id: 1, location: 'Substation A', severity: 'High', load: '95%', action: 'Load shedding active' },
        { id: 2, location: 'Transmission Line B', severity: 'Medium', load: '82%', action: 'Monitoring' },
        { id: 3, location: 'Distribution C', severity: 'Low', load: '68%', action: 'Normal operation' },
    ];

    return (
        <div className="min-h-screen space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold">Grid Operator Dashboard</h1>
                    <p className="text-sm text-muted-foreground">Monitor grid stability and load balancing</p>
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
                        { name: 'Overview', path: '/grid-operator' },
                        { name: 'Load Balancing', path: '/grid-operator/load' },
                        { name: 'Outage Management', path: '/grid-operator/outages' },
                        { name: 'Demand Response', path: '/grid-operator/demand' }
                    ].map((tab) => (
                        <Link
                            key={tab.name}
                            to={tab.path}
                            className={`pb-3 px-1 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${(tab.path === '/grid-operator' && activeTab === 'overview') || (activeTab === tab.path.split('/').pop())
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
                <Route index element={<GridOverview stats={stats} loadData={loadData} gridHealth={gridHealth} congestionPoints={congestionPoints} />} />
                <Route path="load" element={<NetworkTopology />} />
                <Route path="outages" element={<OutageCenter />} />
                <Route path="demand" element={<DemandResponseView />} />
            </Routes>
        </div>
    );
}

function GridOverview({ stats, loadData, gridHealth, congestionPoints }: { stats: any[], loadData: any[], gridHealth: any[], congestionPoints: any[] }) {
    return (
        <main className="space-y-6">
            <>
                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {stats.map((stat, index) => (
                        <div key={index} className="glass-card p-5">
                            <div className="flex items-start justify-between mb-4">
                                <div className={`p-2 rounded-lg bg-secondary/10 ${stat.color}`}>
                                    <stat.icon size={20} />
                                </div>
                                <span className={`text-xs font-semibold text-green-500`}>
                                    {stat.change}
                                </span>
                            </div>
                            <p className="text-xs text-muted-foreground uppercase tracking-wider">{stat.label}</p>
                            <p className="text-2xl font-bold text-foreground mt-1">{stat.value}</p>
                        </div>
                    ))}
                </div>

                {/* Charts Row */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Grid Load */}
                    <div className="glass-card p-5">
                        <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
                            <Activity size={16} className="text-primary" />
                            Grid Load (24h)
                        </h3>
                        <ResponsiveContainer width="100%" height={300}>
                            <AreaChart data={loadData}>
                                <defs>
                                    <linearGradient id="colorLoad" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                                <XAxis dataKey="time" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                                <Tooltip
                                    contentStyle={{ backgroundColor: "hsl(var(--card))", borderColor: "hsl(var(--border))", borderRadius: "8px" }}
                                    labelStyle={{ color: "hsl(var(--foreground))" }}
                                />
                                <Legend />
                                <Area type="monotone" dataKey="load" stroke="hsl(var(--primary))" fillOpacity={1} fill="url(#colorLoad)" name="Current Load (MW)" />
                                <Line type="monotone" dataKey="capacity" stroke="hsl(var(--destructive))" strokeWidth={2} dot={false} name="Max Capacity (MW)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>

                    {/* Grid Health */}
                    <div className="glass-card p-5">
                        <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
                            <CheckCircle size={16} className="text-green-500" />
                            Grid Health Metrics
                        </h3>
                        <ResponsiveContainer width="100%" height={300}>
                            <RadarChart outerRadius={90} data={gridHealth}>
                                <PolarGrid stroke="hsl(var(--border))" />
                                <PolarAngleAxis dataKey="metric" tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }} />
                                <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="hsl(var(--border))" />
                                <Radar name="Health Score" dataKey="value" stroke="hsl(var(--primary))" fill="hsl(var(--primary))" fillOpacity={0.6} />
                                <Tooltip
                                    contentStyle={{ backgroundColor: "hsl(var(--card))", borderColor: "hsl(var(--border))", borderRadius: "8px" }}
                                />
                            </RadarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Recent Alerts */}
                <div className="glass-card p-5">
                    <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
                        <AlertTriangle size={16} className="text-yellow-500" />
                        Congestion Alerts
                    </h3>
                    <div className="space-y-3">
                        {congestionPoints.map((point) => (
                            <div key={point.id} className="p-3 bg-secondary/5 border border-border/50 rounded-lg flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className={`w-2 h-2 rounded-full ${point.severity === 'High' ? 'bg-red-500' : point.severity === 'Medium' ? 'bg-yellow-500' : 'bg-green-500'}`} />
                                    <div>
                                        <p className="font-medium text-sm text-foreground">{point.location}</p>
                                        <p className="text-xs text-muted-foreground">{point.action}</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <span className="text-xs font-bold text-foreground">{point.load} Load</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </>
        </main>
    );
}


function DemandResponseView() {
    return (
        <div className="glass-card p-10 flex flex-col items-center justify-center text-center">
            <Zap size={48} className="text-muted-foreground mb-4" />
            <h3 className="text-xl font-bold mb-2">Demand Response Terminal</h3>
            <p className="text-muted-foreground max-w-md">Deploy load reduction events and monitor real-time consumer participation metrics.</p>
        </div>
    );
}
