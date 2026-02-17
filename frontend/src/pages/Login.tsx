import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Wallet, Mail } from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import axios from 'axios';

export default function Login() {
    const [method, setMethod] = useState<'wallet' | 'email'>('wallet');
    const [walletAddress, setWalletAddress] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();
    const { setAuth } = useAuthStore();

    const handleWalletLogin = async () => {
        try {
            setLoading(true);
            setError('');

            // Connect to MetaMask
            if (typeof window.ethereum !== 'undefined') {
                const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
                const address = accounts[0];
                setWalletAddress(address);

                // Login with backend
                const response = await axios.post('/api/auth/login/wallet', { walletAddress: address });
                setAuth(response.data.user, response.data.token);
                navigate('/dashboard');
            } else {
                setError('MetaMask not installed. Please install MetaMask to continue.');
            }
        } catch (err: any) {
            setError(err.response?.data?.error || 'Login failed');
        } finally {
            setLoading(false);
        }
    };

    const handleEmailLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            setLoading(true);
            setError('');

            const response = await axios.post('/api/auth/login', { email, password });
            setAuth(response.data.user, response.data.token);
            navigate('/dashboard');
        } catch (err: any) {
            setError(err.response?.data?.error || 'Login failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center px-6 py-12">
            <div className="max-w-md w-full">
                <div className="text-center mb-8">
                    <h1 className="text-4xl font-display font-bold gradient-text mb-2">Welcome Back</h1>
                    <p className="text-dark-300">Sign in to your energy trading account</p>
                </div>

                <div className="glass-strong rounded-2xl p-8">
                    {/* Method Selection */}
                    <div className="flex gap-4 mb-8">
                        <button
                            onClick={() => setMethod('wallet')}
                            className={`flex-1 py-3 rounded-lg font-semibold transition-all ${method === 'wallet'
                                    ? 'bg-primary-500 text-white'
                                    : 'bg-dark-800 text-dark-400 hover:bg-dark-700'
                                }`}
                        >
                            <Wallet className="inline mr-2" size={20} />
                            Wallet
                        </button>
                        <button
                            onClick={() => setMethod('email')}
                            className={`flex-1 py-3 rounded-lg font-semibold transition-all ${method === 'email'
                                    ? 'bg-primary-500 text-white'
                                    : 'bg-dark-800 text-dark-400 hover:bg-dark-700'
                                }`}
                        >
                            <Mail className="inline mr-2" size={20} />
                            Email
                        </button>
                    </div>

                    {error && (
                        <div className="bg-red-500/10 border border-red-500 text-red-500 px-4 py-3 rounded-lg mb-6">
                            {error}
                        </div>
                    )}

                    {method === 'wallet' ? (
                        <div>
                            <button
                                onClick={handleWalletLogin}
                                disabled={loading}
                                className="btn-primary w-full"
                            >
                                {loading ? 'Connecting...' : 'Connect MetaMask'}
                            </button>
                            <p className="text-sm text-dark-400 mt-4 text-center">
                                Connect your Web3 wallet to sign in securely
                            </p>
                        </div>
                    ) : (
                        <form onSubmit={handleEmailLogin}>
                            <div className="mb-4">
                                <label className="block text-sm font-medium text-dark-300 mb-2">Email</label>
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="input"
                                    placeholder="your@email.com"
                                    required
                                />
                            </div>
                            <div className="mb-6">
                                <label className="block text-sm font-medium text-dark-300 mb-2">Password</label>
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="input"
                                    placeholder="••••••••"
                                    required
                                />
                            </div>
                            <button type="submit" disabled={loading} className="btn-primary w-full">
                                {loading ? 'Signing in...' : 'Sign In'}
                            </button>
                        </form>
                    )}

                    <div className="mt-6 text-center">
                        <p className="text-dark-400">
                            Don't have an account?{' '}
                            <Link to="/register" className="text-primary-500 hover:text-primary-400 font-semibold">
                                Register
                            </Link>
                        </p>
                    </div>
                </div>

                <div className="mt-6 text-center">
                    <Link to="/" className="text-dark-400 hover:text-white transition-colors">
                        ← Back to Home
                    </Link>
                </div>
            </div>
        </div>
    );
}
