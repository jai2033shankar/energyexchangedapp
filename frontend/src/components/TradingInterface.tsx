import { useState, useEffect, useCallback } from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';
import axios from 'axios';
import { useAuthStore } from '../store/authStore';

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

    useEffect(() => {
        fetchOrders();
        if (user && user.walletAddress) {
            fetchMyOrders();
        }
    }, [user, fetchOrders, fetchMyOrders]);

    const fetchOrders = useCallback(async () => {
        try {
            const response = await axios.get('/api/trade/orders', {
                headers: { Authorization: `Bearer ${token} ` }
            });
            setOrders(response.data.orders);
        } catch (error) {
            console.error('Error fetching orders:', error);
        }
    }, [token]);

    const fetchMyOrders = useCallback(async () => {
        try {
            const response = await axios.get(`/ api / trade / orders / user / ${user?.walletAddress} `, {
                headers: { Authorization: `Bearer ${token} ` }
            });
            setMyOrders(response.data.orders);
        } catch (error) {
            console.error('Error fetching my orders:', error);
        }
    }, [user?.walletAddress, token]);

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
                headers: { Authorization: `Bearer ${token} ` }
            });

            alert('Order placed successfully!');
            setEnergyAmount('');
            setPricePerKwh('');
            fetchOrders();
            fetchMyOrders();
        } catch (error: any) {
            alert(error.response?.data?.error || 'Failed to place order');
        } finally {
            setLoading(false);
        }
    };

    const handleCancelOrder = async (orderId: number) => {
        try {
            await axios.delete(`/ api / trade / orders / ${orderId} `, {
                headers: { Authorization: `Bearer ${token} ` }
            });
            alert('Order cancelled successfully!');
            fetchOrders();
            fetchMyOrders();
        } catch (error: any) {
            alert(error.response?.data?.error || 'Failed to cancel order');
        }
    };

    return (
        <div className="space-y-6">
            {/* Place Order Form */}
            <div className="card">
                <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                    <Zap className="text-primary-500" size={28} />
                    Place Order
                </h2>

                <form onSubmit={handlePlaceOrder} className="space-y-4">
                    <div className="flex gap-4 mb-4">
                        <button
                            type="button"
                            onClick={() => setOrderType('BUY')}
                            className={`flex - 1 py - 3 rounded - lg font - semibold transition - all ${orderType === 'BUY'
                                ? 'bg-secondary-500 text-white'
                                : 'bg-dark-800 text-dark-400 hover:bg-dark-700'
                                } `}
                        >
                            <TrendingDown className="inline mr-2" size={20} />
                            Buy Energy
                        </button>
                        <button
                            type="button"
                            onClick={() => setOrderType('SELL')}
                            className={`flex - 1 py - 3 rounded - lg font - semibold transition - all ${orderType === 'SELL'
                                ? 'bg-primary-500 text-white'
                                : 'bg-dark-800 text-dark-400 hover:bg-dark-700'
                                } `}
                        >
                            <TrendingUp className="inline mr-2" size={20} />
                            Sell Energy
                        </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-dark-300 mb-2">
                                Energy Amount (kWh)
                            </label>
                            <input
                                type="number"
                                step="0.01"
                                value={energyAmount}
                                onChange={(e) => setEnergyAmount(e.target.value)}
                                className="input"
                                placeholder="10.00"
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-dark-300 mb-2">
                                Price per kWh (ETH)
                            </label>
                            <input
                                type="number"
                                step="0.001"
                                value={pricePerKwh}
                                onChange={(e) => setPricePerKwh(e.target.value)}
                                className="input"
                                placeholder="0.15"
                                required
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-dark-300 mb-2">
                            Energy Source
                        </label>
                        <select
                            value={energySource}
                            onChange={(e) => setEnergySource(e.target.value)}
                            className="input"
                        >
                            <option value="solar">Solar</option>
                            <option value="wind">Wind</option>
                            <option value="hydro">Hydro</option>
                            <option value="nuclear">Nuclear</option>
                            <option value="grid">Grid Mix</option>
                            <option value="any">Any Source</option>
                        </select>
                    </div>

                    <div className="glass rounded-lg p-4">
                        <div className="flex justify-between mb-2">
                            <span className="text-dark-400">Total Amount:</span>
                            <span className="text-white font-semibold">
                                {energyAmount && pricePerKwh
                                    ? (parseFloat(energyAmount) * parseFloat(pricePerKwh)).toFixed(4)
                                    : '0.00'} ETH
                            </span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-dark-400">Trading Fee (0.5%):</span>
                            <span className="text-white font-semibold">
                                {energyAmount && pricePerKwh
                                    ? ((parseFloat(energyAmount) * parseFloat(pricePerKwh)) * 0.005).toFixed(4)
                                    : '0.00'} ETH
                            </span>
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className={`w - full ${orderType === 'BUY' ? 'btn-secondary' : 'btn-primary'} `}
                    >
                        {loading ? 'Placing Order...' : `Place ${orderType} Order`}
                    </button>
                </form>
            </div>

            {/* My Orders */}
            {myOrders.length > 0 && (
                <div className="card">
                    <h2 className="text-2xl font-bold text-white mb-6">My Orders</h2>
                    <div className="space-y-3">
                        {myOrders.map((order) => (
                            <div key={order.orderId} className="glass rounded-lg p-4 flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <div className={`p - 3 rounded - lg ${order.orderType === 'SELL'
                                        ? 'bg-primary-500/20 text-primary-500'
                                        : 'bg-secondary-500/20 text-secondary-500'
                                        } `}>
                                        {order.orderType === 'SELL' ? <TrendingUp size={24} /> : <TrendingDown size={24} />}
                                    </div>
                                    <div>
                                        <p className="font-semibold text-white">
                                            {order.orderType} {(parseFloat(order.energyAmount) / 1e18).toFixed(2)} kWh
                                        </p>
                                        <p className="text-sm text-dark-400">
                                            @ {(parseFloat(order.pricePerKwh) / 1e18).toFixed(4)} ETH/kWh • {order.energySource}
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4">
                                    <span className={`px - 3 py - 1 rounded - full text - sm font - semibold ${order.status === 'OPEN' ? 'bg-accent-500/20 text-accent-500' :
                                        order.status === 'FILLED' ? 'bg-green-500/20 text-green-500' :
                                            'bg-red-500/20 text-red-500'
                                        } `}>
                                        {order.status}
                                    </span>
                                    {order.status === 'OPEN' && (
                                        <button
                                            onClick={() => handleCancelOrder(order.orderId)}
                                            className="px-4 py-2 bg-red-500/20 text-red-500 rounded-lg hover:bg-red-500/30 transition-colors"
                                        >
                                            Cancel
                                        </button>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Market Orders */}
            <div className="card">
                <h2 className="text-2xl font-bold text-white mb-6">Market Orders</h2>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Buy Orders */}
                    <div>
                        <h3 className="text-lg font-semibold text-secondary-500 mb-4 flex items-center gap-2">
                            <TrendingDown size={20} />
                            Buy Orders
                        </h3>
                        <div className="space-y-2">
                            {orders.filter(o => o.orderType === 'BUY').slice(0, 5).map((order) => (
                                <div key={order.orderId} className="glass rounded-lg p-3">
                                    <div className="flex justify-between mb-1">
                                        <span className="text-white font-semibold">
                                            {(parseFloat(order.energyAmount) / 1e18).toFixed(2)} kWh
                                        </span>
                                        <span className="text-secondary-500 font-semibold">
                                            {(parseFloat(order.pricePerKwh) / 1e18).toFixed(4)} ETH
                                        </span>
                                    </div>
                                    <div className="flex justify-between text-sm text-dark-400">
                                        <span>{order.energySource}</span>
                                        <span><Clock className="inline" size={12} /> {new Date(order.timestamp).toLocaleTimeString()}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Sell Orders */}
                    <div>
                        <h3 className="text-lg font-semibold text-primary-500 mb-4 flex items-center gap-2">
                            <TrendingUp size={20} />
                            Sell Orders
                        </h3>
                        <div className="space-y-2">
                            {orders.filter(o => o.orderType === 'SELL').slice(0, 5).map((order) => (
                                <div key={order.orderId} className="glass rounded-lg p-3">
                                    <div className="flex justify-between mb-1">
                                        <span className="text-white font-semibold">
                                            {(parseFloat(order.energyAmount) / 1e18).toFixed(2)} kWh
                                        </span>
                                        <span className="text-primary-500 font-semibold">
                                            {(parseFloat(order.pricePerKwh) / 1e18).toFixed(4)} ETH
                                        </span>
                                    </div>
                                    <div className="flex justify-between text-sm text-dark-400">
                                        <span>{order.energySource}</span>
                                        <span><Clock className="inline" size={12} /> {new Date(order.timestamp).toLocaleTimeString()}</span>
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
