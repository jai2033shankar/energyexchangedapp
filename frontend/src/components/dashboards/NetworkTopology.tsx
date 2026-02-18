import React from 'react';
import {
    Globe,
    Activity,
    AlertTriangle,
    Zap,
    Map as MapIcon,
    Info,
    ArrowUpRight,
    ArrowDownRight,
    Search
} from 'lucide-react';

const substations = [
    { id: 1, name: 'North Hub Substation', load: '85%', status: 'Normal', temp: '42°C', health: '98%' },
    { id: 2, name: 'Industrial Zone A', load: '92%', status: 'Warning', temp: '68°C', health: '82%' },
    { id: 3, name: 'Residential Grid East', load: '45%', status: 'Normal', temp: '38°C', health: '95%' },
    { id: 4, name: 'Central Distribution', load: '78%', status: 'Normal', temp: '44°C', health: '97%' },
];

export default function NetworkTopology() {
    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                {/* Main Map Visualization */}
                <div className="lg:col-span-3 glass-card p-6 min-h-[500px] flex flex-col">
                    <div className="flex justify-between items-center mb-6">
                        <div>
                            <h3 className="text-lg font-bold">Grid Topology Map</h3>
                            <p className="text-sm text-muted-foreground">Interactive status of primary transmission nodes.</p>
                        </div>
                        <div className="flex gap-2">
                            <div className="relative">
                                <Search size={16} className="absolute left-3 top-2.5 text-muted-foreground" />
                                <input placeholder="Search nodes..." className="pl-9 pr-4 py-2 bg-secondary/20 border border-border/50 rounded-lg text-xs w-48 focus:outline-none focus:ring-1 focus:ring-primary" />
                            </div>
                            <button className="p-2 bg-secondary/20 rounded-lg hover:bg-secondary/30 transition-colors">
                                <MapIcon size={18} />
                            </button>
                        </div>
                    </div>

                    {/* Mock Grid Map */}
                    <div className="flex-1 relative flex items-center justify-center p-8 border border-dashed border-border/30 rounded-2xl bg-secondary/5 overflow-hidden">
                        <div className="absolute inset-0 opacity-10 pointer-events-none">
                            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px]" />
                        </div>

                        {/* SVG Drawing of Grid Nodes */}
                        <svg className="w-full h-full max-w-2xl max-h-[400px]" viewBox="0 0 800 500">
                            {/* Connection Lines */}
                            <path d="M100 250 L300 150 L500 250 L300 350 Z" fill="none" stroke="hsl(var(--primary)/20)" strokeWidth="2" strokeDasharray="5,5" />
                            <path d="M300 150 L500 100 L700 250 L500 400 L300 350" fill="none" stroke="hsl(var(--primary)/20)" strokeWidth="2" strokeDasharray="5,5" />
                            <line x1="100" y1="250" x2="300" y2="350" stroke="hsl(var(--primary)/20)" strokeWidth="2" strokeDasharray="5,5" />
                            <line x1="500" y1="250" x2="700" y2="250" stroke="hsl(var(--primary)/20)" strokeWidth="2" strokeDasharray="5,5" />

                            {/* Node 1: North */}
                            <g className="cursor-pointer group">
                                <circle cx="300" cy="150" r="12" fill="hsl(var(--primary))" className="animate-pulse" />
                                <circle cx="300" cy="150" r="25" fill="hsl(var(--primary)/10)" />
                                <text x="320" y="145" className="text-[12px] font-bold fill-foreground">Hub North</text>
                                <text x="320" y="160" className="text-[10px] fill-muted-foreground">85% Load</text>
                            </g>

                            {/* Node 2: East (Warning) */}
                            <g className="cursor-pointer group">
                                <circle cx="700" cy="250" r="12" fill="hsl(var(--destructive))" className="animate-pulse" />
                                <circle cx="700" cy="250" r="25" fill="hsl(var(--destructive)/10)" />
                                <text x="620" y="245" className="text-[12px] font-bold fill-foreground text-right">Industrial E</text>
                                <text x="655" y="260" className="text-[10px] fill-destructive font-bold text-right">CRITICAL</text>
                            </g>

                            {/* Node 3: South */}
                            <g className="cursor-pointer group">
                                <circle cx="500" cy="400" r="12" fill="hsl(var(--primary))" />
                                <circle cx="500" cy="400" r="25" fill="hsl(var(--primary)/10)" />
                                <text x="520" y="415" className="text-[12px] font-bold fill-foreground">Sub-Residential</text>
                            </g>

                            {/* Node 4: West */}
                            <g className="cursor-pointer group">
                                <circle cx="100" cy="250" r="12" fill="hsl(var(--primary))" />
                                <circle cx="100" cy="250" r="25" fill="hsl(var(--primary)/10)" />
                                <text x="90" y="285" className="text-[12px] font-bold fill-foreground">Entry Gate 1</text>
                            </g>

                            {/* Node 5: Center */}
                            <g className="cursor-pointer group">
                                <circle cx="400" cy="250" r="15" fill="hsl(var(--primary))" />
                                <circle cx="400" cy="250" r="30" fill="hsl(var(--primary)/5)" stroke="hsl(var(--primary)/30)" />
                                <text x="390" y="230" className="text-[14px] font-black fill-foreground">MAIN CORE</text>
                            </g>
                        </svg>

                        {/* Floating Legend */}
                        <div className="absolute bottom-6 right-6 p-4 glass-card border-border/30 rounded-xl space-y-2">
                            <div className="flex items-center gap-2">
                                <div className="w-3 h-3 rounded-full bg-primary" />
                                <span className="text-[10px] text-muted-foreground">Normal Operation</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-3 h-3 rounded-full bg-destructive animate-pulse" />
                                <span className="text-[10px] text-muted-foreground">Overload Warning</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-3 h-3 rounded-full bg-secondary" />
                                <span className="text-[10px] text-muted-foreground">Maintenance Mode</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Node Details Sidebar */}
                <div className="space-y-6">
                    <div className="glass-card p-5">
                        <h4 className="text-sm font-bold mb-4 flex items-center gap-2">
                            <Info size={16} className="text-primary" />
                            Live Node Analysis
                        </h4>
                        <div className="space-y-4">
                            {substations.map(node => (
                                <div key={node.id} className="p-3 bg-secondary/5 border border-border/30 rounded-xl hover:bg-secondary/10 transition-colors cursor-pointer group">
                                    <div className="flex justify-between items-center mb-1">
                                        <p className="text-[11px] font-bold text-foreground">{node.name}</p>
                                        <span className={`text-[10px] font-black ${node.status === 'Warning' ? 'text-destructive' : 'text-green-500'}`}>
                                            {node.status.toUpperCase()}
                                        </span>
                                    </div>
                                    <div className="grid grid-cols-2 gap-2 mt-2">
                                        <div>
                                            <p className="text-[9px] text-muted-foreground uppercase">Load</p>
                                            <p className="text-xs font-bold">{node.load}</p>
                                        </div>
                                        <div>
                                            <p className="text-[9px] text-muted-foreground uppercase">Health</p>
                                            <p className="text-xs font-bold">{node.health}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="glass-card p-5">
                        <h4 className="text-sm font-bold mb-4 flex items-center gap-2">
                            <Activity size={16} className="text-blue-500" />
                            Grid Frequency
                        </h4>
                        <div className="text-center p-4">
                            <p className="text-4xl font-black text-foreground">50.02 <span className="text-xl font-normal text-muted-foreground">Hz</span></p>
                            <p className="text-xs text-green-500 font-medium flex items-center justify-center gap-1 mt-1">
                                <ArrowUpRight size={12} /> STABLE
                            </p>
                        </div>
                        <div className="w-full h-1 bg-secondary/20 rounded-full mt-4 overflow-hidden">
                            <div className="h-full bg-primary w-[75%] shadow-[0_0_10px_rgba(var(--primary-rgb),0.5)]" />
                        </div>
                        <div className="flex justify-between mt-2">
                            <span className="text-[10px] text-muted-foreground uppercase">49.8 Hz</span>
                            <span className="text-[10px] text-muted-foreground uppercase">50.2 Hz</span>
                        </div>
                    </div>

                    <div className="glass-card p-5">
                        <h4 className="text-sm font-bold mb-3 flex items-center gap-2">
                            <Zap size={16} className="text-yellow-500" />
                            Reactive Power
                        </h4>
                        <div className="flex justify-between items-end">
                            <div>
                                <p className="text-2xl font-bold">12.4 <span className="text-xs text-muted-foreground">MVAR</span></p>
                                <p className="text-[10px] text-muted-foreground">Inductive load predominant</p>
                            </div>
                            <div className="h-10 w-20 bg-secondary/10 rounded overflow-hidden">
                                {/* Simple bar visual */}
                                <div className="flex items-end h-full gap-0.5 px-1 bg-primary/5">
                                    {[30, 45, 60, 40, 80, 50, 70].map((h, i) => (
                                        <div key={i} className="flex-1 bg-primary/30 rounded-t-[1px]" style={{ height: `${h}%` }} />
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

