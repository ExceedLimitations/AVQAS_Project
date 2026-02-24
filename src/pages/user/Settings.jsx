import { useState, useEffect } from "react";
import { useAuth } from "@/lib/store";
import { User, Bell, Shield, Moon, Check, Camera, Mail, Lock, Smartphone, Globe, Laptop, Sun, Sparkles, Clock, Calendar, ChevronRight, Hash, MapPin, Link as LinkIcon, AlertTriangle, LogOut, Key } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Settings() {
    const { user } = useAuth();
    const [loading, setLoading] = useState(false);
    const [activeTab, setActiveTab] = useState('profile');
    const [saved, setSaved] = useState(false);
    const [actionLoading, setActionLoading] = useState(null); // Track which specific button is loading

    // Mock settings state
    const [settings, setSettings] = useState({
        notifications: true,
        emailDigest: false,
        marketing: false,
        securityAlerts: true,
        theme: 'system',
        language: 'en',
        twoFactor: false,
        dndStart: "22:00",
        dndEnd: "07:00",
        accentColor: "blue" // blue, violet, emerald, orange
    });

    useEffect(() => {
        const storedTheme = localStorage.getItem('theme') || 'system';
        setSettings(prev => ({ ...prev, theme: storedTheme }));
    }, []);

    const handleSave = () => {
        setLoading(true);
        // Simulate API call
        setTimeout(() => {
            setLoading(false);
            setSaved(true);
            setTimeout(() => setSaved(false), 2000);
        }, 1200);
    };

    const handleAction = (actionId) => {
        setActionLoading(actionId);
        setTimeout(() => {
            setActionLoading(null);
            // Optional: show a toast here in a real app
        }, 1500);
    };

    const Toggle = ({ checked, onChange }) => (
        <button
            onClick={() => onChange(!checked)}
            className={cn(
                "relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2",
                checked ? "bg-primary" : "bg-zinc-200 dark:bg-zinc-700"
            )}
        >
            <span
                className={cn(
                    "inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-200 ease-in-out shadow-sm",
                    checked ? "translate-x-6" : "translate-x-1"
                )}
            />
        </button>
    );

    return (
        <div className="space-y-6 max-w-7xl mx-auto pb-20 animate-in fade-in duration-500 font-sans">
            {/* Ultra-Modern Hero Header */}
            <div className="relative overflow-hidden rounded-[2rem] bg-zinc-50 dark:bg-zinc-950 border border-border/50 p-6 md:p-8 shadow-xl group transition-colors duration-500">
                {/* Dynamic Background */}
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] dark:opacity-[0.07]" />
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-br from-primary/10 via-primary/5 to-transparent blur-[120px] rounded-full pointer-events-none group-hover:bg-primary/20 transition-colors duration-1000" />
                <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-blue-500/5 dark:bg-blue-500/10 blur-[100px] rounded-full pointer-events-none" />

                <div className="relative z-10 flex flex-col md:flex-row items-start md:items-end justify-between gap-6">
                    <div className="flex items-center gap-6">
                        {/* Avatar with Glow Ring */}
                        <div className="relative">
                            <div className="absolute -inset-1 bg-gradient-to-br from-primary to-blue-600 rounded-[1.5rem] blur opacity-20 dark:opacity-30 group-hover:opacity-60 transition-opacity duration-500" />
                            <div className="relative h-24 w-24 rounded-[1.25rem] overflow-hidden border-2 border-white/50 dark:border-white/10 bg-white dark:bg-zinc-900 shadow-2xl">
                                {user?.profile_picture ? (
                                    <img
                                        src={`/api${user.profile_picture}`}
                                        alt="Profile"
                                        className="h-full w-full object-cover"
                                    />
                                ) : (
                                    <div className="h-full w-full flex items-center justify-center bg-gradient-to-br from-zinc-100 to-zinc-200 dark:from-zinc-800 dark:to-zinc-900">
                                        <User size={32} className="text-zinc-400 dark:text-zinc-500" />
                                    </div>
                                )}
                                <div className="absolute inset-0 bg-black/0 hover:bg-black/10 dark:hover:bg-black/30 transition-colors flex items-center justify-center group/avatar cursor-pointer">
                                    <Camera size={20} className="text-white opacity-0 group-hover/avatar:opacity-100 scale-75 group-hover/avatar:scale-100 transition-all drop-shadow-md" />
                                </div>
                            </div>
                        </div>

                        <div className="space-y-1">
                            <div className="flex items-center gap-3">
                                <h1 className="text-2xl md:text-3xl font-black tracking-tight text-zinc-900 dark:text-white transition-colors">{user?.name || user?.username || 'User Account'}</h1>
                                <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[10px] font-bold border border-emerald-500/20 uppercase tracking-wider">
                                    {user?.role || 'Guest'}
                                </span>
                            </div>
                            <div className="flex items-center gap-4 text-xs text-zinc-500 dark:text-zinc-400 font-medium">
                                <span className="flex items-center gap-1.5 px-2.5 py-1 bg-zinc-100 dark:bg-white/5 rounded-lg border border-black/5 dark:border-white/5"><Mail size={12} /> {user?.email || 'No email connected'}</span>
                                <span className="flex items-center gap-1.5"><Globe size={12} /> Manchester, UK</span>
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col gap-2 w-full md:w-auto">
                        <div className="flex items-center gap-4 text-[10px] font-mono text-zinc-400 dark:text-zinc-500 mb-1 px-1">
                            <span className="flex items-center gap-1"><Clock size={10} /> Last login: 2m ago</span>
                            <span className="flex items-center gap-1"><Calendar size={10} /> Joined 2024</span>
                        </div>
                        <button
                            onClick={handleSave}
                            disabled={loading || saved}
                            className={cn(
                                "flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-bold transition-all shadow-xl active:scale-95 text-xs uppercase tracking-wide",
                                saved
                                    ? "bg-emerald-500 text-white shadow-emerald-500/25 ring-2 ring-emerald-500/50"
                                    : "bg-zinc-900 dark:bg-white text-white dark:text-zinc-950 hover:bg-zinc-800 dark:hover:bg-zinc-200 shadow-lg"
                            )}
                        >
                            {loading ? (
                                <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                            ) : saved ? (
                                <Check size={16} />
                            ) : (
                                <Sparkles size={16} />
                            )}
                            {saved ? 'Changes Saved' : 'Save Changes'}
                        </button>
                    </div>
                </div>
            </div>

            {/* Layout Grid */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                {/* Modern Sidebar */}
                <div className="col-span-1 md:col-span-3">
                    <div className="sticky top-24 space-y-1 bg-card/50 backdrop-blur-sm p-2 rounded-2xl border border-border/50">
                        {[
                            { id: 'profile', icon: User, label: 'Profile', desc: 'Identity' },
                            { id: 'appearance', icon: Moon, label: 'Appearance', desc: 'Theme' },
                            { id: 'notifications', icon: Bell, label: 'Notifications', desc: 'Alerts' },
                            { id: 'security', icon: Shield, label: 'Security', desc: 'Privacy' },
                        ].map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={cn(
                                    "w-full flex items-center justify-between px-3 py-3 rounded-xl text-left transition-all duration-300 group relative overflow-hidden",
                                    activeTab === tab.id
                                        ? "bg-white dark:bg-zinc-900 text-primary shadow-sm ring-1 ring-black/5 dark:ring-white/10"
                                        : "hover:bg-zinc-100 dark:hover:bg-white/5 text-muted-foreground hover:text-foreground"
                                )}
                            >
                                <div className="relative z-10 flex items-center gap-3">
                                    <div className={cn(
                                        "p-2 rounded-lg transition-colors",
                                        activeTab === tab.id ? "bg-primary/10 text-primary" : "bg-transparent group-hover:bg-zinc-200 dark:group-hover:bg-white/10"
                                    )}>
                                        <tab.icon size={18} />
                                    </div>
                                    <div>
                                        <div className="font-bold text-sm">{tab.label}</div>
                                        <div className="text-[10px] opacity-70 font-medium uppercase tracking-wider hidden xl:block">{tab.desc}</div>
                                    </div>
                                </div>
                                {activeTab === tab.id && (
                                    <ChevronRight size={14} className="relative z-10 text-primary animate-in slide-in-from-left-2" />
                                )}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Content Area */}
                <div className="col-span-1 md:col-span-9">
                    <div className="bg-card dark:bg-zinc-900/50 backdrop-blur-3xl border border-border/50 shadow-sm rounded-[1.5rem] p-6 md:p-8 min-h-[500px]">

                        {/* PROFILE TAB */}
                        {activeTab === 'profile' && (
                            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 grid md:grid-cols-2 gap-8">
                                <div className="space-y-6">
                                    <div>
                                        <h3 className="text-lg font-bold flex items-center gap-2 mb-4"><User size={18} className="text-primary" /> Public Profile</h3>
                                        <div className="space-y-4">
                                            <div className="group space-y-1.5">
                                                <label className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground ml-1">Display Name</label>
                                                <input
                                                    type="text"
                                                    defaultValue={user?.name || user?.username}
                                                    className="w-full bg-secondary/30 border border-border/50 rounded-xl px-4 py-2.5 text-sm font-medium focus:bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary/50 outline-none transition-all"
                                                />
                                            </div>
                                            <div className="group space-y-1.5">
                                                <label className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground ml-1">Bio / Role Description</label>
                                                <textarea
                                                    rows={3}
                                                    placeholder="Software Engineer at Sincity..."
                                                    className="w-full bg-secondary/30 border border-border/50 rounded-xl px-4 py-2.5 text-sm font-medium focus:bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary/50 outline-none transition-all resize-none"
                                                />
                                            </div>
                                            <div className="group space-y-1.5">
                                                <label className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground ml-1">Location</label>
                                                <div className="relative">
                                                    <input
                                                        type="text"
                                                        defaultValue="Manchester, UK"
                                                        className="w-full bg-secondary/30 border border-border/50 rounded-xl px-4 py-2.5 pl-10 text-sm font-medium focus:bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary/50 outline-none transition-all"
                                                    />
                                                    <MapPin size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div>
                                        <h3 className="text-lg font-bold flex items-center gap-2 mb-4 mt-8"><LinkIcon size={18} className="text-blue-500" /> Social Links</h3>
                                        <div className="grid grid-cols-2 gap-4">
                                            <input placeholder="twitter.com/..." className="bg-secondary/30 border border-border/50 rounded-xl px-4 py-2 text-xs" />
                                            <input placeholder="github.com/..." className="bg-secondary/30 border border-border/50 rounded-xl px-4 py-2 text-xs" />
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-6">
                                    <div className="bg-zinc-50 dark:bg-zinc-950/50 p-6 rounded-2xl border border-border/50 h-full">
                                        <h3 className="text-lg font-bold flex items-center gap-2 mb-4"><Hash size={18} className="text-emerald-500" /> Employee Details</h3>

                                        <div className="space-y-4">
                                            <div className="group space-y-1.5">
                                                <label className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground ml-1">Work Email</label>
                                                <div className="relative">
                                                    <input
                                                        type="email"
                                                        defaultValue={user?.email}
                                                        disabled
                                                        className="w-full bg-background border border-border/50 rounded-xl px-4 py-2.5 pl-10 text-sm opacity-60 cursor-not-allowed"
                                                    />
                                                    <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
                                                    <Lock size={12} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground/30" />
                                                </div>
                                            </div>

                                            <div className="group space-y-1.5">
                                                <label className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground ml-1">Employee ID</label>
                                                <input
                                                    type="text"
                                                    defaultValue="EMP-8842-XJ"
                                                    disabled
                                                    className="w-full bg-background border border-border/50 rounded-xl px-4 py-2.5 text-sm font-mono opacity-60 cursor-not-allowed"
                                                />
                                            </div>

                                            <div className="pt-4 border-t border-border/50 mt-4">
                                                <div className="flex items-center justify-between text-sm mb-2">
                                                    <span className="text-muted-foreground">Department</span>
                                                    <span className="font-semibold">Quality Assurance</span>
                                                </div>
                                                <div className="flex items-center justify-between text-sm mb-2">
                                                    <span className="text-muted-foreground">Manager</span>
                                                    <span className="font-semibold">Sarah Jenkins</span>
                                                </div>
                                            </div>

                                            <button className="w-full mt-2 py-2 text-xs font-bold text-primary bg-primary/10 rounded-lg hover:bg-primary/20 transition-colors">
                                                Request Data Update
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* APPEARANCE TAB */}
                        {activeTab === 'appearance' && (
                            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-8">
                                <div>
                                    <h2 className="text-xl font-black tracking-tight mb-4">Interface Theme</h2>
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                        {[
                                            { id: 'light', label: 'Light', icon: Sun, bg: 'bg-[#f8fafc]', border: 'border-slate-200' },
                                            { id: 'dark', label: 'Dark', icon: Moon, bg: 'bg-[#0f172a]', border: 'border-slate-800' },
                                            { id: 'system', label: 'Auto', icon: Laptop, bg: 'bg-gradient-to-br from-[#f8fafc] to-[#0f172a]', border: 'border-slate-300' },
                                        ].map((theme) => (
                                            <button
                                                key={theme.id}
                                                onClick={() => {
                                                    setSettings(s => ({ ...s, theme: theme.id }));
                                                    // ... theme logic (simplified for brevity)
                                                    if (theme.id === 'system') {
                                                        localStorage.removeItem('theme');
                                                        if (window.matchMedia('(prefers-color-scheme: dark)').matches) document.documentElement.classList.add('dark');
                                                        else document.documentElement.classList.remove('dark');
                                                    } else {
                                                        localStorage.theme = theme.id;
                                                        if (theme.id === 'dark') document.documentElement.classList.add('dark');
                                                        else document.documentElement.classList.remove('dark');
                                                    }
                                                }}
                                                className={cn(
                                                    "relative flex items-center gap-4 p-4 rounded-2xl border-2 transition-all duration-200",
                                                    settings.theme === theme.id
                                                        ? "border-primary bg-primary/5 ring-1 ring-primary/20"
                                                        : "border-transparent bg-secondary/30 hover:bg-secondary/50"
                                                )}
                                            >
                                                <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center border", theme.bg, theme.border)}>
                                                    <theme.icon size={18} className="text-foreground" />
                                                </div>
                                                <span className="font-bold text-sm">{theme.label}</span>
                                                {settings.theme === theme.id && <Check size={16} className="ml-auto text-primary" />}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div>
                                    <h2 className="text-xl font-black tracking-tight mb-4">Accent Color</h2>
                                    <div className="flex gap-4">
                                        {['blue', 'violet', 'emerald', 'orange'].map(color => (
                                            <button
                                                key={color}
                                                onClick={() => setSettings(s => ({ ...s, accentColor: color }))}
                                                className={cn(
                                                    "w-12 h-12 rounded-full border-4 transition-all duration-300",
                                                    settings.accentColor === color ? "border-white dark:border-zinc-800 shadow-xl scale-110" : "border-transparent opacity-70 hover:opacity-100"
                                                )}
                                                style={{ backgroundColor: `var(--color-${color}-500, ${color})` }}
                                            />
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* NOTIFICATIONS TAB */}
                        {activeTab === 'notifications' && (
                            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-8">
                                <div>
                                    <h2 className="text-xl font-black tracking-tight mb-4">Alert Configuration</h2>
                                    <div className="space-y-3">
                                        {[
                                            { label: 'Critical Defects', desc: 'Immediate popup when >5% defect rate detected.', key: 'notifications', badge: 'High Priority' },
                                            { label: 'Shift Summary Report', desc: 'Receive a daily email with production stats.', key: 'emailDigest' },
                                            { label: 'Security Alerts', desc: 'Login notification from new devices.', key: 'securityAlerts', badge: 'Recommended' },
                                        ].map((item, i) => (
                                            <div key={i} className="flex items-center justify-between p-4 rounded-2xl bg-secondary/20 border border-transparent hover:border-primary/20 transition-all hover:bg-secondary/40 group">
                                                <div className="space-y-0.5">
                                                    <div className="flex items-center gap-2">
                                                        <label className="text-base font-bold group-hover:text-primary transition-colors">{item.label}</label>
                                                        {item.badge && <span className={cn("px-1.5 py-0.5 rounded text-[10px] font-bold uppercase", item.badge === 'High Priority' ? "bg-red-500/10 text-red-500" : "bg-blue-500/10 text-blue-500")}>{item.badge}</span>}
                                                    </div>
                                                    <p className="text-xs text-muted-foreground">{item.desc.replace('>', '&gt;')}</p>
                                                </div>
                                                <Toggle checked={settings[item.key]} onChange={(v) => setSettings(s => ({ ...s, [item.key]: v }))} />
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div className="p-5 rounded-2xl bg-zinc-50 dark:bg-zinc-950/50 border border-border/50">
                                    <h3 className="text-sm font-bold flex items-center gap-2 mb-4"><Moon size={16} className="text-violet-500" /> Do Not Disturb Schedule</h3>
                                    <div className="flex items-center gap-4">
                                        <div className="flex-1 space-y-1">
                                            <label className="text-[10px] font-bold uppercase text-muted-foreground">Start Time</label>
                                            <input type="time" defaultValue={settings.dndStart} className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm" />
                                        </div>
                                        <div className="flex-1 space-y-1">
                                            <label className="text-[10px] font-bold uppercase text-muted-foreground">End Time</label>
                                            <input type="time" defaultValue={settings.dndEnd} className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* SECURITY TAB */}
                        {activeTab === 'security' && (
                            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-6">
                                <div className="p-5 border border-border/50 rounded-2xl bg-secondary/10 hover:bg-secondary/20 transition-colors">
                                    <h3 className="text-sm font-bold mb-3 flex items-center gap-2"><Key size={16} className="text-primary" /> Password</h3>
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-2 text-xl tracking-widest font-mono text-muted-foreground">
                                            ••••••••••••••
                                        </div>
                                        <button
                                            onClick={() => handleAction('pwd')}
                                            disabled={actionLoading === 'pwd'}
                                            className="px-4 py-2 text-xs font-bold border border-border rounded-lg hover:bg-background  transition-all shadow-sm min-w-[100px] flex justify-center"
                                        >
                                            {actionLoading === 'pwd' ? <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" /> : 'Update Pwd'}
                                        </button>
                                    </div>
                                </div>

                                <div className="p-5 border border-border/50 rounded-2xl bg-secondary/10 flex items-center justify-between">
                                    <div className="space-y-0.5">
                                        <h3 className="text-sm font-bold flex items-center gap-2"><Smartphone size={16} className="text-blue-500" /> 2-Step Verification</h3>
                                        <p className="text-xs text-muted-foreground">Add an extra layer of security.</p>
                                    </div>
                                    <Toggle checked={settings.twoFactor} onChange={(v) => setSettings(s => ({ ...s, twoFactor: v }))} />
                                </div>

                                <div className="mt-6 pt-6 border-t border-border/50">
                                    <h4 className="text-xs font-black text-red-500 uppercase tracking-widest mb-4 flex items-center gap-2"><AlertTriangle size={14} /> Danger Zone</h4>
                                    <div className="flex items-center justify-between p-5 border border-red-500/20 bg-red-500/5 rounded-2xl group hover:bg-red-500/10 transition-colors">
                                        <div>
                                            <span className="font-bold text-foreground text-sm">Active Sessions</span>
                                            <p className="text-xs text-muted-foreground">Sign out of all other devices.</p>
                                        </div>
                                        <button
                                            onClick={() => handleAction('revoke')}
                                            disabled={actionLoading === 'revoke'}
                                            className="text-xs font-bold text-red-500 bg-white dark:bg-zinc-900 border border-red-200 dark:border-red-900 shadow-sm px-4 py-2.5 rounded-lg hover:bg-red-500 hover:text-white transition-all min-w-[100px] flex justify-center items-center gap-2"
                                        >
                                            {actionLoading === 'revoke' ? <div className="w-3 h-3 border-2 border-current border-t-transparent rounded-full animate-spin" /> : <><LogOut size={12} /> Revoke All</>}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}

                    </div>
                </div>
            </div>
        </div>
    );
}
