import { useState, useEffect, useCallback } from 'react';
import { Sun, Wind, Battery, Zap, Plus, Settings2, Activity, ShieldCheck, MapPin, Gauge } from 'lucide-react';
import axios from 'axios';
import { useAuthStore } from '../store/authStore';
import { motion, AnimatePresence } from 'framer-motion';

interface DER {
    derId: string;
    derType: string;
    name: string;
    capacity: string;
    currentOutput: string;
    status: string;
    location: string;
    isVerified: boolean;
    performance: {
        totalEnergyProduced: string;
        totalEnergyConsumed: string;
        uptime: string;
        efficiency: string;
    };
}

export default function DERManagement() {
    const { user, token } = useAuthStore();
    const [ders, setDers] = useState<DER[]>([]);
    const [showAddForm, setShowAddForm] = useState(false);
    const [formData, setFormData] = useState({
        derType: '0',
        name: '',
        capacity: '',
        location: '',
        metadata: ''
    });
    const [loading, setLoading] = useState(false);

    const fetchDERs = useCallback(async () => {
        if (!user?.walletAddress) return;
        try {
            const response = await axios.get(`/api/der/user/${user.walletAddress}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setDers(response.data.ders);
        } catch (error) {
            console.error('Error fetching DERs:', error);
        }
    }, [user?.walletAddress, token]);

    useEffect(() => {
        fetchDERs();
    }, [fetchDERs]);

    const handleAddDER = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            await axios.post('/api/der/register', formData, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setShowAddForm(false);
            setFormData({ derType: '0', name: '', capacity: '', location: '', metadata: '' });
            fetchDERs();
        } catch (error: any) {
            console.error('Failed to register DER', error);
        } finally {
            setLoading(false);
        }
    };

    const getDERIcon = (type: string) => {
        switch (type.toLowerCase()) {
            case 'solar': case '0': return <Sun size={24} />;
            case 'wind': case '1': return <Wind size={24} />;
            case 'battery': case '2': return <Battery size={24} />;
            default: return <Zap size={24} />;
        }
    };

    const getDERColor = (type: string) => {
        switch (type.toLowerCase()) {
            case 'solar': case '0': return 'text-amber-400 bg-amber-400/10 shadow-amber-400/20';
            case 'wind': case '1': return 'text-cyan-400 bg-cyan-400/10 shadow-cyan-400/20';
            case 'battery': case '2': return 'text-energy-green bg-energy-green/10 shadow-energy-green/20';
            default: return 'text-primary bg-primary/10 shadow-primary/20';
        }
    };

    return (
        <div className="space-y-8 pb-10">
            {/* Header section with Stats Toggle */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-3xl font-extrabold text-foreground tracking-tight">Resource Management</h2>
                    <p className="text-muted-foreground text-sm mt-1">Configure and monitor your distributed energy assets.</p>
                </div>
                <button
                    onClick={() => setShowAddForm(!showAddForm)}
                    className="flex items-center justify-center gap-2 bg-primary px-6 py-3 rounded-xl font-bold text-primary-foreground hover:bg-primary/90 transition-all shadow-xl shadow-primary/20"
                >
                    <Plus size={20} />
                    Register New Asset
                </button>
            </div>

            {/* Quick Stats Banner */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                    { label: 'Total Assets', value: ders.length, icon: Activity, color: 'text-primary' },
                    { label: 'Active Capacity', value: `${ders.reduce((acc, d) => acc + parseFloat(d.capacity), 0).toFixed(1)} kW`, icon: Gauge, color: 'text-amber-500' },
                    { label: 'Avg Efficiency', value: '92.4%', icon: ShieldCheck, color: 'text-energy-green' },
                    { label: 'Grid Status', value: 'Synced', icon: Zap, color: 'text-blue-500' },
                ].map((stat, i) => (
                    <div key={i} className="glass-card p-4 flex items-center gap-4">
                        <div className={`p-2.5 rounded-lg bg-secondary/10 ${stat.color}`}>
                            <stat.icon size={20} />
                        </div>
                        <div>
                            <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-widest">{stat.label}</p>
                            <p className="text-lg font-bold text-foreground">{stat.value}</p>
                        </div>
                    </div>
                ))}
            </div>

            <AnimatePresence>
                {showAddForm && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden"
                    >
                        <div className="glass-card p-6 border-primary/30">
                            <h3 className="text-xl font-bold text-foreground mb-6 flex items-center gap-2">
                                <Plus className="text-primary" /> Asset Registration
                            </h3>
                            <form onSubmit={handleAddDER} className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-semibold text-muted-foreground uppercase">Asset Type</label>
                                    <select
                                        value={formData.derType}
                                        onChange={(e) => setFormData({ ...formData, derType: e.target.value })}
                                        className="w-full bg-secondary/10 border border-border/50 rounded-lg px-4 py-3 outline-none"
                                    >
                                        <option value="0">Solar Photovoltaic</option>
                                        <option value="1">Wind Turbine</option>
                                        <option value="2">Energy Storage (BESS)</option>
                                        <option value="3">Electric Vehicle V2G</option>
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-semibold text-muted-foreground uppercase">Friendly Name</label>
                                    <input
                                        type="text"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        className="w-full bg-secondary/10 border border-border/50 rounded-lg px-4 py-3 outline-none"
                                        placeholder="e.g. South Terrace Solar"
                                        required
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-semibold text-muted-foreground uppercase">Max Capacity (kW)</label>
                                    <input
                                        type="number"
                                        value={formData.capacity}
                                        onChange={(e) => setFormData({ ...formData, capacity: e.target.value })}
                                        className="w-full bg-secondary/10 border border-border/50 rounded-lg px-4 py-3 outline-none"
                                        placeholder="0.00"
                                        required
                                    />
                                </div>
                                <div className="md:col-span-2 space-y-2">
                                    <label className="text-xs font-semibold text-muted-foreground uppercase">Physical Location</label>
                                    <input
                                        type="text"
                                        value={formData.location}
                                        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                                        className="w-full bg-secondary/10 border border-border/50 rounded-lg px-4 py-3 outline-none"
                                        placeholder="Full address or GPS coordinates"
                                    />
                                </div>
                                <div className="flex items-end">
                                    <button type="submit" disabled={loading} className="w-full bg-primary py-3 rounded-lg font-bold text-white shadow-lg">
                                        {loading ? 'Registering...' : 'Register Asset'}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                {ders.length === 0 ? (
                    <div className="col-span-full py-20 text-center glass-card border-dashed">
                        <Zap size={48} className="mx-auto text-muted-foreground/30 mb-4" />
                        <h3 className="text-xl font-bold text-muted-foreground">No resources identified</h3>
                        <p className="text-sm text-muted-foreground/60 mt-1 mb-6">Register your DERs to begin participation in the local energy market.</p>
                        <button onClick={() => setShowAddForm(true)} className="text-primary font-bold hover:underline">Get Started →</button>
                    </div>
                ) : (
                    ders.map((der, idx) => (
                        <motion.div
                            key={der.derId}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            className="glass-card overflow-hidden group border-border/50 hover:border-primary/30 transition-all"
                        >
                            <div className="p-6 border-b border-border/30 flex justify-between items-start">
                                <div className="flex items-center gap-4">
                                    <div className={`p-3 rounded-2xl shadow-lg ${getDERColor(der.derType)}`}>
                                        {getDERIcon(der.derType)}
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-foreground">{der.name}</h3>
                                        <p className="text-xs text-muted-foreground font-mono uppercase mt-0.5">{der.derId.substring(0, 12)}...</p>
                                    </div>
                                </div>
                                <div className="flex flex-col items-end gap-2">
                                    <span className={`px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-widest ${der.status === 'ACTIVE' ? 'bg-energy-green/10 text-energy-green' : 'bg-amber-400/10 text-amber-400'
                                        }`}>
                                        {der.status}
                                    </span>
                                    {der.isVerified && (
                                        <div className="flex items-center gap-1 text-energy-green">
                                            <ShieldCheck size={14} />
                                            <span className="text-[10px] font-bold">VERIFIED</span>
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div className="p-6 grid grid-cols-3 gap-6">
                                <div className="space-y-1">
                                    <p className="text-[10px] font-semibold text-muted-foreground uppercase">Rated Capacity</p>
                                    <p className="text-xl font-bold text-foreground">{parseFloat(der.capacity).toFixed(1)} <span className="text-xs font-normal">kW</span></p>
                                </div>
                                <div className="space-y-1 border-x border-border/30 px-6">
                                    <p className="text-[10px] font-semibold text-muted-foreground uppercase">Uptime</p>
                                    <p className="text-xl font-bold text-foreground">{der.performance.uptime}%</p>
                                </div>
                                <div className="space-y-1 text-right">
                                    <p className="text-[10px] font-semibold text-muted-foreground uppercase">Efficiency</p>
                                    <p className="text-xl font-bold text-energy-green">{der.performance.efficiency}%</p>
                                </div>
                            </div>

                            <div className="px-6 pb-6 space-y-4">
                                <div className="bg-secondary/10 rounded-xl p-4 flex items-center justify-between">
                                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                        <MapPin size={16} />
                                        {der.location || 'San Francisco, CA'}
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <button className="p-2 hover:bg-secondary/20 rounded-lg text-muted-foreground transition-colors">
                                            <Settings2 size={18} />
                                        </button>
                                        <button className="text-sm font-bold text-primary hover:text-primary/80 transition-colors">
                                            Telemetry Data →
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))
                )}
            </div>
        </div>
    );
}
