import { useState, useEffect } from "react";
import { useData, useAuth } from "@/lib/store";
import { FileText, Download, Calendar, Filter, Search, TrendingUp, Clock } from "lucide-react";

export default function Reports() {
    const { getRecords } = useData();
    const { user } = useAuth();
    const [myRecords, setMyRecords] = useState([]);

    useEffect(() => {
        if (!user) return;
        const fetchReports = async () => {
            const allRecords = await getRecords();
            const records = allRecords.filter(r => r.operator === user.username);
            setMyRecords(records);
        }
        fetchReports();
    }, [user]);

    return (
        <div className="space-y-8 pb-10 animate-in fade-in duration-500">
            {/* Header / Actions */}
            <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
                <div className="space-y-1">
                    <h1 className="text-3xl font-bold tracking-tight text-foreground">My Activity</h1>
                    <p className="text-muted-foreground font-medium">Detailed session logs and performance analysis.</p>
                </div>
                <div className="flex flex-wrap gap-2 w-full md:w-auto">
                    <div className="relative flex-1 md:flex-none">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={16} />
                        <input
                            type="text"
                            placeholder="Search logs..."
                            className="w-full md:w-64 pl-10 pr-4 py-2 rounded-xl border border-input bg-background/50 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium text-sm"
                        />
                    </div>
                    <button className="inline-flex items-center gap-2 px-4 py-2 bg-card hover:bg-secondary/80 border border-border shadow-sm rounded-xl text-sm font-semibold transition-colors">
                        <Filter size={16} className="text-muted-foreground" />
                        <span>Filter</span>
                    </button>
                </div>
            </div>

            {/* Summary Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 rounded-xl border bg-card/50 backdrop-blur-sm flex items-center gap-4">
                    <div className="p-3 bg-blue-500/10 text-blue-500 rounded-lg">
                        <FileText size={24} />
                    </div>
                    <div>
                        <p className="text-sm font-medium text-muted-foreground">Total Sessions</p>
                        <h3 className="text-2xl font-bold">{myRecords.length}</h3>
                    </div>
                </div>
                <div className="p-4 rounded-xl border bg-card/50 backdrop-blur-sm flex items-center gap-4">
                    <div className="p-3 bg-emerald-500/10 text-emerald-500 rounded-lg">
                        <TrendingUp size={24} />
                    </div>
                    <div>
                        <p className="text-sm font-medium text-muted-foreground">Avg. Throughput</p>
                        <h3 className="text-2xl font-bold">42.5 <span className="text-xs font-normal text-muted-foreground">kg/hr</span></h3>
                    </div>
                </div>
                <div className="p-4 rounded-xl border bg-card/50 backdrop-blur-sm flex items-center gap-4">
                    <div className="p-3 bg-amber-500/10 text-amber-500 rounded-lg">
                        <Calendar size={24} />
                    </div>
                    <div>
                        <p className="text-sm font-medium text-muted-foreground">Active Days</p>
                        <h3 className="text-2xl font-bold">12</h3>
                    </div>
                </div>
            </div>

            {/* Reports Grid */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {myRecords.length === 0 ? (
                    <div className="col-span-full flex flex-col items-center justify-center p-16 text-center border-2 border-dashed border-border/50 rounded-2xl bg-card/30">
                        <div className="w-16 h-16 bg-secondary/50 rounded-full flex items-center justify-center mb-4">
                            <FileText className="text-muted-foreground/50" size={32} />
                        </div>
                        <h3 className="text-lg font-semibold">No logs found</h3>
                        <p className="text-muted-foreground max-w-sm mt-1">Start a sensor session to generate your first activity log.</p>
                    </div>
                ) : (
                    myRecords.map((report) => (
                        <div key={report.id} className="group flex flex-col rounded-2xl border bg-card/80 backdrop-blur-sm p-6 shadow-sm hover:shadow-lg hover:border-blue-500/30 hover:ring-1 hover:ring-blue-500/20 transition-all duration-300 relative overflow-hidden">
                            <div className="flex items-start justify-between mb-6">
                                <div>
                                    <div className="flex items-center gap-2 mb-1">
                                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-secondary uppercase text-muted-foreground border border-border/50">
                                            Station Alpha
                                        </span>
                                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/10 text-emerald-600 border border-emerald-500/20 uppercase">
                                            Completed
                                        </span>
                                    </div>
                                    <h3 className="font-bold text-lg text-foreground flex items-center gap-2">
                                        Session #{String(report.id).padStart(8, '0').slice(0, 8)}
                                    </h3>
                                    <p className="text-xs text-muted-foreground">
                                        {new Date(report.timestamp).toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                                    </p>
                                </div>
                                <div className="p-2 bg-secondary/50 rounded-lg text-muted-foreground group-hover:bg-blue-500 group-hover:text-white transition-colors">
                                    <Download size={18} />
                                </div>
                            </div>

                            <div className="space-y-4 flex-1">
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="p-3 bg-secondary/30 rounded-xl border border-border/50">
                                        <span className="text-xs text-muted-foreground block mb-1">Items</span>
                                        <span className="text-xl font-bold text-foreground tracking-tight">{(Number(report.totalPellets) || 0).toLocaleString()}</span>
                                    </div>
                                    <div className="p-3 bg-secondary/30 rounded-xl border border-border/50">
                                        <span className="text-xs text-muted-foreground block mb-1">Avg Size</span>
                                        <span className="text-xl font-bold text-foreground tracking-tight">{Number(report.avgSize || 0).toFixed(2)}<span className="text-sm font-normal text-muted-foreground ml-1">mm</span></span>
                                    </div>
                                </div>

                                <div className="flex items-center justify-between text-xs py-2 border-t border-border/50">
                                    <div className="flex items-center gap-1.5 text-muted-foreground">
                                        <Calendar size={12} />
                                        <span>{new Date(report.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                                    </div>
                                    <div className="flex items-center gap-1.5 font-medium text-foreground">
                                        <Clock size={12} className="text-blue-500" />
                                        <span>{report.duration ? `${Math.floor(report.duration / 60)}m ${report.duration % 60}s` : 'N/A'}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
