import React from 'react';
import {
    AlertOctagon,
    Users,
    Clock,
    MapPin,
    PhoneCall,
    CheckCircle2,
    Activity,
    ShieldAlert,
    Navigation,
    Calendar
} from 'lucide-react';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer
} from 'recharts';

const responseData = [
    { name: 'Jan', time: 45 },
    { name: 'Feb', time: 38 },
    { name: 'Mar', time: 32 },
    { name: 'Apr', time: 28 },
    { name: 'May', time: 25 },
];

const activeOutages = [
    { id: 'OUT-482', area: 'Downtown Sector B', customers: 1250, status: 'Dispatching', time: '14m ago', priority: 'High' },
    { id: 'OUT-483', area: 'Hillside Residential', customers: 85, status: 'Fixing', time: '1h 20m ago', priority: 'Medium' },
    { id: 'OUT-485', area: 'Industrial Port', customers: 12, status: 'Investigation', time: '5m ago', priority: 'Critical' },
];

export default function OutageCenter() {
    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Outage Status Header */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {[
                    { label: 'Active Outages', val: '3', color: 'text-red-500', icon: <AlertOctagon size={20} /> },
                    { label: 'Customers Affected', val: '1,347', color: 'text-foreground', icon: <Users size={20} /> },
                    { label: 'Avg Restoration', val: '42m', color: 'text-blue-500', icon: <Clock size={20} /> },
                    { label: 'Grid Uptime', val: '99.98%', color: 'text-green-500', icon: <CheckCircle2 size={20} /> },
                ].map((stat, i) => (
                    <div key={i} className="glass-card p-5">
                        <div className="flex justify-between items-start mb-2">
                            <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">{stat.label}</span>
                            <div className={`p-1.5 bg-secondary/20 rounded-lg ${stat.color}`}>{stat.icon}</div>
                        </div>
                        <p className={`text-2xl font-bold ${stat.color}`}>{stat.val}</p>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Active Outage List */}
                <div className="lg:col-span-2 glass-card p-6">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-lg font-bold flex items-center gap-2">
                            <ShieldAlert size={20} className="text-red-500" />
                            Active Outage Reports
                        </h3>
                        <button className="text-xs bg-red-500 hover:bg-red-600 text-white font-bold px-4 py-2 rounded-lg transition-all shadow-lg shadow-red-500/20">
                            REPORT NEW OUTAGE
                        </button>
                    </div>

                    <div className="space-y-4">
                        {activeOutages.map((outage, i) => (
                            <div key={i} className="group p-5 bg-secondary/5 border border-border/30 rounded-2xl hover:bg-secondary/10 transition-all cursor-pointer">
                                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                                    <div className="flex items-center gap-4">
                                        <div className={`p-3 rounded-xl ${outage.priority === 'Critical' ? 'bg-red-500/20 text-red-500' :
                                                outage.priority === 'High' ? 'bg-orange-500/20 text-orange-500' : 'bg-yellow-500/20 text-yellow-500'
                                            }`}>
                                            <AlertOctagon size={24} />
                                        </div>
                                        <div>
                                            <div className="flex items-center gap-2">
                                                <span className="text-xs font-black text-muted-foreground">#{outage.id}</span>
                                                <h4 className="text-sm font-bold text-foreground">{outage.area}</h4>
                                            </div>
                                            <div className="flex items-center gap-3 mt-1">
                                                <span className="text-xs text-muted-foreground flex items-center gap-1"><Users size={12} /> {outage.customers} Affected</span>
                                                <span className="text-xs text-muted-foreground flex items-center gap-1"><Clock size={12} /> {outage.time}</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <div className="text-right">
                                            <p className="text-xs font-bold text-foreground">{outage.status}</p>
                                            <p className="text-[10px] text-muted-foreground uppercase">{outage.priority} Priority</p>
                                        </div>
                                        <button className="p-2 bg-primary/10 text-primary rounded-lg group-hover:bg-primary group-hover:text-white transition-all">
                                            <Navigation size={18} />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Response Crew Status */}
                <div className="glass-card p-6">
                    <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                        <Users size={20} className="text-blue-500" />
                        Response Crews
                    </h3>
                    <div className="space-y-4">
                        {[
                            { name: 'Alpha Team', status: 'On Site', task: 'OUT-483', vol: 'Fixing' },
                            { name: 'Bravo Team', status: 'En Route', task: 'OUT-482', vol: 'Travel' },
                            { name: 'Charlie Team', status: 'Available', task: '-', vol: 'Ready' },
                            { name: 'Delta Team', status: 'Offline', task: '-', vol: 'Rest' },
                        ].map((crew, i) => (
                            <div key={i} className="flex items-center justify-between p-3 bg-secondary/5 rounded-xl border border-border/30">
                                <div className="flex items-center gap-3">
                                    <div className={`w-2 h-2 rounded-full ${crew.status === 'On Site' ? 'bg-green-500' :
                                            crew.status === 'En Route' ? 'bg-blue-500' :
                                                crew.status === 'Available' ? 'bg-primary' : 'bg-muted'
                                        }`} />
                                    <div>
                                        <p className="text-xs font-bold text-foreground">{crew.name}</p>
                                        <p className="text-[10px] text-muted-foreground">{crew.status} {crew.task !== '-' && `[${crew.task}]`}</p>
                                    </div>
                                </div>
                                <button className="p-1.5 hover:bg-secondary/20 rounded-md transition-colors">
                                    <PhoneCall size={14} className="text-muted-foreground" />
                                </button>
                            </div>
                        ))}
                    </div>

                    <div className="mt-8 pt-6 border-t border-border/50">
                        <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-4">Upcoming Maintenance</h4>
                        <div className="flex items-start gap-3 p-3 bg-primary/5 rounded-xl">
                            <Calendar size={18} className="text-primary mt-0.5" />
                            <div>
                                <p className="text-xs font-bold text-foreground">Substation North Overhaul</p>
                                <p className="text-[10px] text-muted-foreground mt-0.5">Scheduled: May 24, 02:00 AM</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Restoration Time Analytics */}
            <div className="glass-card p-6">
                <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                    <Activity size={20} className="text-green-500" />
                    Mean Time to Repair (MTTR) Trend
                </h3>
                <div className="h-[250px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={responseData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                            <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                            <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                            <Tooltip
                                contentStyle={{ backgroundColor: "hsl(var(--card))", borderColor: "hsl(var(--border))", borderRadius: "8px" }}
                            />
                            <Bar dataKey="time" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
                <div className="flex justify-center gap-8 mt-4">
                    <div className="text-center">
                        <p className="text-2xl font-bold">25m</p>
                        <p className="text-[10px] text-muted-foreground uppercase">Target MTTR</p>
                    </div>
                    <div className="text-center">
                        <p className="text-2xl font-bold text-green-500">-12%</p>
                        <p className="text-[10px] text-muted-foreground uppercase">Vs Last Month</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

