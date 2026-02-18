import { Routes, Route, Link, useLocation } from 'react-router-dom';
import ComplianceTracker from '../../components/dashboards/ComplianceTracker';
import MarketSurveillance from '../../components/dashboards/MarketSurveillance';
import { useAuthStore } from '../../store/authStore';
import {
    Activity,
    FileText,
    Scale,
    Shield,
    Users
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

export default function RegulatorDashboard() {
    const { user } = useAuthStore();
    const location = useLocation();
    const currentTab = location.pathname.split('/').pop() || 'overview';
    const activeTab = currentTab === 'regulator' ? 'overview' : currentTab;

    // Mock Data
    const marketVolumeData = [
        { time: '00:00', volume: 1200, compliance: 100 },
        { time: '04:00', volume: 1500, compliance: 99 },
        { time: '08:00', volume: 2800, compliance: 98 },
        { time: '12:00', volume: 3500, compliance: 97 },
        { time: '16:00', volume: 3100, compliance: 99 },
        { time: '20:00', volume: 2200, compliance: 100 },
    ];

    const complianceData = [
        { name: 'Compliant', value: 850, color: '#22c55e' },
        { name: 'Minor Issues', value: 120, color: '#eab308' },
        { name: 'Non-Compliant', value: 30, color: '#ef4444' },
    ];

    const stats = [
        { label: 'Market Stability', value: '98.5%', change: '+0.5%', icon: Scale, color: 'text-primary' },
        { label: 'Active Participants', value: '1,250', change: '+12%', icon: Users, color: 'text-blue-500' },
        { label: 'Compliance Rate', value: '96.2%', change: '+1.8%', icon: Shield, color: 'text-green-500' },
        { label: 'Pending Reports', value: '8', change: '-2', icon: FileText, color: 'text-yellow-500' },
    ];

    const recentAudits = [
        { id: 1, entity: 'Solar Farm A', type: 'Annual Audit', status: 'Passed', date: '2026-06-15' },
        { id: 2, entity: 'Grid Operator West', type: 'Safety Inspection', status: 'Passed', date: '2026-06-14' },
        { id: 3, entity: 'Wind Co. Ltd', type: 'Financial Review', status: 'Flagged', date: '2026-06-12' },
    ];

    return (
        <div className="min-h-screen space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold">Regulator Dashboard</h1>
                    <p className="text-sm text-muted-foreground">Market oversight and compliance monitoring</p>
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
                        { name: 'Overview', path: '/regulator' },
                        { name: 'Compliance', path: '/regulator/compliance' },
                        { name: 'Market Oversight', path: '/regulator/oversight' },
                        { name: 'Reporting', path: '/regulator/reporting' }
                    ].map((tab) => (
                        <Link
                            key={tab.name}
                            to={tab.path}
                            className={`pb-3 px-1 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${(tab.path === '/regulator' && activeTab === 'overview') || (activeTab === tab.path.split('/').pop())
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
                <Route index element={<RegulatorOverview stats={stats} marketVolumeData={marketVolumeData} complianceData={complianceData} recentAudits={recentAudits} />} />
                <Route path="compliance" element={<ComplianceTracker />} />
                <Route path="oversight" element={<MarketSurveillance />} />
                <Route path="reporting" element={<ReportingView />} />
            </Routes>
        </div>
    );
}

function RegulatorOverview({ stats, marketVolumeData, complianceData, recentAudits }: { stats: any[], marketVolumeData: any[], complianceData: any[], recentAudits: any[] }) {
    return (
        <main className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {stats.map((stat: any, index: number) => (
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
                <div className="lg:col-span-2 glass-card p-5">
                    <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
                        <Activity size={16} className="text-primary" />
                        Market Activity & Compliance
                    </h3>
                    <div className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={marketVolumeData}>
                                <defs>
                                    <linearGradient id="colorVol" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                                <XAxis dataKey="time" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                                <Tooltip
                                    contentStyle={{ backgroundColor: "hsl(var(--card))", borderColor: "hsl(var(--border))", borderRadius: "8px" }}
                                />
                                <Area type="monotone" dataKey="volume" stroke="hsl(var(--primary))" fillOpacity={1} fill="url(#colorVol)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="glass-card p-5">
                    <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
                        <Scale size={16} className="text-primary" />
                        Compliance Breakdown
                    </h3>
                    <div className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={complianceData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={90}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {complianceData.map((entry: any, index: number) => (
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
            </div>

            <div className="glass-card p-5">
                <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
                    <FileText size={16} className="text-blue-500" />
                    Recent Audits & Inspections
                </h3>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="text-xs text-muted-foreground uppercase bg-secondary/10">
                            <tr>
                                <th className="px-4 py-3 rounded-l-lg">Entity</th>
                                <th className="px-4 py-3">Audit Type</th>
                                <th className="px-4 py-3">Status</th>
                                <th className="px-4 py-3 rounded-r-lg">Date</th>
                            </tr>
                        </thead>
                        <tbody>
                            {recentAudits.map((audit: any) => (
                                <tr key={audit.id} className="border-b border-border/50 hover:bg-secondary/5 transition-colors">
                                    <td className="px-4 py-3 font-medium">{audit.entity}</td>
                                    <td className="px-4 py-3 text-muted-foreground">{audit.type}</td>
                                    <td className="px-4 py-3">
                                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${audit.status === 'Passed' ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'
                                            }`}>
                                            {audit.status}
                                        </span>
                                    </td>
                                    <td className="px-4 py-3 text-muted-foreground">{audit.date}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </main>
    );
}

function ReportingView() {
    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="glass-card p-10 flex flex-col items-center justify-center text-center border-t border-border/50">
                <FileText size={48} className="text-yellow-500 mb-4" />
                <h3 className="text-xl font-bold mb-2">Automated Regulatory Reporting</h3>
                <p className="text-muted-foreground max-w-md">Generate and export comprehensive compliance reports for multi-jurisdictional oversight.</p>
                <button className="mt-6 px-6 py-2 bg-primary text-white rounded-lg font-bold hover:opacity-90 transition-all">GENERATE Q1 2026 REPORT</button>
            </div>
        </div>
    );
}
