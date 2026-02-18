import { Receipt, CheckCircle } from 'lucide-react';

export default function BillingHistory() {
    const bills = [
        { month: 'June 2026', amount: '$128.45', status: 'Paid', date: 'Jul 1, 2026', consumption: '285 kWh' },
        { month: 'May 2026', amount: '$142.30', status: 'Paid', date: 'Jun 1, 2026', consumption: '310 kWh' },
        { month: 'April 2026', amount: '$165.20', status: 'Paid', date: 'May 1, 2026', consumption: '350 kWh' },
        { month: 'March 2026', amount: '$138.90', status: 'Paid', date: 'Apr 1, 2026', consumption: '290 kWh' },
    ];

    return (
        <div className="space-y-6">
            <div className="glass-card p-6">
                <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 bg-primary/10 rounded-lg text-primary">
                        <Receipt size={24} />
                    </div>
                    <div>
                        <h2 className="text-lg font-bold">Billing History</h2>
                        <p className="text-sm text-muted-foreground">View and download past statements</p>
                    </div>
                </div>

                <div className="space-y-4">
                    {bills.map((bill, index) => (
                        <div key={index} className="flex flex-col md:flex-row md:items-center justify-between p-4 border border-border/50 rounded-lg hover:bg-secondary/5 transition-colors">
                            <div className="mb-2 md:mb-0">
                                <p className="font-semibold text-foreground">{bill.month}</p>
                                <p className="text-sm text-muted-foreground">{bill.date} • {bill.consumption}</p>
                            </div>
                            <div className="flex items-center gap-6">
                                <div className="text-right">
                                    <p className="font-bold text-foreground">{bill.amount}</p>
                                    <div className="flex items-center gap-1 text-green-500 text-xs font-medium">
                                        <CheckCircle size={10} />
                                        <span>{bill.status}</span>
                                    </div>
                                </div>
                                <button className="px-3 py-1.5 border border-border rounded-md text-xs hover:bg-muted transition-colors">
                                    Download
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
