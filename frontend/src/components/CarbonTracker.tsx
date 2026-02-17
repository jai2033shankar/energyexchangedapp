import { useState, useEffect, useCallback } from 'react';
import { Leaf, TrendingDown, Award, Calculator } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';
import axios from 'axios';
import { useAuthStore } from '../store/authStore';

export default function CarbonTracker() {
    const { user, token } = useAuthStore();
    const [emissions, setEmissions] = useState({
        totalEmissions: '0',
        totalOffsets: '0',
        netEmissions: '0',
        carbonCredits: '0'
    });
    const [offsetAmount, setOffsetAmount] = useState('');
    const [offsetProject, setOffsetProject] = useState('');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (user && user.walletAddress) {
            fetchEmissions();
        }
    }, [user, fetchEmissions]);

    const fetchEmissions = useCallback(async () => {
        try {
            const response = await axios.get(`/api/carbon/emissions/${user?.walletAddress}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setEmissions(response.data);
        } catch (error) {
            console.error('Error fetching emissions:', error);
        }
    }, [user?.walletAddress, token]);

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

            alert('Emissions offset successfully!');
            setOffsetAmount('');
            setOffsetProject('');
            fetchEmissions();
        } catch (error: any) {
            alert(error.response?.data?.error || 'Failed to offset emissions');
        } finally {
            setLoading(false);
        }
    };

    const emissionsData = [
        { name: 'Offset', value: parseFloat(emissions.totalOffsets), color: '#22c55e' },
        { name: 'Net Emissions', value: parseFloat(emissions.netEmissions), color: '#ef4444' }
    ];

    const monthlyData = [
        { month: 'Jan', emissions: 45, offset: 30 },
        { month: 'Feb', emissions: 52, offset: 35 },
        { month: 'Mar', emissions: 48, offset: 40 },
        { month: 'Apr', emissions: 55, offset: 45 },
        { month: 'May', emissions: 50, offset: 50 },
        { month: 'Jun', emissions: 47, offset: 52 }
    ];

    const offsetPercentage = parseFloat(emissions.totalEmissions) > 0
        ? ((parseFloat(emissions.totalOffsets) / parseFloat(emissions.totalEmissions)) * 100).toFixed(1)
        : '0';

    return (
        <div className="space-y-6">
            {/* Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="card">
                    <div className="flex items-center justify-between mb-2">
                        <Leaf className="text-red-500" size={24} />
                        <span className="text-sm text-red-500">Total</span>
                    </div>
                    <p className="text-3xl font-bold text-white mb-1">
                        {parseFloat(emissions.totalEmissions).toFixed(2)}
                    </p>
                    <p className="text-dark-400 text-sm">kg CO₂e Emissions</p>
                </div>

                <div className="card">
                    <div className="flex items-center justify-between mb-2">
                        <TrendingDown className="text-green-500" size={24} />
                        <span className="text-sm text-green-500">Offset</span>
                    </div>
                    <p className="text-3xl font-bold text-white mb-1">
                        {parseFloat(emissions.totalOffsets).toFixed(2)}
                    </p>
                    <p className="text-dark-400 text-sm">kg CO₂e Offset</p>
                </div>

                <div className="card">
                    <div className="flex items-center justify-between mb-2">
                        <Calculator className="text-accent-500" size={24} />
                        <span className="text-sm text-accent-500">Net</span>
                    </div>
                    <p className="text-3xl font-bold text-white mb-1">
                        {parseFloat(emissions.netEmissions).toFixed(2)}
                    </p>
                    <p className="text-dark-400 text-sm">kg CO₂e Net</p>
                </div>

                <div className="card">
                    <div className="flex items-center justify-between mb-2">
                        <Award className="text-primary-500" size={24} />
                        <span className="text-sm text-primary-500">Credits</span>
                    </div>
                    <p className="text-3xl font-bold text-white mb-1">
                        {parseFloat(emissions.carbonCredits).toFixed(2)}
                    </p>
                    <p className="text-dark-400 text-sm">Carbon Credits</p>
                </div>
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Emissions Breakdown */}
                <div className="card">
                    <h3 className="text-xl font-bold text-white mb-6">Emissions Breakdown</h3>
                    <div className="flex items-center justify-center">
                        <ResponsiveContainer width="100%" height={250}>
                            <PieChart>
                                <Pie
                                    data={emissionsData}
                                    cx="50%"
                                    cy="50%"
                                    labelLine={false}
                                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                                    outerRadius={80}
                                    fill="#8884d8"
                                    dataKey="value"
                                >
                                    {emissionsData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Pie>
                                <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155' }} />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="text-center mt-4">
                        <p className="text-dark-400 text-sm">Offset Rate</p>
                        <p className="text-3xl font-bold text-primary-500">{offsetPercentage}%</p>
                    </div>
                </div>

                {/* Monthly Trend */}
                <div className="card">
                    <h3 className="text-xl font-bold text-white mb-6">Monthly Trend</h3>
                    <ResponsiveContainer width="100%" height={250}>
                        <BarChart data={monthlyData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                            <XAxis dataKey="month" stroke="#94a3b8" />
                            <YAxis stroke="#94a3b8" />
                            <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155' }} />
                            <Bar dataKey="emissions" fill="#ef4444" name="Emissions" />
                            <Bar dataKey="offset" fill="#22c55e" name="Offset" />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Offset Form */}
            <div className="card">
                <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                    <Leaf className="text-primary-500" />
                    Offset Your Emissions
                </h3>
                <form onSubmit={handleOffset} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-dark-300 mb-2">
                                Carbon Credits to Use
                            </label>
                            <input
                                type="number"
                                step="0.01"
                                value={offsetAmount}
                                onChange={(e) => setOffsetAmount(e.target.value)}
                                className="input"
                                placeholder="10.00"
                                required
                            />
                            <p className="text-xs text-dark-400 mt-1">
                                Available: {parseFloat(emissions.carbonCredits).toFixed(2)} credits
                            </p>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-dark-300 mb-2">
                                Offset Project
                            </label>
                            <select
                                value={offsetProject}
                                onChange={(e) => setOffsetProject(e.target.value)}
                                className="input"
                                required
                            >
                                <option value="">Select a project</option>
                                <option value="reforestation">Reforestation Initiative</option>
                                <option value="renewable">Renewable Energy Development</option>
                                <option value="conservation">Forest Conservation</option>
                                <option value="ocean">Ocean Cleanup</option>
                            </select>
                        </div>
                    </div>

                    <button type="submit" disabled={loading} className="btn-primary w-full">
                        {loading ? 'Processing...' : 'Offset Emissions'}
                    </button>
                </form>
            </div>

            {/* Carbon Intensity Reference */}
            <div className="card">
                <h3 className="text-xl font-bold text-white mb-6">Carbon Intensity by Source</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {[
                        { source: 'Solar', intensity: '0.05', color: 'text-accent-500' },
                        { source: 'Wind', intensity: '0.01', color: 'text-secondary-500' },
                        { source: 'Hydro', intensity: '0.02', color: 'text-blue-500' },
                        { source: 'Nuclear', intensity: '0.01', color: 'text-purple-500' },
                        { source: 'Coal', intensity: '0.95', color: 'text-red-500' },
                        { source: 'Gas', intensity: '0.45', color: 'text-orange-500' },
                        { source: 'Grid Mix', intensity: '0.35', color: 'text-dark-400' },
                    ].map((item) => (
                        <div key={item.source} className="glass rounded-lg p-4 text-center">
                            <p className="text-dark-400 text-sm mb-1">{item.source}</p>
                            <p className={`text-2xl font-bold ${item.color}`}>{item.intensity}</p>
                            <p className="text-xs text-dark-500">kg CO₂e/kWh</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
