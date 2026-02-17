import { Link } from 'react-router-dom';
import { Zap, TrendingUp, Shield, Leaf, Users, BarChart3, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function LandingPage() {
    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <section className="relative overflow-hidden py-20 px-6">
                <div className="absolute inset-0 bg-gradient-to-br from-primary-900/20 via-secondary-900/20 to-dark-900"></div>
                <div className="absolute inset-0">
                    <div className="absolute top-20 left-20 w-72 h-72 bg-primary-500/10 rounded-full blur-3xl animate-pulse-slow"></div>
                    <div className="absolute bottom-20 right-20 w-96 h-96 bg-secondary-500/10 rounded-full blur-3xl animate-pulse-slow delay-1000"></div>
                </div>

                <div className="relative max-w-7xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-center"
                    >
                        <h1 className="text-6xl md:text-8xl font-display font-bold mb-6">
                            <span className="gradient-text">Energy Exchange</span>
                            <br />
                            <span className="text-white">DeFi Platform</span>
                        </h1>
                        <p className="text-xl md:text-2xl text-dark-300 mb-12 max-w-3xl mx-auto">
                            The world's first blockchain-based peer-to-peer energy trading platform.
                            Trade renewable energy, track carbon emissions, and build a sustainable future.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link to="/register" className="btn-primary text-lg">
                                Get Started <ArrowRight className="inline ml-2" size={20} />
                            </Link>
                            <Link to="/login" className="btn-outline text-lg">
                                Sign In
                            </Link>
                        </div>
                    </motion.div>

                    {/* Stats */}
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-20"
                    >
                        {[
                            { label: 'Energy Traded', value: '1.2M kWh', icon: Zap },
                            { label: 'Active Users', value: '15,000+', icon: Users },
                            { label: 'CO₂ Offset', value: '500 tons', icon: Leaf },
                            { label: 'Total Trades', value: '50,000+', icon: TrendingUp },
                        ].map((stat, index) => (
                            <div key={index} className="card text-center">
                                <stat.icon className="w-12 h-12 mx-auto mb-4 text-primary-500" />
                                <div className="text-3xl font-bold text-white mb-2">{stat.value}</div>
                                <div className="text-dark-400">{stat.label}</div>
                            </div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-20 px-6">
                <div className="max-w-7xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <h2 className="text-5xl font-display font-bold mb-6 gradient-text">
                            Why Choose Our Platform?
                        </h2>
                        <p className="text-xl text-dark-300 max-w-2xl mx-auto">
                            Built on cutting-edge blockchain technology with a focus on security, transparency, and sustainability.
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            {
                                icon: Shield,
                                title: 'Blockchain Security',
                                description: 'All trades are secured on the blockchain with immutable records and smart contract automation.',
                                color: 'text-primary-500'
                            },
                            {
                                icon: Leaf,
                                title: 'Carbon Tracking',
                                description: 'Real-time carbon emissions monitoring and offset mechanisms for a sustainable future.',
                                color: 'text-green-500'
                            },
                            {
                                icon: BarChart3,
                                title: 'Advanced Analytics',
                                description: 'Comprehensive dashboards with AI-powered insights and scenario modeling.',
                                color: 'text-secondary-500'
                            },
                            {
                                icon: Zap,
                                title: 'Instant Trading',
                                description: 'Automated market maker ensures instant order matching and fair pricing.',
                                color: 'text-accent-500'
                            },
                            {
                                icon: Users,
                                title: 'Multiple Personas',
                                description: 'Tailored experiences for prosumers, consumers, producers, operators, regulators, and traders.',
                                color: 'text-purple-500'
                            },
                            {
                                icon: TrendingUp,
                                title: 'Scalable Infrastructure',
                                description: 'Built to handle billions of users with Layer 2 blockchain solutions.',
                                color: 'text-pink-500'
                            },
                        ].map((feature, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                viewport={{ once: true }}
                                className="card-hover"
                            >
                                <feature.icon className={`w-16 h-16 mb-6 ${feature.color}`} />
                                <h3 className="text-2xl font-bold mb-4 text-white">{feature.title}</h3>
                                <p className="text-dark-300">{feature.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* User Personas Section */}
            <section className="py-20 px-6 bg-gradient-to-b from-dark-900 to-dark-800">
                <div className="max-w-7xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <h2 className="text-5xl font-display font-bold mb-6 gradient-text">
                            Built for Everyone
                        </h2>
                        <p className="text-xl text-dark-300 max-w-2xl mx-auto">
                            Dedicated dashboards and tools for every type of energy market participant.
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {[
                            { role: 'Prosumer', desc: 'Produce and consume energy', color: 'from-primary-500 to-primary-600' },
                            { role: 'Consumer', desc: 'Buy clean energy', color: 'from-secondary-500 to-secondary-600' },
                            { role: 'Producer', desc: 'Sell energy at scale', color: 'from-accent-500 to-accent-600' },
                            { role: 'Grid Operator', desc: 'Manage grid infrastructure', color: 'from-purple-500 to-purple-600' },
                            { role: 'Regulator', desc: 'Ensure market compliance', color: 'from-pink-500 to-pink-600' },
                            { role: 'Trader', desc: 'Professional trading', color: 'from-orange-500 to-orange-600' },
                        ].map((persona, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                viewport={{ once: true }}
                                className="glass-strong rounded-xl p-6 hover:scale-105 transition-transform cursor-pointer"
                            >
                                <div className={`w-full h-2 bg-gradient-to-r ${persona.color} rounded-full mb-4`}></div>
                                <h3 className="text-2xl font-bold text-white mb-2">{persona.role}</h3>
                                <p className="text-dark-300">{persona.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 px-6">
                <div className="max-w-4xl mx-auto text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="glass-strong rounded-2xl p-12"
                    >
                        <h2 className="text-4xl md:text-5xl font-display font-bold mb-6 text-white">
                            Ready to Transform Energy Trading?
                        </h2>
                        <p className="text-xl text-dark-300 mb-8">
                            Join thousands of users already trading renewable energy on the blockchain.
                        </p>
                        <Link to="/register" className="btn-primary text-lg">
                            Start Trading Now <ArrowRight className="inline ml-2" size={20} />
                        </Link>
                    </motion.div>
                </div>
            </section>

            {/* Footer */}
            <footer className="py-12 px-6 border-t border-dark-700">
                <div className="max-w-7xl mx-auto text-center text-dark-400">
                    <p>&copy; 2026 Energy Exchange DeFi Platform. Built for a sustainable future.</p>
                </div>
            </footer>
        </div>
    );
}
