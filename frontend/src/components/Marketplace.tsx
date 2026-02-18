import { useState } from 'react';
import { Search, ShoppingCart } from 'lucide-react';

export default function Marketplace() {
    const [searchTerm, setSearchTerm] = useState('');
    const [marketplaceFilter, setMarketplaceFilter] = useState('all');

    const marketplaceOffers = [
        { id: 1, seller: 'Solar Farm A', source: 'solar', price: 0.12, available: 500, location: '5 km away', rating: 4.8 },
        { id: 2, seller: 'Wind Energy Co', source: 'wind', price: 0.14, available: 300, location: '12 km away', rating: 4.9 },
        { id: 3, seller: 'Community Solar', source: 'solar', price: 0.13, available: 200, location: '3 km away', rating: 4.7 },
        { id: 4, seller: 'Green Power LLC', source: 'hydro', price: 0.11, available: 450, location: '8 km away', rating: 4.6 },
        { id: 5, seller: 'Local Prosumer', source: 'solar', price: 0.15, available: 50, location: '1 km away', rating: 5.0 },
    ];

    const filteredOffers = marketplaceOffers.filter(offer => {
        const matchesFilter = marketplaceFilter === 'all' || offer.source === marketplaceFilter;
        const matchesSearch = offer.seller.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesFilter && matchesSearch;
    });

    const handlePurchase = (offerId: number) => {
        alert(`Purchase initiated for offer ${offerId}. This would trigger a smart contract transaction.`);
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row gap-4 mb-6">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground h-4 w-4" />
                    <input
                        type="text"
                        placeholder="Search sellers..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-9 pr-4 py-2 bg-background border border-input rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                </div>
                <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0">
                    {['all', 'solar', 'wind', 'hydro'].map((filter) => (
                        <button
                            key={filter}
                            onClick={() => setMarketplaceFilter(filter)}
                            className={`px-3 py-1.5 rounded-md text-sm font-medium capitalize transition-colors whitespace-nowrap ${marketplaceFilter === filter
                                    ? 'bg-primary text-primary-foreground'
                                    : 'bg-muted text-muted-foreground hover:bg-muted/80'
                                }`}
                        >
                            {filter}
                        </button>
                    ))}
                </div>
            </div>

            {/* Marketplace Offers Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredOffers.map((offer) => (
                    <div key={offer.id} className="glass-card p-5 hover:border-primary/50 transition-colors">
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <h3 className="font-bold text-foreground">{offer.seller}</h3>
                                <p className="text-xs text-muted-foreground capitalize">{offer.source} Energy</p>
                            </div>
                            <div className="flex items-center bg-yellow-500/10 px-2 py-1 rounded text-xs font-medium text-yellow-600">
                                <span>★ {offer.rating}</span>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3 mb-4 text-sm">
                            <div className="bg-muted/50 p-2 rounded">
                                <p className="text-xs text-muted-foreground">Price</p>
                                <p className="font-semibold text-foreground">${offer.price}/kWh</p>
                            </div>
                            <div className="bg-muted/50 p-2 rounded">
                                <p className="text-xs text-muted-foreground">Available</p>
                                <p className="font-semibold text-foreground">{offer.available} kWh</p>
                            </div>
                        </div>

                        <div className="flex items-center text-xs text-muted-foreground mb-4">
                            <span className="mr-2">📍 {offer.location}</span>
                        </div>

                        <button
                            onClick={() => handlePurchase(offer.id)}
                            className="w-full py-2 bg-primary text-primary-foreground rounded-md text-sm font-medium hover:bg-primary/90 transition-colors flex items-center justify-center gap-2"
                        >
                            <ShoppingCart size={14} />
                            Purchase
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}
