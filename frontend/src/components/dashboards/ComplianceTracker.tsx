import React from 'react';
import {
    FileText,
    ShieldCheck,
    AlertCircle,
    History,
    Download,
    CheckCircle2,
    Calendar,
    Activity,
    Search,
    Filter
} from 'lucide-react';

const auditLogs = [
    { id: 'AUD-9201', entity: 'Solar Alpha Ltd', type: 'Emissions Audit', date: '2026-02-15', status: 'Passed', score: '98/100' },
    { id: 'AUD-9205', entity: 'Metro Grid Ops', type: 'Safety Certification', date: '2026-02-12', status: 'Pending Review', score: '-' },
    { id: 'AUD-9210', entity: 'Industrial Hub X', type: 'Tax Compliance', date: '2026-02-10', status: 'Flagged', score: '62/100' },
    { id: 'AUD-9215', entity: 'Wind Farms West', type: 'Grid Intercon', date: '2026-02-05', status: 'Passed', score: '95/100' },
];

export default function ComplianceTracker() {
    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Compliance KPI Overview */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {[
                    { label: 'Overall Compliance', val: '94.2%', icon: <ShieldCheck size={20} className="text-primary" /> },
                    { label: 'Open Audits', val: '12', icon: <History size={20} className="text-blue-500" /> },
                    { label: 'Critical Flags', val: '2', icon: <AlertCircle size={20} className="text-red-500" /> },
                    { label: 'Reports Generated', val: '450+', icon: <FileText size={20} className="text-yellow-500" /> },
                ].map((stat, i) => (
                    <div key={i} className="glass-card p-5">
                        <div className="flex justify-between items-start mb-2">
                            <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">{stat.label}</span>
                            <div className="p-1.5 bg-secondary/20 rounded-lg">{stat.icon}</div>
                        </div>
                        <p className="text-2xl font-bold">{stat.val}</p>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Audit Log Table */}
                <div className="lg:col-span-2 glass-card p-6 min-h-[500px]">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-lg font-bold flex items-center gap-2">
                            <FileText size={20} className="text-primary" />
                            Recent Compliance Audits
                        </h3>
                        <div className="flex gap-2">
                            <div className="relative">
                                <Search size={14} className="absolute left-3 top-2 text-muted-foreground" />
                                <input placeholder="Search entities..." className="pl-8 pr-4 py-1.5 bg-secondary/20 border border-border/50 rounded-lg text-xs w-48 focus:outline-none focus:ring-1 focus:ring-primary" />
                            </div>
                            <button className="p-2 bg-secondary/20 rounded-lg hover:bg-secondary/30 transition-colors">
                                <Filter size={14} />
                            </button>
                        </div>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="text-left border-b border-border/50">
                                    <th className="pb-4 text-[10px] font-black text-muted-foreground uppercase tracking-wider">Audit ID</th>
                                    <th className="pb-4 text-[10px] font-black text-muted-foreground uppercase tracking-wider">Entity Name</th>
                                    <th className="pb-4 text-[10px] font-black text-muted-foreground uppercase tracking-wider">Audit Type</th>
                                    <th className="pb-4 text-[10px] font-black text-muted-foreground uppercase tracking-wider">Status</th>
                                    <th className="pb-4 text-[10px] font-black text-muted-foreground uppercase tracking-wider text-right">Score</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border/30">
                                {auditLogs.map((log, i) => (
                                    <tr key={i} className="hover:bg-secondary/5 transition-colors cursor-pointer group">
                                        <td className="py-4 text-xs font-mono text-muted-foreground">{log.id}</td>
                                        <td className="py-4">
                                            <p className="text-sm font-bold text-foreground">{log.entity}</p>
                                            <p className="text-[10px] text-muted-foreground">{log.date}</p>
                                        </td>
                                        <td className="py-4 text-xs font-medium">{log.type}</td>
                                        <td className="py-4">
                                            <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${log.status === 'Passed' ? 'bg-green-500/10 text-green-500' :
                                                    log.status === 'Flagged' ? 'bg-red-500/10 text-red-500' : 'bg-blue-500/10 text-blue-500'
                                                }`}>
                                                {log.status.toUpperCase()}
                                            </span>
                                        </td>
                                        <td className="py-4 text-right text-sm font-black">{log.score}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <button className="w-full py-4 mt-6 border-t border-border/50 text-xs font-bold text-primary hover:bg-primary/5 transition-all flex items-center justify-center gap-2">
                        <Download size={14} /> DOWNLOAD FULL AUDIT REPORTING PACK (Q1 2026)
                    </button>
                </div>

                {/* Regulation Status & Guidelines */}
                <div className="space-y-6">
                    <div className="glass-card p-6">
                        <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                            <CheckCircle2 size={20} className="text-green-500" />
                            Compliance Checklist
                        </h3>
                        <div className="space-y-4">
                            {[
                                { label: 'Net Zero Framework v2.0', status: 'Adopted' },
                                { label: 'Grid Stability Mandate 2026', status: 'In Progress' },
                                { label: 'Consumer Data Privacy Act', status: 'Adopted' },
                                { label: 'Trans-border Energy Accords', status: 'Pending Review' },
                            ].map((item, i) => (
                                <div key={i} className="flex items-center justify-between p-3 bg-secondary/5 border border-border/30 rounded-xl">
                                    <span className="text-xs font-bold text-foreground">{item.label}</span>
                                    <span className={`text-[9px] font-black uppercase ${item.status === 'Adopted' ? 'text-green-500' :
                                            item.status === 'In Progress' ? 'text-blue-500' : 'text-yellow-500'
                                        }`}>{item.status}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="glass-card p-6 bg-primary/5 border-primary/20">
                        <div className="flex items-center gap-3 mb-4">
                            <Calendar size={20} className="text-primary" />
                            <h4 className="text-sm font-black uppercase tracking-widest text-foreground">Next Review Board</h4>
                        </div>
                        <p className="text-2xl font-bold mb-1 italic">March 12, 2026</p>
                        <p className="text-xs text-muted-foreground mb-4">Subject: Decentralized Identifier (DID) standard for DER registration.</p>
                        <button className="w-full py-2 bg-primary text-white text-xs font-bold rounded-lg hover:opacity-90 transition-all">
                            REGISTER FOR SESSION
                        </button>
                    </div>

                    <div className="glass-card p-5">
                        <h4 className="text-xs font-black text-muted-foreground uppercase mb-4 tracking-tighter">Regulatory Activity</h4>
                        <div className="space-y-4">
                            {[30, 80, 45, 90, 60, 20, 70].map((h, i) => (
                                <div key={i} className="flex items-center gap-2">
                                    <span className="text-[9px] text-muted-foreground w-8">MAR {10 + i}</span>
                                    <div className="flex-1 h-1.5 bg-secondary/20 rounded-full overflow-hidden">
                                        <div className="h-full bg-primary" style={{ width: `${h}%` }} />
                                    </div>
                                    <span className="text-[9px] font-bold w-6">{h}%</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

