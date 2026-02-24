import { useState, useEffect } from "react";
import { Activity, Power, Video, Database, Server, RefreshCw, Cpu, HardDrive, Wifi, Radio, Clock, AlertTriangle, Eye } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Monitoring() {
    const [operators, setOperators] = useState([]);
    const [currentTime, setCurrentTime] = useState(new Date());
    const [isRefreshing, setIsRefreshing] = useState(false);

    useEffect(() => {
        const timer = setInterval(() => setCurrentTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    const loadOperators = () => {
        setIsRefreshing(true);
        // Simulate network delay for realism
        setTimeout(() => {
            const allUsers = JSON.parse(localStorage.getItem('allUsers') || '[]');
            // Filter strictly for operators, excluding admins
            const operatorUsers = allUsers.filter(u => u.role !== 'admin' && u.username !== 'admin');

            const monitoredOperators = operatorUsers.map(u => {
                const isOnline = Math.random() > 0.2;
                return {
                    ...u,
                    status: isOnline ? 'online' : 'offline',
                    cpu: isOnline ? Math.floor(Math.random() * 50) + 10 : 0,
                    memory: isOnline ? Math.floor(Math.random() * 40) + 20 : 0,
                    temp: isOnline ? Math.floor(Math.random() * 15) + 40 : 0,
                    ping: isOnline ? Math.floor(Math.random() * 40) + 10 : 0,
                    packetLoss: isOnline ? (Math.random() * 0.5).toFixed(2) : 0,
                    uptime: isOnline ? `${Math.floor(Math.random() * 12)}h ${Math.floor(Math.random() * 59)}m` : '0h 0m'
                };
            });

            setOperators(monitoredOperators);
            setIsRefreshing(false);
        }, 600);
    };

    useEffect(() => {
        loadOperators();
        const interval = setInterval(loadOperators, 5000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="space-y-8 animate-in fade-in duration-500 pb-20">
            {/* Mission Control Header */}
            <div className="relative overflow-hidden rounded-[2rem] bg-zinc-950 border border-white/10 p-8 md:p-10 shadow-2xl group">
                {/* Dynamic Background */}
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.05]" />
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-br from-indigo-500/10 via-purple-500/5 to-transparent blur-[120px] rounded-full pointer-events-none" />

                <div className="relative z-10 flex flex-col md:flex-row items-end justify-between gap-8">
                    <div className="space-y-2">
                        <div className="flex items-center gap-3">
                            <h1 className="text-3xl md:text-4xl font-black tracking-tight text-white flex items-center gap-3">
                                <Radio className="text-indigo-500 animate-pulse" /> Node Monitoring
                            </h1>
                            <span className="px-2.5 py-0.5 rounded-full bg-indigo-500/10 text-indigo-400 text-xs font-bold border border-indigo-500/20 uppercase tracking-wider shadow-[0_0_10px_rgba(99,102,241,0.2)]">
                                Live Net
                            </span>
                        </div>
                        <p className="text-zinc-400 font-medium max-w-lg">
                            Real-time telemetry from active operator terminals. Monitor connectivity, resource usage, and camera feed status.
                        </p>
                    </div>

                    <div className="flex items-center gap-6">
                        <div className="text-right hidden md:block">
                            <div className="text-3xl font-mono font-bold text-white tracking-widest">
                                {currentTime.toLocaleTimeString([], { hour12: false })}
                            </div>
                            <div className="text-xs font-bold text-indigo-400 uppercase tracking-[0.2em] opacity-80">
                                System Time (UTC+0)
                            </div>
                        </div>
                        <button
                            onClick={loadOperators}
                            disabled={isRefreshing}
                            className="h-12 w-12 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center transition-all active:scale-95"
                        >
                            <RefreshCw size={20} className={cn("text-white", isRefreshing && "animate-spin")} />
                        </button>
                    </div>
                </div>
            </div>

            {/* Grid */}
            {operators.length === 0 ? (
                <div className="grid place-items-center p-20 rounded-[2rem] border border-dashed border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/20">
                    <div className="text-center space-y-4">
                        <div className="w-20 h-20 bg-zinc-200 dark:bg-zinc-800 rounded-full flex items-center justify-center mx-auto">
                            <Server size={32} className="text-zinc-400" />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold">No Active Nodes</h3>
                            <p className="text-muted-foreground">There are currently no operators registered in the network.</p>
                        </div>
                    </div>
                </div>
            ) : (
                <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                    {operators.map((op) => (
                        <div key={op.username} className="group relative overflow-hidden rounded-[1.5rem] border border-border/50 bg-card/80 backdrop-blur-xl shadow-lg transition-all duration-300 hover:shadow-2xl hover:scale-[1.01] hover:border-primary/20">
                            {/* Status Indicator Line */}
                            <div className={cn(
                                "absolute top-0 left-0 w-full h-1",
                                op.status === 'online' ? "bg-gradient-to-r from-emerald-500 to-emerald-300" : "bg-zinc-800"
                            )} />

                            <div className="p-6">
                                {/* Card Header */}
                                <div className="flex items-start justify-between mb-6">
                                    <div className="flex items-center gap-4">
                                        <div className="relative">
                                            <div className={cn(
                                                "w-14 h-14 rounded-2xl flex items-center justify-center text-xl font-bold shadow-inner border border-white/5",
                                                op.status === 'online' ? "bg-gradient-to-br from-indigo-500 to-purple-600 text-white" : "bg-secondary text-muted-foreground"
                                            )}>
                                                {(op.name || op.username).charAt(0).toUpperCase()}
                                            </div>
                                            {op.status === 'online' && (
                                                <div className="absolute -bottom-1.5 -right-1.5 bg-zinc-950 rounded-full p-1">
                                                    <div className="w-3 h-3 bg-emerald-500 rounded-full border border-emerald-400 shadow-[0_0_8px_rgba(16,185,129,0.8)] animate-pulse" />
                                                </div>
                                            )}
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-lg leading-tight tracking-tight">{op.name || op.username}</h3>
                                            <div className="flex items-center gap-2 mt-1">
                                                <span className={cn(
                                                    "px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider",
                                                    op.status === 'online' ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400" : "bg-zinc-500/10 text-zinc-500"
                                                )}>
                                                    {op.status}
                                                </span>
                                                <span className="text-[10px] font-mono text-muted-foreground">UP: {op.uptime}</span>
                                            </div>
                                        </div>
                                    </div>

                                    {op.status === 'online' && (
                                        <div className="flex items-center gap-1.5 px-2 py-1 rounded-lg bg-red-500/10 border border-red-500/20 text-red-500 animate-pulse">
                                            <div className="w-2 h-2 rounded-full bg-red-500" />
                                            <span className="text-[10px] font-bold uppercase tracking-widest">LIVE</span>
                                        </div>
                                    )}
                                </div>

                                {/* Metrics Grid */}
                                <div className={cn("grid grid-cols-2 gap-4 transition-opacity duration-500", op.status === 'offline' && "opacity-40 grayscale")}>
                                    <div className="space-y-4 p-4 rounded-xl bg-secondary/30 border border-border/50">
                                        <div className="flex items-center justify-between text-xs font-bold text-muted-foreground uppercase tracking-wider">
                                            <span className="flex items-center gap-1.5"><Cpu size={12} /> Cpu</span>
                                            <span className={cn(op.cpu > 80 ? "text-red-500" : "text-foreground")}>{op.cpu}%</span>
                                        </div>
                                        <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
                                            <div
                                                className={cn("h-full rounded-full transition-all duration-1000", op.cpu > 80 ? "bg-red-500" : "bg-indigo-500")}
                                                style={{ width: `${op.cpu}%` }}
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-4 p-4 rounded-xl bg-secondary/30 border border-border/50">
                                        <div className="flex items-center justify-between text-xs font-bold text-muted-foreground uppercase tracking-wider">
                                            <span className="flex items-center gap-1.5"><HardDrive size={12} /> Mem</span>
                                            <span className="text-foreground">{op.memory}%</span>
                                        </div>
                                        <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
                                            <div
                                                className="h-full bg-purple-500 rounded-full transition-all duration-1000"
                                                style={{ width: `${op.memory}%` }}
                                            />
                                        </div>
                                    </div>
                                </div>

                                {/* Connection Stats */}
                                <div className={cn("mt-4 flex items-center justify-between px-2", op.status === 'offline' && "opacity-30")}>
                                    <div className="flex items-center gap-2 text-xs font-mono text-muted-foreground">
                                        <Wifi size={14} className={cn(op.ping < 50 ? "text-emerald-500" : "text-amber-500")} />
                                        <span>{op.ping}ms</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-xs font-mono text-muted-foreground">
                                        <AlertTriangle size={14} className={cn(op.packetLoss < 1 ? "text-muted-foreground" : "text-red-500")} />
                                        <span>{op.packetLoss}% Loss</span>
                                    </div>
                                    <button className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-indigo-500 hover:text-indigo-400 transition-colors">
                                        <Eye size={12} /> View Feed
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
