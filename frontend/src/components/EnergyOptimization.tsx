import { Lightbulb, ArrowRight, Zap, AlertTriangle, Clock } from 'lucide-react';

export default function EnergyOptimization() {
    const suggestions = [
        {
            id: 1,
            title: 'Shift Load to Off-Peak',
            description: 'Move heavy appliance usage (laundry, dishwasher) to 13:00-15:00 when solar generation is highest.',
            savings: '$15.50/mo',
            impact: 'High',
            type: 'schedule',
            icon: Clock,
            color: 'text-blue-500'
        },
        {
            id: 2,
            title: 'Optimize HVAC Settings',
            description: 'Increasing cooling setpoint by 1°C can reduce consumption by 8% without impacting comfort.',
            savings: '$8.20/mo',
            impact: 'Medium',
            type: 'device',
            icon: Zap,
            color: 'text-yellow-500'
        },
        {
            id: 3,
            title: 'Peak Demand Warning',
            description: 'Grid demand is forecasted to be high tomorrow between 18:00-20:00. Reduce usage to avoid surcharge.',
            savings: '$5.00/event',
            impact: 'Medium',
            type: 'alert',
            icon: AlertTriangle,
            color: 'text-red-500'
        }
    ];

    return (
        <div className="space-y-6">
            <div className="glass-card p-6 border-l-4 border-primary">
                <div className="flex items-start justify-between">
                    <div>
                        <h2 className="text-lg font-bold flex items-center gap-2">
                            <Lightbulb size={20} className="text-primary" />
                            AI Energy Optimization
                        </h2>
                        <p className="text-sm text-muted-foreground mt-1">
                            Smart suggestions based on your consumption patterns and market rates.
                        </p>
                    </div>
                    <div className="text-right">
                        <p className="text-xs text-muted-foreground">Est. Monthly Savings</p>
                        <p className="text-2xl font-bold text-green-500">$28.70</p>
                    </div>
                </div>
            </div>

            <div className="grid gap-4">
                {suggestions.map((item) => (
                    <div key={item.id} className="glass-card p-5 hover:border-primary/30 transition-colors cursor-pointer group">
                        <div className="flex items-start gap-4">
                            <div className={`p-3 rounded-full bg-secondary/10 ${item.color}`}>
                                <item.icon size={20} />
                            </div>
                            <div className="flex-1">
                                <div className="flex items-center justify-between mb-1">
                                    <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                                        {item.title}
                                    </h3>
                                    <span className={`px-2 py-0.5 rounded text-xs font-medium ${item.impact === 'High' ? 'bg-green-500/10 text-green-500' : 'bg-yellow-500/10 text-yellow-500'
                                        }`}>
                                        {item.impact} Impact
                                    </span>
                                </div>
                                <p className="text-sm text-muted-foreground mb-3 leading-relaxed">
                                    {item.description}
                                </p>
                                <div className="flex items-center justify-between">
                                    <p className="text-sm font-medium text-green-500">
                                        Potential Savings: {item.savings}
                                    </p>
                                    <button className="text-xs flex items-center gap-1 text-primary font-medium hover:underline">
                                        Apply Action <ArrowRight size={12} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
