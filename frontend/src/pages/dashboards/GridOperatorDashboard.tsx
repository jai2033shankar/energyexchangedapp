import { useState } from 'react';
import { useAuthStore } from '../../store/authStore';
import {
    Zap,
    Activity,
    AlertTriangle,
    CheckCircle,
    LogOut,
} from 'lucide-react';
import { Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';

export default function GridOperatorDashboard() {
    const { user, logout } = useAuthStore();
    const [activeTab, setActiveTab] = useState('overview');

    // Mock data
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
        { label: 'Grid Load', value: '4.5 GW', change: '+5%', icon: Activity, color: 'text-primary-500' },
        { label: 'Capacity', value: '5.0 GW', change: '0%', icon: Zap, color: 'text-accent-500' },
        { label: 'Active Outages', value: '2', change: '-50%', icon: AlertTriangle, color: 'text-accent-500' },
        { label: 'Grid Health', value: '96%', change: '+2%', icon: CheckCircle, color: 'text-green-500' },
    ];

    const congestionPoints = [
        { id: 1, location: 'Substation A', severity: 'High', load: '95%', action: 'Load shedding active' },
        { id: 2, location: 'Transmission Line B', severity: 'Medium', load: '82%', action: 'Monitoring' },
        { id: 3, location: 'Distribution C', severity: 'Low', load: '68%', action: 'Normal operation' },
    ];

    const outages = [
        { id: 1, location: 'District 5', affected: 1200, duration: '2h 15m', status: 'Restoring', priority: 'High' },
        { id: 2, location: 'Industrial Zone', affected: 450, duration: '45m', status: 'Investigating', priority: 'Medium' },
    ];

    const demandResponse = [
        { program: 'Peak Shaving', participants: 1250, capacity: '125 MW', status: 'Active' },
        { program: 'Load Shifting', participants: 850, capacity: '85 MW', status: 'Standby' },
        { program: 'Emergency DR', participants: 2100, capacity: '210 MW', status: 'Standby' },
    ];

    return (
        <div className="min-h-screen">
            {/* Header */}
            <header className="glass-strong border-b border-dark-700">
                <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-display font-bold gradient-text">Energy Exchange</h1>
                        <p className="text-sm text-dark-400">Grid Operator Dashboard</p>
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
                        {['Overview', 'Load Balancing', 'Outage Management', 'Demand Response'].map((tab) => (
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
                                        <span className={`text-sm font-semibold ${stat.change.startsWith('-') ? 'text-green-500' : 'text-accent-500'}`}>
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
                            {/* Grid Load */}
                            <div className="card">
                                <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                                    <Activity className="text-primary-500" size={24} />
                                    Grid Load (24h)
                                </h3>
                                <ResponsiveContainer width="100%" height={300}>
                                    <AreaChart data={loadData}>
                                        <defs>
                                            <linearGradient id="colorLoad" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8} />
                                                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                            </linearGradient>
                                        </defs>
                                        <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                                        <XAxis dataKey="time" stroke="#94a3b8" />
                                        <YAxis stroke="#94a3b8" />
                                        <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155' }} />
                                        <Legend />
                                        <Area type="monotone" dataKey="load" stroke="#3b82f6" fillOpacity={1} fill="url(#colorLoad)" name="Load (MW)" />
                                        <Line type="monotone" dataKey="capacity" stroke="#ef4444" strokeWidth={2} name="Capacity (MW)" />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>

                            {/* Grid Health */}
                            <div className="card">
                                <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                                    <CheckCircle className="text-green-500" size={24} />
                                    Grid Health Metrics
                                </h3>
                                <ResponsiveContainer width="100%" height={300}>
                                    <RadarChart data={gridHealth}>
                                        <PolarGrid stroke="#334155" />
                                        <PolarAngleAxis dataKey="metric" stroke="#94a3b8" />
                                        <PolarRadiusAxis angle={90} domain={[0, 100]} stroke="#94a3b8" />
                                        <Radar name="Health Score" dataKey="value" stroke="#22c55e" fill="#22c55e" fillOpacity={0.6} />
                                        <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155' }} />
                                    </RadarChart>
                                </ResponsiveContainer>
                            </div>
                        </div>

                        {/* Bottom Row */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            {/* Congestion Points */}
                            <div className="card">
                                <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                                    <AlertTriangle className="text-accent-500" size={24} />
                                    Congestion Points
                                </h3>
                                <div className="space-y-3">
                                    {congestionPoints.map((point) => (
                                        <div key={point.id} className={`glass rounded-lg p-4 border-l-4 ${point.severity === 'High' ? 'border-red-500' :
                                            point.severity === 'Medium' ? 'border-accent-500' :
                                                'border-green-500'
                                            }`}>
                                            <div className="flex items-center justify-between mb-2">
                                                <h4 className="font-bold text-white">{point.location}</h4>
                                                <span className={`px-3 py-1 rounded-full text-sm font-semibold ${point.severity === 'High' ? 'bg-red-500/20 text-red-500' :
                                                    point.severity === 'Medium' ? 'bg-accent-500/20 text-accent-500' :
                                                        'bg-green-500/20 text-green-500'
                                                    }`}>
                                                    {point.severity}
                                                </span>
                                            </div>
                                            <p className="text-dark-400 text-sm mb-1">Load: {point.load}</p>
                                            <p className="text-dark-400 text-sm">{point.action}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Active Outages */}
                            <div className="card">
                                <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                                    <AlertTriangle className="text-red-500" size={24} />
                                    Active Outages
                                </h3>
                                <div className="space-y-3">
                                    {outages.map((outage) => (
                                        <div key={outage.id} className="glass rounded-lg p-4">
                                            <div className="flex items-center justify-between mb-3">
                                                <h4 className="font-bold text-white">{outage.location}</h4>
                                                <span className={`px-3 py-1 rounded-full text-sm font-semibold ${outage.priority === 'High' ? 'bg-red-500/20 text-red-500' :
                                                    'bg-accent-500/20 text-accent-500'
                                                    }`}>
                                                    {outage.priority}
                                                </span>
                                            </div>
                                            <div className="grid grid-cols-2 gap-4 mb-3">
                                                <div>
                                                    <p className="text-dark-400 text-sm">Affected</p>
                                                    <p className="text-white font-bold">{outage.affected} customers</p>
                                                </div>
                                                <div>
                                                    <p className="text-dark-400 text-sm">Duration</p>
                                                    <p className="text-white font-bold">{outage.duration}</p>
                                                </div>
                                            </div>
                                            <button className="btn-primary w-full">View Details</button>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </>
                )}

                {activeTab === 'load-balancing' && (
                    <div className="space-y-6">
                        <div className="card">
                            <h2 className="text-2xl font-bold text-white mb-6">Network Topology</h2>
                            <div className="glass rounded-lg p-8 text-center">
                                <Grid3x3 className="w-32 h-32 mx-auto mb-4 text-primary-500" />
                                <p className="text-dark-400">Interactive grid topology visualization</p>
                                <p className="text-dark-500 text-sm mt-2">Real-time network status and load distribution</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {congestionPoints.map((point) => (
                                <div key={point.id} className="card">
                                    <h3 className="text-lg font-bold text-white mb-4">{point.location}</h3>
                                    <div className="space-y-3">
                                        <div className="glass rounded-lg p-3">
                                            <p className="text-dark-400 text-sm">Current Load</p>
                                            <p className="text-2xl font-bold text-primary-500">{point.load}</p>
                                        </div>
                                        <div className="glass rounded-lg p-3">
                                            <p className="text-dark-400 text-sm">Status</p>
                                            <p className="text-white font-semibold">{point.action}</p>
                                        </div>
                                        <button className="btn-outline w-full">Adjust Load</button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {activeTab === 'outage-management' && (
                    <div className="space-y-6">
                        <div className="card">
                            <h2 className="text-2xl font-bold text-white mb-6">Outage Tracking</h2>
                            <div className="space-y-4">
                                {outages.map((outage) => (
                                    <div key={outage.id} className="glass rounded-lg p-6">
                                        <div className="flex items-center justify-between mb-4">
                                            <div>
                                                <h3 className="text-xl font-bold text-white">{outage.location}</h3>
                                                <p className="text-dark-400">Status: {outage.status}</p>
                                            </div>
                                            <span className={`px-4 py-2 rounded-full font-semibold ${outage.priority === 'High' ? 'bg-red-500/20 text-red-500' :
                                                'bg-accent-500/20 text-accent-500'
                                                }`}>
                                                {outage.priority} Priority
                                            </span>
                                        </div>
                                        <div className="grid grid-cols-3 gap-4 mb-4">
                                            <div className="glass rounded-lg p-3">
                                                <p className="text-dark-400 text-sm">Customers Affected</p>
                                                <p className="text-2xl font-bold text-white">{outage.affected}</p>
                                            </div>
                                            <div className="glass rounded-lg p-3">
                                                <p className="text-dark-400 text-sm">Duration</p>
                                                <p className="text-2xl font-bold text-white">{outage.duration}</p>
                                            </div>
                                            <div className="glass rounded-lg p-3">
                                                <p className="text-dark-400 text-sm">Crews Assigned</p>
                                                <p className="text-2xl font-bold text-primary-500">3</p>
                                            </div>
                                        </div>
                                        <div className="flex gap-3">
                                            <button className="btn-primary flex-1">Update Status</button>
                                            <button className="btn-outline flex-1">Assign Crew</button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'demand-response' && (
                    <div className="space-y-6">
                        <div className="card">
                            <h2 className="text-2xl font-bold text-white mb-6">Demand Response Programs</h2>
                            <div className="space-y-4">
                                {demandResponse.map((program, index) => (
                                    <div key={index} className="glass rounded-lg p-6">
                                        <div className="flex items-center justify-between mb-4">
                                            <div>
                                                <h3 className="text-xl font-bold text-white">{program.program}</h3>
                                                <p className="text-dark-400">{program.participants} participants</p>
                                            </div>
                                            <span className={`px-4 py-2 rounded-full font-semibold ${program.status === 'Active' ? 'bg-green-500/20 text-green-500' :
                                                'bg-dark-700 text-dark-400'
                                                }`}>
                                                {program.status}
                                            </span>
                                        </div>
                                        <div className="grid grid-cols-2 gap-4 mb-4">
                                            <div className="glass rounded-lg p-3">
                                                <p className="text-dark-400 text-sm">Available Capacity</p>
                                                <p className="text-2xl font-bold text-primary-500">{program.capacity}</p>
                                            </div>
                                            <div className="glass rounded-lg p-3">
                                                <p className="text-dark-400 text-sm">Participants</p>
                                                <p className="text-2xl font-bold text-white">{program.participants}</p>
                                            </div>
                                        </div>
                                        <button className={`w-full ${program.status === 'Active' ? 'btn-outline' : 'btn-primary'}`}>
                                            {program.status === 'Active' ? 'Deactivate' : 'Activate'} Program
                                        </button>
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
