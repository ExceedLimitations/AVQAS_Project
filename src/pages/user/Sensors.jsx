import { useState, useEffect, useRef } from "react";
import { Play, Pause, RotateCcw, Activity, Signal, Zap, Wifi, TrendingUp, Clock } from "lucide-react";
import { cn } from "@/lib/utils";
import { useData, useAuth } from "@/lib/store";

export default function Sensors() {
    const [active, setActive] = useState(false);
    const [pelletData, setPelletData] = useState({ diameter: 0, length: 0, confidence: 0, quality: 'WAITING' });
    const [systemHealth, setSystemHealth] = useState(100);
    const [elapsedTime, setElapsedTime] = useState(0);
    const [processedCount, setProcessedCount] = useState(0);
    const sessionIntervalRef = useRef(null);
    const timerIntervalRef = useRef(null);

    const { addRecord } = useData();
    const { user } = useAuth();

    const formatTime = (seconds) => {
        const h = Math.floor(seconds / 3600).toString().padStart(2, '0');
        const m = Math.floor((seconds % 3600) / 60).toString().padStart(2, '0');
        const s = (seconds % 60).toString().padStart(2, '0');
        return `${h}:${m}:${s}`;
    };

    const toggleSession = async () => {
        if (!active) {
            setActive(true);
            setElapsedTime(0);
            setProcessedCount(0);

            // Timer Interval
            timerIntervalRef.current = setInterval(() => {
                setElapsedTime(prev => prev + 1);
            }, 1000);

            // Simulation Interval
            sessionIntervalRef.current = setInterval(() => {
                setPelletData({
                    diameter: (6.0 + (Math.random() - 0.5) * 0.5).toFixed(2),
                    length: (18.0 + (Math.random() - 0.5) * 4).toFixed(2),
                    confidence: (98 + Math.random() * 2).toFixed(1),
                    quality: Math.random() > 0.05 ? 'ACCEPTED' : 'REJECTED'
                });
                setSystemHealth(prev => Math.max(90, Math.min(100, prev + (Math.random() - 0.5) * 2)));
                setProcessedCount(prev => prev + 1);
            }, 800);
        } else {
            setActive(false);
            if (sessionIntervalRef.current) clearInterval(sessionIntervalRef.current);
            if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);

            // Save Session Data
            const simulatedRecord = {
                operator: user?.username || 'unknown',
                totalPellets: processedCount,
                avgSize: (8.0 + Math.random()).toFixed(2),
                minSize: (6.0 + Math.random()).toFixed(2),
                maxSize: (10.0 + Math.random()).toFixed(2),
                location: 'Station Alpha',
                status: 'completed',
                duration: elapsedTime
            };

            await addRecord(simulatedRecord);
            // Optional: visual feedback could be added here
        }
    };

    useEffect(() => {
        return () => {
            if (sessionIntervalRef.current) clearInterval(sessionIntervalRef.current);
            if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
        };
    }, []);

    return (
        <div className="space-y-6 pb-12 animate-in fade-in duration-500">
            {/* Header */}
            <div className="flex flex-col md:flex-row gap-6 items-start md:items-center justify-between">
                <div className="space-y-1">
                    <h1 className="text-3xl font-bold tracking-tight flex items-center gap-3">
                        Sensor Control
                        {active && <span className="relative flex h-3 w-3">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                        </span>}
                    </h1>
                    <p className="text-muted-foreground font-medium">Real-time data acquisition and session management.</p>
                </div>

                <div className="flex items-center gap-3 w-full md:w-auto">
                    <button
                        onClick={toggleSession}
                        className={cn(
                            "flex-1 md:flex-none inline-flex items-center justify-center gap-2 px-8 py-3 rounded-xl text-sm font-bold transition-all shadow-lg hover:scale-105 active:scale-95 disabled:opacity-50",
                            active
                                ? "bg-red-500/10 text-red-500 hover:bg-red-500/20 ring-1 ring-red-500/50 shadow-red-500/10"
                                : "bg-primary text-primary-foreground hover:bg-primary/90 shadow-emerald-500/30"
                        )}
                    >
                        {active ? <Pause fill="currentColor" size={18} /> : <Play fill="currentColor" size={18} />}
                        {active ? "Stop Session" : "Start Session"}
                    </button>
                    <button className="flex-none inline-flex items-center justify-center p-3 rounded-xl border border-border bg-card hover:bg-secondary/50 text-muted-foreground transition-colors" title="Calibrate Sensors">
                        <RotateCcw size={20} />
                    </button>
                </div>
            </div>

            {/* Main Command Center Grid */}
            <div className="grid gap-6 lg:grid-cols-3">

                {/* Visualizer Panel */}
                <div className="lg:col-span-2 rounded-2xl border bg-black/90 text-white relative overflow-hidden flex flex-col min-h-[450px] shadow-2xl shadow-black/20 ring-1 ring-white/10">
                    {/* Glossy Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />

                    {/* Header Overlay */}
                    <div className="absolute top-0 left-0 right-0 p-4 flex justify-between items-center z-10 bg-gradient-to-b from-black/80 to-transparent">
                        <div className="flex items-center gap-2 text-xs font-mono text-white/70">
                            <Activity size={14} /> LIVE FEED
                        </div>
                        <div className="flex items-center gap-2 text-xs font-mono">
                            <span className={cn("w-2 h-2 rounded-full", active ? "bg-emerald-500 shadow-[0_0_8px_2px_rgba(16,185,129,0.5)]" : "bg-zinc-600")} />
                            {active ? "ONLINE" : "STANDBY"}
                        </div>
                    </div>

                    {/* Camera Content */}
                    <div className="flex-1 relative flex items-center justify-center">
                        {active ? (
                            <>
                                {/* Simulated Pellet */}
                                <div className="relative z-10 animate-in zoom-in duration-300">
                                    {/* The Pellet Object */}
                                    <div className="w-48 h-16 bg-gradient-to-b from-amber-700 to-amber-900 rounded-full shadow-2xl relative overflow-hidden border border-amber-600/30 transform transition-transform duration-500">
                                        {/* Texture */}
                                        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-30 mix-blend-overlay"></div>
                                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent w-full h-full animate-[shimmer_2s_infinite]"></div>
                                    </div>

                                    {/* Bounding Box Overlay */}
                                    <div className="absolute -inset-4 border-2 border-emerald-500/50 rounded-lg flex flex-col justify-between p-1 animate-pulse">
                                        <div className="flex justify-between">
                                            <div className="w-2 h-2 border-l-2 border-t-2 border-emerald-500"></div>
                                            <div className="w-2 h-2 border-r-2 border-t-2 border-emerald-500"></div>
                                        </div>
                                        <div className="flex justify-between">
                                            <div className="w-2 h-2 border-l-2 border-b-2 border-emerald-500"></div>
                                            <div className="w-2 h-2 border-r-2 border-b-2 border-emerald-500"></div>
                                        </div>
                                    </div>

                                    {/* Measurement Labels */}
                                    <div className="absolute -right-32 top-0 space-y-1">
                                        <div className="flex items-center gap-2">
                                            <div className="h-px w-8 bg-emerald-500/50"></div>
                                            <span className="text-xs font-mono text-emerald-400 bg-emerald-950/50 px-1">D: {pelletData.diameter}mm</span>
                                        </div>
                                    </div>
                                    <div className="absolute -right-32 bottom-0 space-y-1">
                                        <div className="flex items-center gap-2">
                                            <div className="h-px w-8 bg-emerald-500/50"></div>
                                            <span className="text-xs font-mono text-emerald-400 bg-emerald-950/50 px-1">L: {pelletData.length}mm</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Scanning Line */}
                                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-emerald-500/10 to-transparent h-full w-full animate-[scan_3s_ease-in-out_infinite] z-20 pointer-events-none">
                                    <div className="h-px w-full bg-emerald-500/30 shadow-[0_0_15px_rgba(16,185,129,0.5)]"></div>
                                </div>

                                {/* HUD Overlay */}
                                <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end z-20">
                                    <div className="bg-black/50 backdrop-blur-md p-3 rounded-xl border border-white/10">
                                        <div className="text-[10px] text-muted-foreground uppercase tracking-widest mb-1">Classification</div>
                                        <div className={cn("text-xl font-bold font-mono", pelletData.quality === 'ACCEPTED' ? 'text-emerald-500' : 'text-red-500')}>
                                            {pelletData.quality}
                                        </div>
                                    </div>
                                    <div className="bg-black/50 backdrop-blur-md p-3 rounded-xl border border-white/10 text-right">
                                        <div className="text-[10px] text-muted-foreground uppercase tracking-widest mb-1">Confidence</div>
                                        <div className="text-xl font-bold font-mono text-blue-400">
                                            {pelletData.confidence}%
                                        </div>
                                    </div>
                                </div>
                            </>
                        ) : (
                            <div className="flex flex-col items-center justify-center z-10">
                                <div className="w-20 h-20 rounded-full border-2 border-white/10 flex items-center justify-center animate-pulse">
                                    <Pause size={32} className="text-white/30" strokeWidth={1.5} />
                                </div>
                                <p className="mt-4 text-white/40 font-mono text-sm tracking-widest">AWAITING INPUT</p>
                            </div>
                        )}
                    </div>
                </div>
                {/* Metrics & Status Panel */}
                <div className="space-y-6 flex flex-col">
                    {/* Session Timer Card */}
                    <div className="rounded-2xl border border-blue-500/20 bg-gradient-to-br from-blue-500/5 to-transparent p-6 shadow-sm">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                                <Clock size={16} /> Session Time
                            </h3>
                            {active && (
                                <span className="relative flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                                </span>
                            )}
                        </div>
                        <div className="text-4xl font-bold font-mono tracking-tight text-foreground">
                            {formatTime(elapsedTime)}
                        </div>
                        <p className="text-xs text-muted-foreground mt-2">Active runtime</p>
                    </div>

                    {/* Real-time Metrics Card */}
                    <div className="rounded-2xl border bg-card/80 backdrop-blur-xl p-6 shadow-sm flex-1 flex flex-col">
                        <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-6 flex items-center gap-2">
                            <Signal size={16} /> Live Metrics
                        </h3>

                        <div className="space-y-6 flex-1">
                            {/* Throughput */}
                            <div className="space-y-2">
                                <div className="flex justify-between text-sm">
                                    <span className="text-muted-foreground">Throughput</span>
                                    <span className="text-emerald-500 font-medium flex items-center gap-1">
                                        <TrendingUp size={12} />
                                        +2.4%
                                    </span>
                                </div>
                                <div className="flex items-end justify-between">
                                    <span className="text-4xl font-bold tracking-tighter tabular-nums">{active ? (45.2 + Math.random()).toFixed(1) : "0.0"}</span>
                                    <span className="text-sm font-medium text-muted-foreground mb-1">kg/hr</span>
                                </div>
                                <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
                                    <div className="h-full bg-gradient-to-r from-emerald-600 to-emerald-400 transition-all duration-500 shadow-[0_0_10px_rgba(16,185,129,0.3)]" style={{ width: active ? '75%' : '0%' }} />
                                </div>
                            </div>

                            {/* Metrics Grid */}
                            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border/50">
                                <div className="p-3 rounded-xl bg-blue-500/10 border border-blue-500/20">
                                    <span className="text-xs text-blue-500 font-bold uppercase block mb-1">Avg Size</span>
                                    <span className="text-2xl font-bold tabular-nums text-foreground">{active ? pelletData.diameter : "-"} <span className="text-xs text-muted-foreground font-normal">mm</span></span>
                                </div>
                                <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
                                    <span className="text-xs text-emerald-500 font-bold uppercase block mb-1">Quality</span>
                                    <span className="text-2xl font-bold tabular-nums text-emerald-600 dark:text-emerald-400">{active ? pelletData.confidence : "-"}%</span>
                                </div>
                            </div>

                            {/* Count Display */}
                            <div className="pt-4 border-t border-border/50">
                                <div className="flex justify-between items-center">
                                    <span className="text-xs text-muted-foreground uppercase tracking-wider">Items Processed</span>
                                    <span className="text-2xl font-bold font-mono text-foreground">{processedCount.toLocaleString()}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Sensor Status List */}
                    <div className="rounded-2xl border bg-card/80 backdrop-blur-xl p-6 shadow-sm">
                        <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-4 flex items-center gap-2">
                            <Zap size={16} /> System Status
                        </h3>
                        <div className="space-y-3">
                            {[
                                { name: 'Optical Sensor A', status: 'Online', color: 'bg-emerald-500' },
                                { name: 'Optical Sensor B', status: 'Online', color: 'bg-emerald-500' },
                                { name: 'Weight Bridge', status: 'Calibrating', color: 'bg-amber-500' },
                                { name: 'Network Gateway', status: 'Connected', color: 'bg-blue-500' },
                            ].map((s, i) => (
                                <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-secondary/30 border border-transparent hover:border-border/50 transition-colors">
                                    <div className="flex items-center gap-3">
                                        <div className="p-1.5 rounded-md bg-background shadow-sm text-muted-foreground">
                                            <Wifi size={14} />
                                        </div>
                                        <span className="text-sm font-medium text-foreground/90">{s.name}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <span className={cn("w-2 h-2 rounded-full", s.color, s.status === 'Calibrating' && "animate-pulse")} />
                                        <span className="text-xs font-medium text-muted-foreground">{s.status}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
