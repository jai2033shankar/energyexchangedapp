import { useState, useEffect, useCallback } from 'react';
import { Sun, Wind, Battery, Zap, Plus, Edit, Activity } from 'lucide-react';
import axios from 'axios';
import { useAuthStore } from '../store/authStore';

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

    useEffect(() => {
        if (user && user.walletAddress) {
            fetchDERs();
        }
    }, [user, fetchDERs]);

    const fetchDERs = useCallback(async () => {
        try {
            const response = await axios.get(`/api/der/user/${user?.walletAddress}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setDers(response.data.ders);
        } catch (error) {
            console.error('Error fetching DERs:', error);
        }
    }, [user?.walletAddress, token]);

    const handleAddDER = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            await axios.post('/api/der/register', formData, {
                headers: { Authorization: `Bearer ${token}` }
            });

            alert('DER registered successfully!');
            setShowAddForm(false);
            setFormData({ derType: '0', name: '', capacity: '', location: '', metadata: '' });
            fetchDERs();
        } catch (error: any) {
            alert(error.response?.data?.error || 'Failed to register DER');
        } finally {
            setLoading(false);
        }
    };

    const getDERIcon = (type: string) => {
        switch (type.toLowerCase()) {
            case 'solar': return Sun;
            case 'wind': return Wind;
            case 'battery': return Battery;
            default: return Zap;
        }
    };

    const getDERColor = (type: string) => {
        switch (type.toLowerCase()) {
            case 'solar': return 'text-accent-500';
            case 'wind': return 'text-secondary-500';
            case 'battery': return 'text-primary-500';
            default: return 'text-purple-500';
        }
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex justify-between items-center">
                <h2 className="text-3xl font-bold text-white">DER Management</h2>
                <button
                    onClick={() => setShowAddForm(!showAddForm)}
                    className="btn-primary"
                >
                    <Plus className="inline mr-2" size={20} />
                    Add DER
                </button>
            </div>

            {/* Add DER Form */}
            {showAddForm && (
                <div className="card">
                    <h3 className="text-xl font-bold text-white mb-4">Register New DER</h3>
                    <form onSubmit={handleAddDER} className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-dark-300 mb-2">
                                    DER Type
                                </label>
                                <select
                                    value={formData.derType}
                                    onChange={(e) => setFormData({ ...formData, derType: e.target.value })}
                                    className="input"
                                    required
                                >
                                    <option value="0">Solar Panel</option>
                                    <option value="1">Wind Turbine</option>
                                    <option value="2">Battery Storage</option>
                                    <option value="3">Electric Vehicle</option>
                                    <option value="4">Hydro</option>
                                    <option value="5">Biomass</option>
                                    <option value="6">Other</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-dark-300 mb-2">
                                    Name
                                </label>
                                <input
                                    type="text"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    className="input"
                                    placeholder="My Solar Panel"
                                    required
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-dark-300 mb-2">
                                    Capacity (kW)
                                </label>
                                <input
                                    type="number"
                                    step="0.01"
                                    value={formData.capacity}
                                    onChange={(e) => setFormData({ ...formData, capacity: e.target.value })}
                                    className="input"
                                    placeholder="10.5"
                                    required
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-dark-300 mb-2">
                                    Location
                                </label>
                                <input
                                    type="text"
                                    value={formData.location}
                                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                                    className="input"
                                    placeholder="Rooftop, Building A"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-dark-300 mb-2">
                                Additional Information
                            </label>
                            <textarea
                                value={formData.metadata}
                                onChange={(e) => setFormData({ ...formData, metadata: e.target.value })}
                                className="input"
                                rows={3}
                                placeholder="Model, installation date, etc."
                            />
                        </div>

                        <div className="flex gap-4">
                            <button type="submit" disabled={loading} className="btn-primary flex-1">
                                {loading ? 'Registering...' : 'Register DER'}
                            </button>
                            <button
                                type="button"
                                onClick={() => setShowAddForm(false)}
                                className="btn-outline flex-1"
                            >
                                Cancel
                            </button>
                        </div>
                    </form>
                </div>
            )}

            {/* DER List */}
            {ders.length === 0 ? (
                <div className="card text-center py-12">
                    <Zap className="w-16 h-16 mx-auto mb-4 text-dark-600" />
                    <h3 className="text-xl font-bold text-white mb-2">No DERs Registered</h3>
                    <p className="text-dark-400 mb-6">
                        Register your first distributed energy resource to start trading
                    </p>
                    <button onClick={() => setShowAddForm(true)} className="btn-primary">
                        <Plus className="inline mr-2" size={20} />
                        Add Your First DER
                    </button>
                </div>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {ders.map((der) => {
                        const Icon = getDERIcon(der.derType);
                        const color = getDERColor(der.derType);
                        const utilizationRate = parseFloat(der.capacity) > 0
                            ? ((parseFloat(der.currentOutput) / parseFloat(der.capacity)) * 100).toFixed(1)
                            : '0';

                        return (
                            <div key={der.derId} className="card-hover">
                                <div className="flex items-start justify-between mb-4">
                                    <div className="flex items-center gap-3">
                                        <div className={`p-3 rounded-lg bg-dark-800 ${color}`}>
                                            <Icon size={28} />
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-bold text-white">{der.name}</h3>
                                            <p className="text-dark-400 text-sm">{der.derType}</p>
                                        </div>
                                    </div>
                                    <span className={`px-3 py-1 rounded-full text-sm font-semibold ${der.status === 'ACTIVE' ? 'bg-green-500/20 text-green-500' :
                                        der.status === 'PENDING' ? 'bg-accent-500/20 text-accent-500' :
                                            'bg-red-500/20 text-red-500'
                                        }`}>
                                        {der.status}
                                    </span>
                                </div>

                                <div className="grid grid-cols-2 gap-4 mb-4">
                                    <div className="glass rounded-lg p-3">
                                        <p className="text-dark-400 text-sm mb-1">Capacity</p>
                                        <p className="text-white font-bold text-lg">{parseFloat(der.capacity).toFixed(2)} kW</p>
                                    </div>
                                    <div className="glass rounded-lg p-3">
                                        <p className="text-dark-400 text-sm mb-1">Current Output</p>
                                        <p className="text-primary-500 font-bold text-lg">{parseFloat(der.currentOutput).toFixed(2)} kW</p>
                                    </div>
                                    <div className="glass rounded-lg p-3">
                                        <p className="text-dark-400 text-sm mb-1">Utilization</p>
                                        <p className="text-accent-500 font-bold text-lg">{utilizationRate}%</p>
                                    </div>
                                    <div className="glass rounded-lg p-3">
                                        <p className="text-dark-400 text-sm mb-1">Efficiency</p>
                                        <p className="text-green-500 font-bold text-lg">{der.performance.efficiency}%</p>
                                    </div>
                                </div>

                                <div className="glass rounded-lg p-4 mb-4">
                                    <h4 className="text-white font-semibold mb-3 flex items-center gap-2">
                                        <Activity size={16} />
                                        Performance Metrics
                                    </h4>
                                    <div className="space-y-2 text-sm">
                                        <div className="flex justify-between">
                                            <span className="text-dark-400">Total Produced:</span>
                                            <span className="text-white font-semibold">
                                                {parseFloat(der.performance.totalEnergyProduced).toFixed(2)} kWh
                                            </span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-dark-400">Total Consumed:</span>
                                            <span className="text-white font-semibold">
                                                {parseFloat(der.performance.totalEnergyConsumed).toFixed(2)} kWh
                                            </span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-dark-400">Uptime:</span>
                                            <span className="text-white font-semibold">{der.performance.uptime}%</span>
                                        </div>
                                    </div>
                                </div>

                                {der.location && (
                                    <p className="text-dark-400 text-sm mb-4">📍 {der.location}</p>
                                )}

                                <div className="flex gap-2">
                                    <button className="btn-outline flex-1">
                                        <Edit className="inline mr-2" size={16} />
                                        Edit
                                    </button>
                                    {der.isVerified && (
                                        <span className="px-4 py-2 bg-green-500/20 text-green-500 rounded-lg font-semibold">
                                            ✓ Verified
                                        </span>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}
