import { useState, useEffect, useCallback } from 'react';
import { Leaf, TrendingDown, Award, Calculator, Cloud, Info, Shield, CheckCircle2 } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid, AreaChart, Area } from 'recharts';
import axios from 'axios';
import { useAuthStore } from '../store/authStore';
import { motion } from 'framer-motion';

export default function CarbonTracker() {
    const { user, token } = useAuthStore();
    const [emissions, setEmissions] = useState({
        totalEmissions: '1240.50',
        totalOffsets: '840.20',
        netEmissions: '400.30',
        carbonCredits: '25.0'
    });
    const [offsetAmount, setOffsetAmount] = useState('');
    const [offsetProject, setOffsetProject] = useState('');
    const [loading, setLoading] = useState(false);

    const fetchEmissions = useCallback(async () => {
        if (!user?.walletAddress) return;
        try {
            const response = await axios.get(`/api/carbon/emissions/${user.walletAddress}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            if (response.data) setEmissions(response.data);
        } catch (error) {
            console.error('Error fetching emissions:', error);
        }
    }, [user?.walletAddress, token]);

    useEffect(() => {
        fetchEmissions();
    }, [fetchEmissions]);

    const handleOffset = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            await axios.post('/api/carbon/offset', {
                creditsToUse: parseFloat(offsetAmount),
                project: offsetProject
            }, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setOffsetAmount('');
            setOffsetProject('');
            fetchEmissions();
        } catch (error: any) {
            console.error('Failed to offset emissions', error);
        } finally {
            setLoading(false);
        }
    };

    const emissionsData = [
        { name: 'Direct Emissions', value: 450, color: '#ef4444' },
        { name: 'Indirect Usage', value: 390, color: '#f59e0b' },
        { name: 'Supply Chain', value: 400.5, color: '#ec4899' },
    ];

    const monthlyData = [
        { month: 'Jan', emissions: 450, offset: 300 },
        { month: 'Feb', emissions: 520, offset: 350 },
        { month: 'Mar', emissions: 480, offset: 400 },
        { month: 'Apr', emissions: 550, offset: 450 },
        { month: 'May', emissions: 500, offset: 500 },
        { month: 'Jun', emissions: 470, offset: 520 }
    ];

    return (
        <div className="space-y-8 pb-10">
            {/* Header section */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-3xl font-extrabold text-foreground tracking-tight">Environmental Impact</h2>
                    <p className="text-muted-foreground text-sm mt-1">Track your carbon footprint and offsets in real-time.</p>
                </div>
                <div className="flex items-center gap-2 bg-energy-green/10 text-energy-green px-4 py-2 rounded-xl border border-energy-green/20">
                    <Shield size={18} />
                    <span className="text-sm font-bold">Neutrality Path Active</span>
                </div>
            </div>

            {/* Main KPI Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                    { label: 'Gross Emissions', value: `${emissions.totalEmissions} kg`, icon: Cloud, color: 'text-red-400', glow: 'glow-cyan' },
                    { label: 'Total Offsets', value: `${emissions.totalOffsets} kg`, icon: TrendingDown, color: 'text-energy-green', glow: 'glow-green' },
                    { label: 'Net Footprint', value: `${emissions.netEmissions} kg`, icon: Leaf, color: 'text-primary', glow: 'glow-cyan' },
                    { label: 'Carbon Credits', value: emissions.carbonCredits, icon: Award, color: 'text-amber-400', glow: 'glow-amber' },
                ].map((stat, i) => (
                    <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className={`glass-card p-6 ${stat.glow}`}>
                        <div className="flex items-center justify-between mb-4">
                            <div className={`p-3 rounded-2xl bg-secondary/10 ${stat.color}`}>
                                <stat.icon size={22} />
                            </div>
                            <Info size={14} className="text-muted-foreground cursor-help" />
                        </div>
                        <p className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest">{stat.label}</p>
                        <p className="text-2xl font-black text-foreground mt-1">{stat.value}</p>
                    </motion.div>
                ))}
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                {/* Left Column: Analytics */}
                <div className="xl:col-span-2 space-y-6">
                    <div className="glass-card p-6">
                        <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                            <TrendingDown className="text-energy-green" size={20} />
                            Emission vs Offset (6M)
                        </h3>
                        <ResponsiveContainer width="100%" height={300}>
                            <AreaChart data={monthlyData}>
                                <defs>
                                    <linearGradient id="emitGrad" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#ef4444" stopOpacity={0.1} />
                                        <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                                    </linearGradient>
                                    <linearGradient id="offGrad" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#22c55e" stopOpacity={0.1} />
                                        <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                                <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                                <Tooltip
                                    contentStyle={{ backgroundColor: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "12px" }}
                                />
                                <Area type="monotone" dataKey="emissions" stroke="#ef4444" fill="url(#emitGrad)" strokeWidth={2} name="Emissions" />
                                <Area type="monotone" dataKey="offset" stroke="#22c55e" fill="url(#offGrad)" strokeWidth={2} name="Offsets" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="glass-card p-6">
                            <h3 className="text-sm font-bold mb-4 uppercase tracking-widest text-muted-foreground">Source Breakdown</h3>
                            <ResponsiveContainer width="100%" height={240}>
                                <PieChart>
                                    <Pie
                                        data={emissionsData}
                                        innerRadius={60}
                                        outerRadius={80}
                                        paddingAngle={8}
                                        dataKey="value"
                                    >
                                        {emissionsData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                                        ))}
                                    </Pie>
                                    <Tooltip contentStyle={{ backgroundColor: "hsl(var(--card))", border: "none", borderRadius: "8px" }} />
                                </PieChart>
                            </ResponsiveContainer>
                            <div className="space-y-2 mt-4">
                                {emissionsData.map((d, i) => (
                                    <div key={i} className="flex items-center justify-between text-xs">
                                        <div className="flex items-center gap-2">
                                            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: d.color }} />
                                            <span className="text-muted-foreground">{d.name}</span>
                                        </div>
                                        <span className="font-bold text-foreground">{d.value} kg</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="glass-card p-6 flex flex-col justify-center items-center text-center">
                            <div className="w-24 h-24 rounded-full border-4 border-energy-green flex items-center justify-center mb-4 relative">
                                <span className="text-xl font-black text-foreground">67%</span>
                                <div className="absolute -top-1 -right-1 bg-energy-green p-1 rounded-full text-white">
                                    <CheckCircle2 size={16} />
                                </div>
                            </div>
                            <h4 className="font-bold text-lg">Goal Progression</h4>
                            <p className="text-sm text-muted-foreground px-6 mt-2">You are 33% away from reaching Net Zero for the current quarter.</p>
                            <button className="mt-6 text-sm font-bold text-primary hover:underline underline-offset-4 tracking-tight">VIEW REDUCTION STRATEGY →</button>
                        </div>
                    </div>
                </div>

                {/* Right Column: Execution */}
                <div className="space-y-6">
                    <div className="glass-card p-6 border-energy-green/20">
                        <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                            <Leaf className="text-energy-green" size={20} />
                            Active Offset Order
                        </h3>
                        <form onSubmit={handleOffset} className="space-y-4">
                            <div className="space-y-1.5">
                                <label className="text-[10px] font-bold text-muted-foreground uppercase opacity-70">Credits to Allocate</label>
                                <div className="relative">
                                    <input
                                        type="number"
                                        value={offsetAmount}
                                        onChange={(e) => setOffsetAmount(e.target.value)}
                                        className="w-full bg-secondary/10 border border-border/50 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-energy-green/30"
                                        placeholder="0.00"
                                        required
                                    />
                                    <div className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-muted-foreground uppercase">CRD</div>
                                </div>
                            </div>

                            <div className="space-y-1.5">
                                <label className="text-[10px] font-bold text-muted-foreground uppercase opacity-70">Investment Project</label>
                                <select
                                    value={offsetProject}
                                    onChange={(e) => setOffsetProject(e.target.value)}
                                    className="w-full bg-secondary/10 border border-border/50 rounded-xl px-4 py-3 outline-none cursor-pointer appearance-none"
                                    required
                                >
                                    <option value="">Select Protocol...</option>
                                    <option value="amazon">Amazon Reforestation BCT</option>
                                    <option value="ocean">Verra Ocean Plastic Cleanup</option>
                                    <option value="wind">Direct Air Capture (DAC) Fund</option>
                                </select>
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full py-4 bg-energy-green text-white rounded-xl font-bold text-base hover:bg-energy-green/90 transition-all shadow-xl shadow-energy-green/20 mt-4 disabled:opacity-50"
                            >
                                {loading ? 'Committing...' : 'Commit Offset'}
                            </button>

                            <p className="text-[10px] text-center text-muted-foreground mt-4 leading-relaxed">
                                All offsets are verified via blockchain-based certificates and comply with Gold Standard requirements.
                            </p>
                        </form>
                    </div>

                    <div className="glass-card p-6">
                        <h3 className="text-sm font-bold mb-4 uppercase tracking-widest text-muted-foreground">Recent Certificates</h3>
                        <div className="space-y-4">
                            {[
                                { date: '2026-02-15', project: 'Amazon BCT', amount: '120kg', id: 'tx_8219...' },
                                { date: '2026-01-28', project: 'Ocean Cleanup', amount: '45kg', id: 'tx_4420...' },
                            ].map((cert, i) => (
                                <div key={i} className="flex justify-between items-center p-3 bg-secondary/5 rounded-lg border border-border/30">
                                    <div>
                                        <p className="text-xs font-bold text-foreground">{cert.project}</p>
                                        <p className="text-[10px] text-muted-foreground">{cert.date} • {cert.id}</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-xs font-black text-energy-green">-{cert.amount}</p>
                                        <button className="text-[10px] text-primary font-bold hover:underline">CERT →</button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
