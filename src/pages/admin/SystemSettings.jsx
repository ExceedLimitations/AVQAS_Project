import { useState } from "react";
import { Save, Bell, Shield, Globe, Lock, Server, Database, RefreshCw, Check, AlertTriangle, Smartphone, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export default function SystemSettings() {
    const [loading, setLoading] = useState(false);
    const [activeTab, setActiveTab] = useState('general');
    const [settings, setSettings] = useState({
        systemName: "AVQAS Industrial",
        maintenanceMode: false,
        defectThreshold: 5.0,
        timeout: 30,
        storageLimit: 90,
        twoFactor: true,
        autoBackup: true
    });

    const handleSave = () => {
        setLoading(true);
        setTimeout(() => setLoading(false), 1500);
    };

    const Toggle = ({ checked, onChange }) => (
        <button
            onClick={() => onChange(!checked)}
            className={cn(
                "relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2",
                checked ? "bg-indigo-500" : "bg-zinc-700"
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
        <div className="space-y-6 animate-in fade-in duration-500 max-w-7xl mx-auto pb-20">
            {/* Header */}
            <div className="relative overflow-hidden rounded-[2rem] bg-zinc-950 border border-white/10 p-8 shadow-2xl">
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.05]" />
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-br from-indigo-500/10 via-purple-500/5 to-transparent blur-[120px] rounded-full pointer-events-none" />

                <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div>
                        <h1 className="text-3xl font-black tracking-tight text-white flex items-center gap-3">
                            <Server className="text-purple-500" /> System Configuration
                        </h1>
                        <p className="text-zinc-400 font-medium mt-2 max-w-2xl">
                            Manage global parameters, alert thresholds, and security protocols for the AVQAS environment.
                        </p>
                    </div>

                    <button
                        onClick={handleSave}
                        disabled={loading}
                        className="flex items-center gap-2 px-8 py-4 bg-white text-black font-bold rounded-xl hover:bg-zinc-200 transition-all shadow-[0_0_20px_rgba(255,255,255,0.1)] active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {loading ? <RefreshCw size={18} className="animate-spin" /> : <Save size={18} />}
                        <span>{loading ? 'Saving Changes...' : 'Save Configuration'}</span>
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                {/* Sidebar Nav */}
                <div className="col-span-1 md:col-span-3">
                    <div className="sticky top-24 space-y-2 bg-card/50 backdrop-blur-sm p-2 rounded-2xl border border-border/50">
                        {[
                            { id: 'general', icon: Globe, label: 'General', desc: 'Core Settings' },
                            { id: 'alerts', icon: Bell, label: 'Alerts', desc: 'Thresholds & Notify' },
                            { id: 'security', icon: Shield, label: 'Security', desc: 'Access Control' },
                            { id: 'backup', icon: Database, label: 'Backup', desc: 'Data Retention' },
                        ].map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={cn(
                                    "w-full flex items-center justify-between px-4 py-3 rounded-xl text-left transition-all duration-300 group",
                                    activeTab === tab.id
                                        ? "bg-white dark:bg-zinc-900 text-indigo-500 shadow-sm ring-1 ring-black/5 dark:ring-white/10"
                                        : "hover:bg-zinc-100 dark:hover:bg-white/5 text-muted-foreground hover:text-foreground"
                                )}
                            >
                                <div className="flex items-center gap-3">
                                    <tab.icon size={18} />
                                    <div>
                                        <div className="font-bold text-sm">{tab.label}</div>
                                        <div className="text-[10px] opacity-70 font-medium uppercase tracking-wider hidden xl:block">{tab.desc}</div>
                                    </div>
                                </div>
                                {activeTab === tab.id && <ChevronRight size={14} />}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Content Area */}
                <div className="col-span-1 md:col-span-9">
                    <div className="bg-card/80 backdrop-blur-xl border border-border/50 shadow-sm rounded-[2rem] p-8 min-h-[600px] relative overflow-hidden">

                        {/* GENERAL TAB */}
                        {activeTab === 'general' && (
                            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                                <div className="border-b border-border/50 pb-6">
                                    <h2 className="text-2xl font-black mb-2">General Settings</h2>
                                    <p className="text-muted-foreground">Fundamental application parameters.</p>
                                </div>

                                <div className="grid gap-6">
                                    <div className="p-6 rounded-2xl bg-secondary/20 border border-border/50 space-y-4">
                                        <div className="space-y-2">
                                            <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">System Name</label>
                                            <input
                                                type="text"
                                                value={settings.systemName}
                                                onChange={(e) => setSettings({ ...settings, systemName: e.target.value })}
                                                className="w-full h-12 bg-background border border-border rounded-xl px-4 font-mono text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Timezone</label>
                                            <select className="w-full h-12 bg-background border border-border rounded-xl px-4 font-medium text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all">
                                                <option>UTC (Coordinated Universal Time)</option>
                                                <option>EST (Eastern Standard Time)</option>
                                                <option>PST (Pacific Standard Time)</option>
                                            </select>
                                        </div>
                                    </div>

                                    <div className="flex items-center justify-between p-6 rounded-2xl bg-indigo-500/5 border border-indigo-500/10">
                                        <div className="space-y-1">
                                            <div className="flex items-center gap-2">
                                                <AlertTriangle size={18} className="text-amber-500" />
                                                <h3 className="font-bold text-lg">Maintenance Mode</h3>
                                            </div>
                                            <p className="text-sm text-muted-foreground max-w-md">
                                                When active, only administrators can log in. Use during updates or patching.
                                            </p>
                                        </div>
                                        <Toggle
                                            checked={settings.maintenanceMode}
                                            onChange={(v) => setSettings({ ...settings, maintenanceMode: v })}
                                        />
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* ALERTS TAB */}
                        {activeTab === 'alerts' && (
                            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                                <div className="border-b border-border/50 pb-6">
                                    <h2 className="text-2xl font-black mb-2">Alert Thresholds</h2>
                                    <p className="text-muted-foreground">Configure when the system should notify operators.</p>
                                </div>

                                <div className="space-y-4">
                                    {[
                                        { label: "Critical Defect Rate", desc: "Trigger alert when defects exceed % per hour.", key: "defectThreshold", unit: "%" },
                                        { label: "Connection Timeout", desc: "Mark device offline after seconds of inactivity.", key: "timeout", unit: "s" },
                                        { label: "Storage Warning", desc: "Notify admin when disk usage exceeds %.", key: "storageLimit", unit: "%" },
                                    ].map((item, i) => (
                                        <div key={i} className="flex items-center justify-between p-6 rounded-2xl bg-secondary/20 border border-border/50 hover:bg-secondary/30 transition-colors">
                                            <div>
                                                <div className="font-bold text-foreground mb-1">{item.label}</div>
                                                <div className="text-xs text-muted-foreground">{item.desc}</div>
                                            </div>
                                            <div className="flex items-center gap-3 bg-background rounded-lg p-1 border border-border/50">
                                                <input
                                                    type="number"
                                                    value={settings[item.key]}
                                                    onChange={(e) => setSettings({ ...settings, [item.key]: e.target.value })}
                                                    className="w-16 text-right bg-transparent border-none outline-none font-mono font-bold"
                                                />
                                                <span className="text-xs font-bold text-muted-foreground px-2 border-l border-border/50">{item.unit}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* SECURITY TAB */}
                        {activeTab === 'security' && (
                            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                                <div className="border-b border-border/50 pb-6">
                                    <h2 className="text-2xl font-black mb-2">Security Protocols</h2>
                                    <p className="text-muted-foreground">Access control and session management.</p>
                                </div>

                                <div className="grid gap-6">
                                    <div className="flex items-center justify-between p-6 rounded-2xl bg-secondary/20 border border-border/50">
                                        <div className="flex gap-4">
                                            <div className="p-3 rounded-xl bg-indigo-500/10 text-indigo-500 h-fit">
                                                <Smartphone size={24} />
                                            </div>
                                            <div>
                                                <h3 className="font-bold text-lg">Two-Factor Authentication</h3>
                                                <p className="text-sm text-muted-foreground mt-1">Require 2FA for all admin accounts.</p>
                                            </div>
                                        </div>
                                        <Toggle
                                            checked={settings.twoFactor}
                                            onChange={(v) => setSettings({ ...settings, twoFactor: v })}
                                        />
                                    </div>

                                    <div className="flex items-center justify-between p-6 rounded-2xl bg-secondary/20 border border-border/50">
                                        <div className="flex gap-4">
                                            <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-500 h-fit">
                                                <Lock size={24} />
                                            </div>
                                            <div>
                                                <h3 className="font-bold text-lg">Force SSL/TLS</h3>
                                                <p className="text-sm text-muted-foreground mt-1">Redirect all HTTP traffic to HTTPS.</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-2 text-emerald-500 font-bold text-sm bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
                                            <Check size={14} /> Enabled by Server
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* BACKUP TAB */}
                        {activeTab === 'backup' && (
                            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                                <div className="border-b border-border/50 pb-6">
                                    <h2 className="text-2xl font-black mb-2">Data Retention</h2>
                                    <p className="text-muted-foreground">Manage automated backups and precision logs.</p>
                                </div>

                                <div className="p-8 rounded-[1.5rem] bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border border-indigo-500/20 text-center space-y-4">
                                    <Database size={48} className="mx-auto text-indigo-500 opacity-50 mb-4" />
                                    <h3 className="text-xl font-bold">Automated Daily Backups</h3>
                                    <p className="text-sm text-muted-foreground max-w-md mx-auto">
                                        System performs a full database snapshot every 24 hours at 00:00 UTC. Retains last 30 days.
                                    </p>
                                    <Toggle
                                        checked={settings.autoBackup}
                                        onChange={(v) => setSettings({ ...settings, autoBackup: v })}
                                    />
                                </div>
                            </div>
                        )}

                    </div>
                </div>
            </div>
        </div>
    );
}
