import { useEffect, useState } from "react";
import { useData, useAuth } from "@/lib/store";
import { RecentActivity } from "@/components/dashboard/RecentActivity";
import { Play, Database, Award, Clock, ArrowRight, Zap, TrendingUp, AlertCircle, CheckCircle2, BookOpen, Wrench } from "lucide-react";
import { Link } from "react-router-dom";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

export default function UserDashboard() {
    const { user } = useAuth();
    const { getRecords, getSessions } = useData();
    const [stats, setStats] = useState({
        myRecords: 0,
        mySessions: 0,
        lastActive: 'Never',
        totalPellets: 0
    });
    const [activities, setActivities] = useState([]);

    const [chartData, setChartData] = useState([]);

    useEffect(() => {
        if (!user) return;

        const loadData = async () => {
            const allRecords = await getRecords();
            const records = allRecords.filter(r => r.operator === user.username);
            const sessions = getSessions().filter(s => s.operator === user.username);

            // Stats calculation
            const today = new Date().toLocaleDateString();
            const todaysRecords = records.filter(r => new Date(r.timestamp).toLocaleDateString() === today);

            const totalPellets = todaysRecords.reduce((sum, r) => sum + (parseInt(r.totalPellets) || 0), 0);
            const lastRecord = records.length > 0 ? records[0] : null; // Already sorted by backend if query has ORDER BY, else sort

            setStats({
                myRecords: records.length,
                mySessions: records.length,
                lastActive: lastRecord ? new Date(lastRecord.timestamp).toLocaleDateString() : 'Never',
                totalPellets
            });

            // Calculate Hourly Data for Today
            const hourlyMap = new Array(24).fill(0);
            todaysRecords.forEach(r => {
                const date = new Date(r.timestamp);
                const hour = date.getHours();
                hourlyMap[hour] += (parseInt(r.totalPellets) || 0);
            });

            const currentChartData = [];
            // Show range 06:00 to 22:00 for visual relevance
            for (let i = 6; i <= 22; i++) {
                currentChartData.push({
                    time: `${String(i).padStart(2, '0')}:00`,
                    val: hourlyMap[i]
                });
            }
            setChartData(currentChartData);

            // Recent Activity
            const acts = records.map(r => {
                const durationSeconds = r.duration || 0;
                const mins = Math.floor(durationSeconds / 60);
                const secs = durationSeconds % 60;
                const durationText = `${mins}m ${secs}s`;

                return {
                    type: 'session',
                    operator: 'You',
                    action: 'completed a session',
                    details: `${r.totalPellets} pellets • ${durationText}`,
                    timestamp: r.timestamp
                };
            });
            // Ensure sorting if backend didn't
            acts.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

            setActivities(acts.slice(0, 5));


        };
        loadData();
    }, [user]);

    return (
        <div className="space-y-8 pb-10">
            {/* Operator Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1">
                    <h1 className="text-3xl font-bold tracking-tight text-foreground flex items-center gap-2">
                        Station Alpha <span className="text-muted-foreground text-lg font-normal">/ {user?.name || "Operator"}</span>
                    </h1>
                    <div className="flex items-center gap-3 text-sm">
                        <span className="flex items-center gap-1.5 text-emerald-500 font-medium bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                            </span>
                            System Online
                        </span>
                        <span className="text-muted-foreground">Shift ID: #SH-2024-884</span>
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    <Link
                        to="/user/sensors"
                        className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl text-sm font-bold hover:bg-blue-500 transition-all shadow-lg shadow-blue-500/20 hover:shadow-blue-500/30 hover:-translate-y-0.5"
                    >
                        <Play fill="currentColor" size={16} />
                        Start Session
                    </Link>
                </div>
            </div>

            {/* Mission Control Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* 1. Shift Performance (Large) */}
                <div className="lg:col-span-2 rounded-2xl border border-blue-500/10 bg-gradient-to-br from-blue-500/5 via-transparent to-transparent p-6 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-4 opacity-10">
                        <TrendingUp size={120} />
                    </div>

                    <div className="relative z-10 flex flex-col h-full justify-between">
                        <div className="space-y-6">
                            {/* Shift Header */}
                            <div className="flex justify-between items-start">
                                <div>
                                    <h3 className="text-lg font-bold text-foreground flex items-center gap-2">
                                        Shift Output
                                        <span className="text-xs font-medium text-emerald-500 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full flex items-center gap-1">
                                            <TrendingUp size={10} /> +12%
                                        </span>
                                    </h3>
                                    <p className="text-sm text-muted-foreground">Real-time production metrics</p>
                                </div>
                                <div className="text-right">
                                    <div className="text-4xl font-mono font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-cyan-400">
                                        {stats.totalPellets.toLocaleString()}
                                    </div>
                                    <div className="text-xs text-muted-foreground font-medium mt-1">
                                        Target: 50k <span className="text-blue-500 font-bold">({(stats.totalPellets / 50000 * 100).toFixed(1)}%)</span>
                                    </div>
                                </div>
                            </div>

                            {/* Progress Bar */}
                            <div className="space-y-2 relative">
                                <div className="h-4 w-full bg-secondary/50 rounded-full overflow-hidden border border-border/50 shadow-inner">
                                    <div
                                        className="h-full bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-400 relative rounded-full shadow-[0_0_20px_rgba(59,130,246,0.4)] transition-all duration-1000 ease-out"
                                        style={{ width: `${Math.min(100, (stats.totalPellets / 50000 * 100))}%` }}
                                    >
                                        <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.3),transparent)] w-1/2 h-full skew-x-[-20deg] animate-[shimmer_2s_infinite]"></div>
                                    </div>
                                </div>
                                <div className="flex justify-between text-[10px] font-bold text-muted-foreground px-1 uppercase tracking-wider">
                                    <span>Start</span>
                                    <span>25k</span>
                                    <span>50k Target</span>
                                </div>
                            </div>
                        </div>

                        {/* Chart Area */}
                        <div className="h-48 mt-8 -mx-2">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={chartData}>
                                    <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'var(--muted-foreground)' }} />
                                    <Tooltip
                                        cursor={{ fill: 'transparent' }}
                                        contentStyle={{
                                            backgroundColor: 'hsl(var(--card))',
                                            border: '1px solid hsl(var(--border))',
                                            borderRadius: '8px',
                                            color: 'hsl(var(--foreground))'
                                        }}
                                    />
                                    <Bar dataKey="val" radius={[4, 4, 0, 0]}>
                                        {chartData.map((entry, index) => (
                                            <Cell
                                                key={`cell-${index}`}
                                                fill={entry.val > 400 ? '#3b82f6' : 'hsl(var(--muted))'}
                                                className="hover:opacity-80 transition-opacity"
                                            />
                                        ))}
                                    </Bar>
                                </BarChart>
                            </ResponsiveContainer>

                        </div>
                    </div>
                </div>

                {/* 2. Process Control (Side Column) */}
                <div className="space-y-6">
                    {/* Environment / Process Card */}
                    <div className="rounded-2xl border border-border/50 bg-card/50 p-6 relative overflow-hidden backdrop-blur-sm">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="font-bold text-foreground flex items-center gap-2">
                                <Zap size={18} className="text-amber-500" />
                                Process Control
                            </h3>
                            <span className="text-[10px] uppercase font-bold text-muted-foreground border border-border px-2 py-0.5 rounded-full">Live</span>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            {/* Moisture */}
                            <div className="p-3 rounded-xl bg-blue-500/10 border border-blue-500/20">
                                <div className="text-xs text-blue-500 font-bold uppercase mb-1">Moisture</div>
                                <div className="text-2xl font-mono font-bold text-foreground">11.4<span className="text-sm font-sans text-muted-foreground ml-0.5">%</span></div>
                                <div className="h-1 w-full bg-blue-500/20 rounded-full mt-2 overflow-hidden">
                                    <div className="h-full bg-blue-500 w-[60%]"></div>
                                </div>
                            </div>
                            {/* Temp */}
                            <div className="p-3 rounded-xl bg-orange-500/10 border border-orange-500/20">
                                <div className="text-xs text-orange-500 font-bold uppercase mb-1">Extruder</div>
                                <div className="text-2xl font-mono font-bold text-foreground">82<span className="text-sm font-sans text-muted-foreground ml-0.5">°C</span></div>
                                <div className="h-1 w-full bg-orange-500/20 rounded-full mt-2 overflow-hidden">
                                    <div className="h-full bg-orange-500 w-[82%]"></div>
                                </div>
                            </div>
                        </div>

                        {/* Quality Indicator */}
                        <div className="mt-4 pt-4 border-t border-border/50">
                            <div className="flex justify-between items-end mb-2">
                                <div className="text-sm font-medium text-muted-foreground">Quality Score</div>
                                <div className="text-xl font-bold text-emerald-500">98.5%</div>
                            </div>
                            <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                <CheckCircle2 size={12} className="text-emerald-500" />
                                <span>Optimal formulation mix</span>
                            </div>
                        </div>
                    </div>

                    {/* Active Alerts */}
                    <Link to="/user/notifications" className="block rounded-2xl border border-amber-500/20 bg-amber-500/5 p-6 hover:bg-amber-500/10 transition-colors group">
                        <div className="flex justify-between items-start mb-2">
                            <h3 className="font-bold text-amber-600 dark:text-amber-500">System Alerts</h3>
                            <div className="relative">
                                <AlertCircle className="text-amber-500 group-hover:scale-110 transition-transform" size={24} />
                                <span className="absolute -top-1 -right-1 flex h-3 w-3">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-500"></span>
                                </span>
                            </div>
                        </div>
                        <p className="text-sm text-muted-foreground mb-4">Calibration required for Sensor B-02.</p>
                        <div className="text-xs font-bold text-amber-600 uppercase tracking-wider flex items-center gap-1">
                            Resolve Action <ArrowRight size={12} />
                        </div>
                    </Link>
                </div>
            </div>

            {/* Live Feed & Actions Row */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Live Camera Placeholder */}
                {/* Live Camera Placeholder */}
                <div className="lg:col-span-1 rounded-2xl border border-white/10 bg-black overflow-hidden relative group min-h-[220px] ring-1 ring-white/5 shadow-2xl">
                    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-40 group-hover:opacity-50 transition-opacity grayscale hover:grayscale-0 duration-500"></div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/40"></div>

                    {/* Scan lines */}
                    <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] z-0 bg-[length:100%_4px,3px_100%] pointer-events-none"></div>

                    <div className="absolute top-4 left-4 right-4 flex justify-between items-start z-10">
                        <div className="flex items-center gap-2 px-2 py-1 bg-red-500/10 backdrop-blur-md border border-red-500/30 rounded text-[10px] font-bold text-red-500">
                            <div className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse"></div>
                            LIVE
                        </div>
                        <div className="flex items-center gap-1.5 text-[10px] font-mono text-white/50 bg-black/40 px-2 py-1 rounded border border-white/10">
                            <div className="w-1.5 h-1.5 rounded-full bg-white/20"></div>
                            REC
                        </div>
                    </div>

                    <div className="absolute bottom-4 left-4 right-4">
                        <div className="flex justify-between items-end">
                            <div>
                                <div className="text-xs text-muted-foreground font-mono">CAM-01</div>
                                <div className="font-bold text-white">Line A Conveyor</div>
                            </div>
                            <Award className="text-white/20 group-hover:text-emerald-500 transition-colors" size={24} />
                        </div>
                    </div>
                </div>

                {/* Quick Actions Grid (Spans 2 cols now) */}
                <div className="lg:col-span-2 grid grid-cols-2 md:grid-cols-4 gap-4">
                    <Link to="/user/sensors" className="p-4 rounded-xl border border-border/50 bg-card hover:bg-card/80 hover:border-primary/50 transition-all group flex flex-col items-center justify-center gap-2 text-center h-full">
                        <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-500 group-hover:bg-blue-500 group-hover:text-white transition-colors">
                            <Play size={20} fill="currentColor" />
                        </div>
                        <span className="font-bold text-sm">New Session</span>
                    </Link>
                    <Link to="/user/standards" className="p-4 rounded-xl border border-border/50 bg-card hover:bg-card/80 hover:border-purple-500/50 transition-all group flex flex-col items-center justify-center gap-2 text-center h-full">
                        <div className="w-10 h-10 rounded-full bg-purple-500/10 flex items-center justify-center text-purple-500 group-hover:bg-purple-500 group-hover:text-white transition-colors">
                            <BookOpen size={20} />
                        </div>
                        <span className="font-bold text-sm">Standards</span>
                    </Link>
                    <Link to="/user/maintenance" className="p-4 rounded-xl border border-border/50 bg-card hover:bg-card/80 hover:border-orange-500/50 transition-all group flex flex-col items-center justify-center gap-2 text-center h-full">
                        <div className="w-10 h-10 rounded-full bg-orange-500/10 flex items-center justify-center text-orange-500 group-hover:bg-orange-500 group-hover:text-white transition-colors">
                            <Wrench size={20} />
                        </div>
                        <span className="font-bold text-sm">Maintenance</span>
                    </Link>
                    <Link to="/user/reports" className="p-4 rounded-xl border border-border/50 bg-card hover:bg-card/80 hover:border-emerald-500/50 transition-all group flex flex-col items-center justify-center gap-2 text-center h-full">
                        <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-500 group-hover:bg-emerald-500 group-hover:text-white transition-colors">
                            <Database size={20} />
                        </div>
                        <span className="font-bold text-sm">History</span>
                    </Link>
                </div>
            </div>

            {/* Recent Activity Section */}
            <div className="rounded-2xl border border-white/5 bg-card/50 backdrop-blur-sm shadow-sm overflow-hidden">
                <div className="flex items-center justify-between p-4 border-b border-border/40 bg-secondary/10">
                    <div className="flex items-center gap-2">
                        <div className="p-1.5 bg-primary/10 rounded-md text-primary">
                            <Clock size={16} />
                        </div>
                        <h3 className="text-sm font-bold tracking-tight uppercase">Control Log</h3>
                    </div>
                    <Link to="/user/reports" className="text-xs font-medium text-muted-foreground hover:text-primary transition-colors flex items-center gap-1">
                        View Full History <ArrowRight size={12} />
                    </Link>
                </div>
                <div className="p-4">
                    <RecentActivity activities={activities} />
                </div>
            </div>
        </div >
    );
}
