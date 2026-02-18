import { useState, useEffect, useCallback } from 'react';
import { TrendingUp, TrendingDown, Zap, Clock, ArrowUpRight, ArrowDownRight, Info } from 'lucide-react';
import axios from 'axios';
import { useAuthStore } from '../store/authStore';
import { ethers } from 'ethers';
import { motion } from 'framer-motion';

interface Order {
    orderId: number;
    trader: string;
    orderType: 'BUY' | 'SELL';
    energyAmount: string;
    pricePerKwh: string;
    filledAmount: string;
    status: string;
    timestamp: number;
    energySource: string;
}

export default function TradingInterface() {
    const { user, token } = useAuthStore();
    const [orders, setOrders] = useState<Order[]>([]);
    const [myOrders, setMyOrders] = useState<Order[]>([]);
    const [orderType, setOrderType] = useState<'BUY' | 'SELL'>('BUY');
    const [energyAmount, setEnergyAmount] = useState('');
    const [pricePerKwh, setPricePerKwh] = useState('');
    const [energySource, setEnergySource] = useState('solar');
    const [loading, setLoading] = useState(false);

    const fetchOrders = useCallback(async () => {
        try {
            const response = await axios.get('/api/trade/orders', {
                headers: { Authorization: `Bearer ${token}` }
            });
            setOrders(response.data.orders);
        } catch (error) {
            console.error('Error fetching orders:', error);
        }
    }, [token]);

    const fetchMyOrders = useCallback(async () => {
        if (!user?.walletAddress) return;
        try {
            const response = await axios.get(`/api/trade/orders/user/${user.walletAddress}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setMyOrders(response.data.orders);
        } catch (error) {
            console.error('Error fetching my orders:', error);
        }
    }, [user?.walletAddress, token]);

    useEffect(() => {
        fetchOrders();
        fetchMyOrders();
    }, [fetchOrders, fetchMyOrders]);

    const handlePlaceOrder = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            await axios.post('/api/trade/orders', {
                orderType,
                energyAmount: parseFloat(energyAmount),
                pricePerKwh: parseFloat(pricePerKwh),
                energySource
            }, {
                headers: { Authorization: `Bearer ${token}` }
            });

            setEnergyAmount('');
            setPricePerKwh('');
            fetchOrders();
            fetchMyOrders();
        } catch (error: any) {
            console.error('Failed to place order', error);
        } finally {
            setLoading(false);
        }
    };

    const handleCancelOrder = async (orderId: number) => {
        try {
            await axios.delete(`/api/trade/orders/${orderId}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            fetchOrders();
            fetchMyOrders();
        } catch (error: any) {
            console.error('Failed to cancel order', error);
        }
    };

    const totalCost = (energyAmount && pricePerKwh) ? (parseFloat(energyAmount) * parseFloat(pricePerKwh)) : 0;
    const fee = totalCost * 0.005;

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Place Order Card */}
                <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="glass-card p-6">
                    <h2 className="text-xl font-bold text-foreground mb-6 flex items-center gap-2">
                        <Zap className="text-primary" size={24} />
                        Place Trade Order
                    </h2>

                    <form onSubmit={handlePlaceOrder} className="space-y-4">
                        <div className="flex p-1 bg-secondary/10 rounded-xl gap-1">
                            <button
                                type="button"
                                onClick={() => setOrderType('BUY')}
                                className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg text-sm font-semibold transition-all ${orderType === 'BUY' ? 'bg-energy-red text-white shadow-lg shadow-energy-red/20' : 'text-muted-foreground hover:bg-secondary/20'
                                    }`}
                            >
                                <TrendingDown size={18} />
                                Buy
                            </button>
                            <button
                                type="button"
                                onClick={() => setOrderType('SELL')}
                                className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg text-sm font-semibold transition-all ${orderType === 'SELL' ? 'bg-energy-green text-white shadow-lg shadow-energy-green/20' : 'text-muted-foreground hover:bg-secondary/20'
                                    }`}
                            >
                                <TrendingUp size={18} />
                                Sell
                            </button>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Amount (kWh)</label>
                                <input
                                    type="number"
                                    step="0.01"
                                    value={energyAmount}
                                    onChange={(e) => setEnergyAmount(e.target.value)}
                                    className="w-full bg-secondary/5 border border-border/50 rounded-lg px-4 py-3 text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-primary/50 transition-all outline-none"
                                    placeholder="0.00"
                                    required
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Price (ETH/kWh)</label>
                                <input
                                    type="number"
                                    step="0.0001"
                                    value={pricePerKwh}
                                    onChange={(e) => setPricePerKwh(e.target.value)}
                                    className="w-full bg-secondary/5 border border-border/50 rounded-lg px-4 py-3 text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-primary/50 transition-all outline-none"
                                    placeholder="0.0000"
                                    required
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Energy Source</label>
                            <select
                                value={energySource}
                                onChange={(e) => setEnergySource(e.target.value)}
                                className="w-full bg-secondary/5 border border-border/50 rounded-lg px-4 py-3 text-foreground outline-none appearance-none cursor-pointer"
                            >
                                <option value="solar">Solar PV</option>
                                <option value="wind">Wind Turbine</option>
                                <option value="hydro">Hydro Power</option>
                                <option value="grid">Grid Mix</option>
                            </select>
                        </div>

                        <div className="bg-secondary/5 border border-border/30 rounded-xl p-4 space-y-2">
                            <div className="flex justify-between text-sm">
                                <span className="text-muted-foreground">Subtotal</span>
                                <span className="text-foreground font-medium">{totalCost.toFixed(4)} ETH</span>
                            </div>
                            <div className="flex justify-between text-sm border-b border-border/30 pb-2">
                                <span className="text-muted-foreground">Trading Fee (0.5%)</span>
                                <span className="text-foreground font-medium">{fee.toFixed(6)} ETH</span>
                            </div>
                            <div className="flex justify-between text-base font-bold pt-1">
                                <span className="text-foreground">Total</span>
                                <span className="text-primary">{(totalCost + fee).toFixed(4)} ETH</span>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className={`w-full py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all ${orderType === 'BUY' ? 'bg-energy-red hover:bg-energy-red/90' : 'bg-energy-green hover:bg-energy-green/90'
                                } text-white shadow-xl shadow-primary/10 disabled:opacity-50`}
                        >
                            {loading ? 'Processing...' : `Confirm ${orderType} Order`}
                        </button>
                    </form>
                </motion.div>

                {/* Market Book Mock/Data */}
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="glass-card p-6">
                    <h2 className="text-xl font-bold text-foreground mb-6 flex items-center gap-2">
                        <Clock className="text-blue-400" size={24} />
                        Live Order Book
                    </h2>
                    <div className="space-y-4">
                        <div className="grid grid-cols-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider px-2">
                            <span>Price (ETH)</span>
                            <span className="text-center">Amount (kWh)</span>
                            <span className="text-right">Total</span>
                        </div>

                        {/* Sell Side */}
                        <div className="space-y-1">
                            {orders.filter(o => o.orderType === 'SELL').slice(0, 4).map((o, idx) => (
                                <div key={idx} className="grid grid-cols-3 text-sm py-1.5 px-2 rounded hover:bg-energy-red/5 text-energy-red cursor-pointer transition-colors">
                                    <span className="font-medium">{(parseFloat(o.pricePerKwh) / 1e18).toFixed(4)}</span>
                                    <span className="text-center text-foreground">{(parseFloat(o.energyAmount) / 1e18).toFixed(1)}</span>
                                    <span className="text-right text-muted-foreground">{((parseFloat(o.pricePerKwh) * parseFloat(o.energyAmount)) / 1e36).toFixed(4)}</span>
                                </div>
                            ))}
                        </div>

                        <div className="py-2 border-y border-border/30 flex justify-between items-center px-2">
                            <span className="text-lg font-bold text-foreground">0.0245 ETH</span>
                            <span className="text-xs text-muted-foreground flex items-center gap-1">
                                <Info size={12} /> Spread: 0.0002
                            </span>
                        </div>

                        {/* Buy Side */}
                        <div className="space-y-1">
                            {orders.filter(o => o.orderType === 'BUY').slice(0, 4).map((o, idx) => (
                                <div key={idx} className="grid grid-cols-3 text-sm py-1.5 px-2 rounded hover:bg-energy-green/5 text-energy-green cursor-pointer transition-colors">
                                    <span className="font-medium">{(parseFloat(o.pricePerKwh) / 1e18).toFixed(4)}</span>
                                    <span className="text-center text-foreground">{(parseFloat(o.energyAmount) / 1e18).toFixed(1)}</span>
                                    <span className="text-right text-muted-foreground">{((parseFloat(o.pricePerKwh) * parseFloat(o.energyAmount)) / 1e36).toFixed(4)}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* My Active Orders */}
            <div className="glass-card p-6">
                <h2 className="text-xl font-bold text-foreground mb-6">Your Recent Orders</h2>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead className="text-muted-foreground border-b border-border/50">
                            <tr>
                                <th className="text-left pb-4 font-semibold uppercase tracking-wider text-xs">Type</th>
                                <th className="text-left pb-4 font-semibold uppercase tracking-wider text-xs">Source</th>
                                <th className="text-right pb-4 font-semibold uppercase tracking-wider text-xs">Amount</th>
                                <th className="text-right pb-4 font-semibold uppercase tracking-wider text-xs">Price</th>
                                <th className="text-center pb-4 font-semibold uppercase tracking-wider text-xs">Status</th>
                                <th className="text-right pb-4 font-semibold uppercase tracking-wider text-xs">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border/30">
                            {myOrders.slice(0, 5).map((order) => (
                                <tr key={order.orderId} className="group hover:bg-secondary/5 transition-colors">
                                    <td className="py-4">
                                        <span className={`inline-flex items-center gap-1 font-bold ${order.orderType === 'SELL' ? 'text-energy-green' : 'text-energy-red'}`}>
                                            {order.orderType === 'SELL' ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                                            {order.orderType}
                                        </span>
                                    </td>
                                    <td className="py-4 text-muted-foreground capitalize">{order.energySource}</td>
                                    <td className="py-4 text-right font-medium">{(parseFloat(order.energyAmount) / 1e18).toFixed(2)} kWh</td>
                                    <td className="py-4 text-right font-medium">{(parseFloat(order.pricePerKwh) / 1e18).toFixed(4)} ETH</td>
                                    <td className="py-4 text-center">
                                        <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-tighter ${order.status === 'OPEN' ? 'bg-blue-500/10 text-blue-500' :
                                                order.status === 'FILLED' ? 'bg-energy-green/10 text-energy-green' : 'bg-muted/10 text-muted-foreground'
                                            }`}>
                                            {order.status}
                                        </span>
                                    </td>
                                    <td className="py-4 text-right">
                                        {order.status === 'OPEN' && (
                                            <button
                                                onClick={() => handleCancelOrder(order.orderId)}
                                                className="text-xs text-energy-red hover:underline font-semibold"
                                            >
                                                Cancel
                                            </button>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
