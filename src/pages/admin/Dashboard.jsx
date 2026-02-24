import { useEffect, useState } from "react";
import { useData } from "@/lib/store";
import { RecentActivity } from "@/components/dashboard/RecentActivity";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Database, Activity, Users, Server, ArrowUpRight, ArrowDownRight, MoreHorizontal, Calendar, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Dashboard() {
    const { getRecords, getSessions, getUsers } = useData();
    const [stats, setStats] = useState({
        totalRecords: 0,
        activeSessions: 0,
        avgSize: 0,
        totalUsers: 0
    });
    const [recentActivity, setRecentActivity] = useState([]);
    const [chartData, setChartData] = useState([]);

    useEffect(() => {
        const loadData = async () => {
            const records = await getRecords();
            const sessions = getSessions();
            const users = await getUsers();

            const totalRecords = records.length;
            const activeSessions = sessions.filter(s => !s.endTime).length;
            const avgSize = records.length > 0
                ? (records.reduce((sum, r) => sum + parseFloat(r.avgSize || 0), 0) / records.length).toFixed(2)
                : 0;

            setStats({
                totalRecords,
                activeSessions,
                avgSize,
                totalUsers: users.length
            });

            const activities = [
                ...records.map(r => ({
                    type: 'record',
                    operator: r.operator,
                    action: 'logged measurement',
                    details: `${r.totalPellets} pellets • ${r.avgSize}mm`,
                    timestamp: r.timestamp,
                    icon: Database
                })),
                ...sessions.filter(s => s.endTime).map(s => ({
                    type: 'session',
                    operator: s.operator,
                    action: 'finished session',
                    details: `${Math.floor((new Date(s.endTime) - new Date(s.startTime)) / 60000)}m duration`,
                    timestamp: s.endTime,
                    icon: Activity
                }))
            ].sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp)).slice(0, 6);

            setRecentActivity(activities);

            const last7Days = Array.from({ length: 7 }, (_, i) => {
                const d = new Date();
                d.setDate(d.getDate() - i);
                return d.toISOString().split('T')[0];
            }).reverse();

            const data = last7Days.map(date => {
                const dayRecords = records.filter(r => r.timestamp.startsWith(date));
                return {
                    name: new Date(date).toLocaleDateString('en-US', { weekday: 'short' }),
                    count: dayRecords.length,
                    avg: dayRecords.length > 0
                        ? (dayRecords.reduce((sum, r) => sum + parseFloat(r.avgSize || 0), 0) / dayRecords.length).toFixed(1)
                        : 0
                };
            });

            setChartData(data);
        };
        loadData();
    }, []);

    const StatCard = ({ title, value, icon: Icon, description, trend, colorClass }) => (
        <div className="relative overflow-hidden rounded-[1.5rem] bg-card border border-border/50 p-6 shadow-sm hover:shadow-md transition-all group">
            <div className={cn("absolute top-0 right-0 w-32 h-32 bg-gradient-to-br opacity-10 rounded-full blur-3xl -mr-10 -mt-10", colorClass)} />
            <div className="flex items-start justify-between">
                <div>
                    <p className="text-sm font-medium text-muted-foreground">{title}</p>
                    <h3 className="text-3xl font-black mt-2 tracking-tight">{value}</h3>
                </div>
                <div className={cn("p-3 rounded-xl bg-gradient-to-br opacity-80 text-white shadow-lg", colorClass)}>
                    <Icon size={20} />
                </div>
            </div>
            <div className="mt-4 flex items-center gap-2 text-xs font-medium">
                {trend === 'up' ? (
                    <span className="text-emerald-500 flex items-center gap-0.5"><ArrowUpRight size={14} /> +12%</span>
                ) : (
                    <span className="text-rose-500 flex items-center gap-0.5"><ArrowDownRight size={14} /> -2%</span>
                )}
                <span className="text-muted-foreground opacity-70">vs last week</span>
            </div>
        </div>
    );

    return (
        <div className="space-y-8 animate-in fade-in duration-500 pb-10">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-black tracking-tight text-foreground">Mission Control</h1>
                    <p className="text-muted-foreground mt-1">System overview and performance metrics.</p>
                </div>
                <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground bg-secondary/30 px-4 py-2 rounded-full border border-border/50">
                    <Calendar size={14} />
                    <span>{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</span>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                <StatCard
                    title="Total Records"
                    value={stats.totalRecords}
                    icon={Database}
                    description="Total logs"
                    trend="up"
                    colorClass="from-blue-500 to-indigo-600"
                />
                <StatCard
                    title="Active Sessions"
                    value={stats.activeSessions}
                    icon={Activity}
                    description="Live runs"
                    trend="down"
                    colorClass="from-emerald-500 to-teal-600"
                />
                <StatCard
                    title="Avg Ratio"
                    value={`${stats.avgSize}`}
                    icon={Server}
                    description="Pellet size"
                    trend="up"
                    colorClass="from-amber-500 to-orange-600"
                />
                <StatCard
                    title="Total Operators"
                    value={stats.totalUsers}
                    icon={Users}
                    description="Team size"
                    trend="up"
                    colorClass="from-violet-500 to-purple-600"
                />
            </div>

            {/* Main Content Grid */}
            <div className="grid gap-6 md:grid-cols-12">
                {/* Chart Section */}
                <div className="col-span-1 md:col-span-8 rounded-[2rem] border border-border/50 bg-card shadow-sm p-8">
                    <div className="flex items-center justify-between mb-8">
                        <div>
                            <h3 className="font-bold text-lg flex items-center gap-2"><Zap size={18} className="text-primary" /> Production Velocity</h3>
                            <p className="text-sm text-muted-foreground">Measurement volume over the last 7 days</p>
                        </div>
                        <button className="p-2 hover:bg-secondary rounded-lg transition-colors">
                            <MoreHorizontal size={20} className="text-muted-foreground" />
                        </button>
                    </div>
                    <div className="h-[350px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={chartData}>
                                <defs>
                                    <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" opacity={0.5} />
                                <XAxis
                                    dataKey="name"
                                    stroke="hsl(var(--muted-foreground))"
                                    fontSize={12}
                                    tickLine={false}
                                    axisLine={false}
                                    dy={10}
                                />
                                <YAxis
                                    stroke="hsl(var(--muted-foreground))"
                                    fontSize={12}
                                    tickLine={false}
                                    axisLine={false}
                                    dx={-10}
                                />
                                <Tooltip
                                    cursor={{ stroke: 'hsl(var(--primary))', strokeWidth: 2 }}
                                    contentStyle={{
                                        borderRadius: '12px',
                                        border: '1px solid hsl(var(--border))',
                                        backgroundColor: 'hsl(var(--card))',
                                        boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                                    }}
                                    itemStyle={{ color: 'hsl(var(--foreground))', fontWeight: 'bold' }}
                                />
                                <Area
                                    type="monotone"
                                    dataKey="count"
                                    stroke="hsl(var(--primary))"
                                    strokeWidth={3}
                                    fillOpacity={1}
                                    fill="url(#colorCount)"
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Recent Activity Section */}
                <div className="col-span-1 md:col-span-4 rounded-[2rem] border border-border/50 bg-card shadow-sm p-0 overflow-hidden flex flex-col">
                    <div className="p-6 border-b border-border/50 bg-secondary/10">
                        <h3 className="font-bold text-lg">Live Feed</h3>
                        <p className="text-sm text-muted-foreground">Real-time system events</p>
                    </div>
                    <div className="flex-1 overflow-y-auto p-2">
                        {recentActivity.map((activity, i) => (
                            <div key={i} className="flex gap-4 p-4 hover:bg-secondary/30 rounded-xl transition-colors group">
                                <div className={cn(
                                    "h-10 w-10 rounded-full flex items-center justify-center shrink-0 border",
                                    activity.type === 'record' ? "bg-blue-500/10 text-blue-500 border-blue-500/20" : "bg-emerald-500/10 text-emerald-500 border-emerald-500/20"
                                )}>
                                    <activity.icon size={16} />
                                </div>
                                <div className="space-y-0.5">
                                    <p className="text-sm font-bold text-foreground">
                                        <span className="text-primary">{activity.operator || 'System'}</span> <span className="font-normal text-muted-foreground">{activity.action}</span>
                                    </p>
                                    <p className="text-xs font-mono text-muted-foreground bg-secondary/50 px-2 py-0.5 rounded-md inline-block">
                                        {activity.details}
                                    </p>
                                </div>
                                <div className="ml-auto text-[10px] font-bold text-muted-foreground opacity-50 whitespace-nowrap">
                                    {new Date(activity.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                </div>
                            </div>
                        ))}
                        {recentActivity.length === 0 && (
                            <div className="text-center p-8 text-muted-foreground text-sm">No recent activity</div>
                        )}
                    </div>
                    <div className="p-4 border-t border-border/50 text-center">
                        <button className="text-xs font-bold text-primary hover:text-primary/80 transition-colors uppercase tracking-widest">
                            View Full Log
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
