import { Home, LayoutDashboard, Database, Users, Activity, MapPin, ChevronLeft, LogOut, Settings, Brain, Server, Zap, Package } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import { useAuth } from "@/lib/store";
import { useState, useEffect } from "react";

const defaultNav = [
    {
        title: "Main", items: [
            { name: "Dashboard", href: "/admin", icon: LayoutDashboard },
            { name: "Live Monitoring", href: "/admin/monitoring", icon: Activity },
            { name: "Device Fleet", href: "/admin/devices", icon: Server },
        ]
    },
    {
        title: "Management", items: [
            { name: "Pellet Records", href: "/admin/records", icon: Database },
            { name: "Model Registry", href: "/admin/models", icon: Brain },
            { name: "User Access", href: "/admin/users", icon: Users },
            { name: "Site Locations", href: "/admin/locations", icon: MapPin },
        ]
    },
    {
        title: "System", items: [
            { name: "Global Settings", href: "/admin/settings", icon: Settings },
        ]
    }
];

export function Sidebar({ items }) {
    const location = useLocation();
    const { user, logout } = useAuth();
    const [collapsed, setCollapsed] = useState(false);
    const [logoutConfirm, setLogoutConfirm] = useState(false);

    // System Health Simulation
    const [systemHealth, setSystemHealth] = useState({
        latency: 14,
        drift: 1.2,
        gpuLoad: 42
    });

    useEffect(() => {
        const interval = setInterval(() => {
            setSystemHealth({
                latency: Math.floor(12 + Math.random() * 8), // 12-20 ms
                drift: +(0.8 + Math.random() * 0.7).toFixed(1), // 0.8-1.5 ms
                gpuLoad: Math.floor(38 + Math.random() * 15) // 38-53%
            });
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        if (logoutConfirm) {
            const timer = setTimeout(() => setLogoutConfirm(false), 3000);
            return () => clearTimeout(timer);
        }
    }, [logoutConfirm]);
    const [mounted, setMounted] = useState(false);

    useEffect(() => setMounted(true), []);

    const isFlat = items && !items[0].items;
    const navigation = items
        ? (isFlat ? [{ title: "Menu", items: items }] : items)
        : defaultNav;

    return (
        <div className={cn(
            "hidden md:flex flex-col h-screen shrink-0 sticky top-0 z-40 transition-all duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] border-r border-border/50 select-none overflow-hidden",
            collapsed ? "w-[80px]" : "w-[280px]",
            "bg-background/80 backdrop-blur-2xl supports-[backdrop-filter]:bg-background/60"
        )}>
            {/* Ambient Background Glow */}
            <div className="absolute top-[-20%] left-[-20%] w-[140%] h-[50%] bg-primary/10 blur-[100px] rounded-full pointer-events-none opacity-50 animate-pulse" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[100px] h-[100px] bg-emerald-500/10 blur-[80px] rounded-full pointer-events-none opacity-40" />

            {/* Header */}
            <div className={cn("relative flex items-center h-24 transition-all duration-300 z-10", collapsed ? "justify-center px-0" : "px-6 justify-between")}>
                <div className="flex items-center gap-4">
                    <div className="relative group cursor-pointer" onClick={() => setCollapsed(!collapsed)}>
                        <div className="absolute inset-0 bg-primary/30 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                        <div className="relative w-11 h-11 rounded-2xl bg-gradient-to-br from-white to-slate-100 dark:from-zinc-900 dark:to-black border border-border/50 dark:border-white/10 flex items-center justify-center shadow-2xl group-hover:scale-105 transition-transform duration-300 overflow-hidden">
                            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                            {/* Logo Icon */}
                            <Activity size={20} className="text-primary fill-primary/20 relative z-10" />
                        </div>
                    </div>

                    <div className={cn("overflow-hidden transition-all duration-500 flex flex-col justify-center", collapsed ? "w-0 opacity-0 px-0" : "w-40 opacity-100")}>
                        <h1 className="font-bold text-xl tracking-tight text-foreground bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/70 whitespace-nowrap">
                            AVQAS
                        </h1>
                        <div className="flex items-center gap-2 mt-0.5">
                            <span className="relative flex h-1.5 w-1.5">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
                            </span>
                            <span className="text-[10px] uppercase font-bold text-muted-foreground/80 tracking-widest">System Active</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Navigation */}
            <div className="flex-1 overflow-y-auto overflow-x-hidden py-6 space-y-8 custom-scrollbar px-4 relative z-10">
                {navigation.map((group, idx) => (
                    <div key={idx} className={cn("transition-all duration-500 delay-[50ms]", collapsed ? "opacity-100" : "opacity-100")}>
                        {!collapsed && group.title && (
                            <h3 className="px-2 text-[10px] font-extrabold text-muted-foreground/40 uppercase tracking-[0.2em] mb-3 animate-in fade-in slide-in-from-left-2 duration-500 select-none">
                                {group.title}
                            </h3>
                        )}
                        <div className="space-y-1.5">
                            {group.items.map((item) => {
                                const isActive = location.pathname === item.href;
                                return (
                                    <Link
                                        key={item.name}
                                        to={item.href}
                                        className={cn(
                                            "relative flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-300 group overflow-hidden outline-none focus-visible:ring-2 focus-visible:ring-primary/50",
                                            isActive
                                                ? "text-primary font-semibold shadow-lg shadow-primary/5 bg-gradient-to-r from-primary/10 to-transparent border border-primary/10"
                                                : "text-muted-foreground font-medium hover:text-foreground hover:bg-white/5 border border-transparent hover:border-white/5",
                                            collapsed && "justify-center px-0 w-12 h-12 mx-auto aspect-square rounded-2xl"
                                        )}
                                        title={collapsed ? item.name : undefined}
                                    >
                                        {/* Active State Decor */}
                                        {isActive && (
                                            <>
                                                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-6 bg-primary rounded-r-full shadow-[0_0_10px_rgba(var(--primary),0.5)]" />
                                            </>
                                        )}

                                        <item.icon
                                            size={collapsed ? 22 : 18}
                                            className={cn(
                                                "relative z-10 transition-all duration-300",
                                                isActive ? "stroke-[2.5px] scale-110" : "stroke-[2px] group-hover:scale-110 group-hover:text-foreground"
                                            )}
                                        />

                                        <span className={cn(
                                            "relative z-10 text-sm transition-all duration-300 whitespace-nowrap",
                                            collapsed ? "w-0 opacity-0 hidden" : "w-auto opacity-100 group-hover:translate-x-1"
                                        )}>
                                            {item.name}
                                        </span>
                                    </Link>
                                );
                            })}
                        </div>
                    </div>
                ))}
            </div>

            {/* Bottom Actions */}
            <div className="mt-auto p-4 z-10">
                {/* Collapsed Toggle - moved here for better UX */}
                <button
                    onClick={() => setCollapsed(!collapsed)}
                    className="absolute -right-3 top-24 w-6 h-6 bg-background border border-border shadow-sm rounded-full flex items-center justify-center text-muted-foreground hover:text-primary hover:scale-110 transition-all z-50 focus:outline-none"
                    style={{ top: '3rem' }}
                >
                    <ChevronLeft size={12} className={cn("transition-transform duration-500", collapsed && "rotate-180")} />
                </button>

                {/* Status Card */}
                {!collapsed && (
                    <div className="mb-4 rounded-2xl bg-gradient-to-br from-slate-50 via-white to-slate-100 dark:from-zinc-900 dark:via-black dark:to-zinc-950 border border-border/50 p-4 shadow-xl relative overflow-hidden group hover:border-emerald-500/30 transition-all duration-300">
                        {/* Dynamic Background */}
                        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.05]" />

                        {user?.role === 'admin' ? (
                            <>
                                <div className="absolute -left-10 -bottom-10 w-32 h-32 bg-emerald-500/10 blur-3xl rounded-full group-hover:bg-emerald-500/20 transition-all duration-700" />
                                <div className="relative z-10">
                                    <div className="flex items-center justify-between mb-4">
                                        <div className="flex items-center gap-2">
                                            <div className="relative flex h-2.5 w-2.5">
                                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                                                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.6)]"></span>
                                            </div>
                                            <span className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground group-hover:text-emerald-500 dark:group-hover:text-emerald-400 transition-colors">System Health</span>
                                        </div>
                                        <Activity size={14} className="text-emerald-500 fill-emerald-500/20" />
                                    </div>

                                    <div className="flex items-end justify-between mb-3">
                                        <div>
                                            <div className="text-2xl font-bold text-foreground font-mono tracking-tighter flex items-baseline gap-1">
                                                {systemHealth.latency}
                                                <span className="text-sm text-emerald-600 dark:text-emerald-500 font-normal">ms</span>
                                            </div>
                                            <div className="text-[10px] text-muted-foreground font-medium">Inference Latency</div>
                                        </div>
                                        <div className="text-right">
                                            <div className="text-xs font-mono text-emerald-600 dark:text-emerald-400 font-bold flex items-center justify-end gap-0.5">
                                                <span className="text-[8px]">▼</span> {systemHealth.drift}ms
                                            </div>
                                            <div className="text-[9px] text-muted-foreground uppercase opacity-70">Model Drift: Low</div>
                                        </div>
                                    </div>

                                    <div className="space-y-1">
                                        <div className="flex justify-between text-[9px] font-bold text-muted-foreground uppercase tracking-wider">
                                            <span>GPU Load</span>
                                            <span>{systemHealth.gpuLoad}%</span>
                                        </div>
                                        <div className="h-1.5 w-full bg-secondary dark:bg-white/5 rounded-full overflow-hidden">
                                            <div
                                                className="h-full bg-gradient-to-r from-emerald-600 to-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.5)] relative rounded-full transition-all duration-1000"
                                                style={{ width: `${systemHealth.gpuLoad}%` }}
                                            >
                                                <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full animate-[shimmer_2s_infinite]"></div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </>
                        ) : (
                            <>
                                <div className="absolute -left-10 -bottom-10 w-32 h-32 bg-blue-500/10 blur-3xl rounded-full group-hover:bg-blue-500/20 transition-all duration-700" />
                                <div className="relative z-10">
                                    <div className="flex items-center justify-between mb-4">
                                        <div className="flex items-center gap-2">
                                            <div className="relative flex h-2.5 w-2.5">
                                                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.6)]"></span>
                                            </div>
                                            <span className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground group-hover:text-blue-500 dark:group-hover:text-blue-400 transition-colors">Shift Output</span>
                                        </div>
                                        <Package size={14} className="text-blue-500 fill-blue-500/20" />
                                    </div>

                                    <div className="flex items-end justify-between mb-3">
                                        <div>
                                            <div className="text-2xl font-bold text-foreground font-mono tracking-tighter flex items-baseline gap-1">
                                                1,240
                                                <span className="text-sm text-blue-600 dark:text-blue-500 font-normal">kg</span>
                                            </div>
                                            <div className="text-[10px] text-muted-foreground font-medium">Daily Production</div>
                                        </div>
                                        <div className="text-right">
                                            <div className="text-xs font-mono text-blue-600 dark:text-blue-400 font-bold flex items-center justify-end gap-0.5">
                                                82%
                                            </div>
                                            <div className="text-[9px] text-muted-foreground uppercase opacity-70">of Target</div>
                                        </div>
                                    </div>

                                    <div className="space-y-1">
                                        <div className="flex justify-between text-[9px] font-bold text-muted-foreground uppercase tracking-wider">
                                            <span>Completion</span>
                                            <span>1,240 / 1,500</span>
                                        </div>
                                        <div className="h-1.5 w-full bg-secondary dark:bg-white/5 rounded-full overflow-hidden">
                                            <div className="h-full bg-gradient-to-r from-blue-600 to-cyan-400 w-[82%] shadow-[0_0_10px_rgba(59,130,246,0.5)] relative rounded-full">
                                                <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full animate-[shimmer_2s_infinite]"></div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </>
                        )}
                    </div>
                )}

                {/* Profile Tile */}
                <div className={cn(
                    "rounded-2xl border border-transparent bg-white/5 p-2 transition-all duration-300 hover:bg-white/10 group hover:border-white/10 hover:shadow-lg relative overflow-hidden",
                    collapsed ? "mx-auto w-12 h-12 flex items-center justify-center p-0" : "flex items-center gap-3"
                )}>
                    <Link to={user?.role === 'admin' ? "/admin/account" : "/user/settings"} className="absolute inset-0 z-0" title="Manage Account" />

                    <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/5 to-primary/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 pointer-events-none" />

                    <div className="relative shrink-0 pointer-events-none">
                        {user?.profile_picture ? (
                            <img src={`/api${user.profile_picture}`} alt="User" className="w-9 h-9 rounded-xl object-cover shadow-sm bg-background/50 ring-1 ring-white/10" />
                        ) : (
                            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-xs font-bold shadow-lg shadow-indigo-500/20">
                                {(user?.name || user?.username || 'U').charAt(0).toUpperCase()}
                            </div>
                        )}
                        <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-zinc-950 rounded-full flex items-center justify-center">
                            <span className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
                        </span>
                    </div>

                    {!collapsed && (
                        <div className="flex-1 min-w-0 overflow-hidden relative z-10 pointer-events-none">
                            <div className="font-semibold text-sm truncate text-foreground group-hover:text-white transition-colors">
                                {user?.name || user?.username || "Admin User"}
                            </div>
                            <div className="text-[10px] text-muted-foreground truncate group-hover:text-muted-foreground/80">
                                {user?.email || "admin@avqas.com"}
                            </div>
                        </div>
                    )}

                    {!collapsed && (
                        <button
                            onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                                if (logoutConfirm) {
                                    logout();
                                } else {
                                    setLogoutConfirm(true);
                                }
                            }}
                            title={logoutConfirm ? "Click again to confirm" : "Log Out"}
                            className={cn(
                                "relative z-20 p-2.5 rounded-xl transition-all ml-auto hover:scale-105 active:scale-95 flex items-center gap-2",
                                logoutConfirm
                                    ? "bg-red-500 text-white hover:bg-red-600 w-auto px-3"
                                    : "hover:bg-red-500/10 hover:text-red-400 text-muted-foreground/70"
                            )}
                        >
                            <LogOut size={18} />
                            {logoutConfirm && <span className="text-xs font-bold animate-in fade-in slide-in-from-right-2">Confirm?</span>}
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}
