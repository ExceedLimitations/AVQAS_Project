import { BookOpen, AlertTriangle, CheckCircle2, Ruler, ShieldCheck, Microscope, Info, FileText, ChevronRight, Download, Eye } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export default function Standards() {
    const [activeTab, setActiveTab] = useState('specs');

    return (
        <div className="space-y-8 pb-20 max-w-7xl mx-auto">
            {/* Hero Header */}
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 to-black border border-white/10 p-8 md:p-12 shadow-2xl">
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-500/10 blur-[120px] rounded-full pointer-events-none" />
                <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-blue-500/10 blur-[100px] rounded-full pointer-events-none" />

                <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
                    <div className="space-y-4">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 backdrop-blur-md">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                            </span>
                            <span className="text-xs font-bold text-emerald-500 tracking-wider uppercase">Active Protocol v2.4</span>
                        </div>
                        <h1 className="text-4xl md:text-5xl font-black tracking-tight text-white">
                            Quality <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">Standards</span>
                        </h1>
                        <p className="text-slate-400 max-w-xl text-lg relative leading-relaxed">
                            Definitive reference guide for pellet grading, dimensional tolerances, and visual defect classification.
                        </p>
                    </div>

                    <div className="flex gap-3">
                        <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:scale-105 transition-all active:scale-95 text-sm font-semibold text-white group">
                            <Download size={18} className="text-slate-400 group-hover:text-white transition-colors" />
                            <span>Export PDF</span>
                        </button>
                        <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 hover:scale-105 transition-all active:scale-95 shadow-lg shadow-emerald-500/20 text-sm font-bold text-white">
                            <FileText size={18} />
                            <span>SOP Docs</span>
                        </button>
                    </div>
                </div>
            </div>

            {/* Navigation Tabs */}
            <div className="flex items-center gap-2 p-1.5 bg-black/5 dark:bg-white/5 rounded-2xl w-fit border border-black/5 dark:border-white/5 backdrop-blur-sm">
                {[
                    { id: 'specs', label: 'Specifications', icon: Ruler },
                    { id: 'defects', label: 'Visual Defect Guide', icon: Eye },
                    { id: 'protocol', label: 'Testing Protocol', icon: Microscope },
                ].map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={cn(
                            "flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300",
                            activeTab === tab.id
                                ? "bg-white dark:bg-zinc-800 text-foreground shadow-lg scale-100 ring-1 ring-black/5"
                                : "text-muted-foreground hover:text-foreground hover:bg-black/5 dark:hover:bg-white/5"
                        )}
                    >
                        <tab.icon size={16} className={activeTab === tab.id ? "text-emerald-500" : ""} />
                        {tab.label}
                    </button>
                ))}
            </div>

            {/* Main Content Area */}
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">

                {/* Specs Tab */}
                {activeTab === 'specs' && (
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                        {/* Physical Specs - Taking up 7 cols */}
                        <div className="lg:col-span-7 space-y-6">
                            <div className="bg-card border border-border/50 rounded-3xl p-6 shadow-xl relative overflow-hidden group">
                                <div className="absolute top-0 right-0 p-[20%] bg-emerald-500/5 blur-[80px] rounded-full group-hover:bg-emerald-500/10 transition-colors duration-700" />

                                <div className="flex items-center gap-4 mb-8">
                                    <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-500 shadow-lg shadow-emerald-500/10">
                                        <Ruler size={24} />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-xl text-foreground">Physical Properties</h3>
                                        <p className="text-sm text-muted-foreground">Target dimensions for Grade-A feed.</p>
                                    </div>
                                </div>

                                <div className="space-y-4 relative z-10">
                                    {[
                                        { label: "Diameter", target: "6.0 mm", tol: "±0.2mm", desc: "Critical for feed efficiency", color: "emerald" },
                                        { label: "Length", target: "15 - 20 mm", tol: "Max 35mm", desc: "Affects durability and handling", color: "blue" },
                                        { label: "Durability (PDI)", target: "> 96.5%", tol: "Min 95%", desc: "Tumble test standard", color: "purple" },
                                        { label: "Bulk Density", target: "650 kg/m³", tol: "±50", desc: "Volumetric efficiency", color: "amber" }
                                    ].map((spec, i) => (
                                        <div key={i} className="group/item flex flex-col md:flex-row md:items-center justify-between p-4 rounded-2xl bg-secondary/30 hover:bg-secondary/60 border border-transparent hover:border-border/50 transition-all duration-300">
                                            <div className="mb-2 md:mb-0">
                                                <span className="font-bold text-base block">{spec.label}</span>
                                                <span className="text-xs text-muted-foreground">{spec.desc}</span>
                                            </div>
                                            <div className="flex items-center gap-4">
                                                <div className="text-right">
                                                    <div className="text-sm text-muted-foreground font-medium uppercase tracking-wider text-[10px]">Target</div>
                                                    <div className="font-mono font-bold text-lg">{spec.target}</div>
                                                </div>
                                                <div className="h-8 w-px bg-border/50 hidden md:block" />
                                                <div className={`px-3 py-1.5 rounded-lg bg-${spec.color}-500/10 border border-${spec.color}-500/20 text-${spec.color}-600 dark:text-${spec.color}-400 font-mono text-sm font-bold min-w-[80px] text-center`}>
                                                    {spec.tol}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Alert Box */}
                            <div className="bg-amber-500/5 border border-amber-500/20 p-6 rounded-3xl flex items-start gap-4">
                                <div className="p-2 bg-amber-500/10 rounded-xl text-amber-500 shrink-0">
                                    <AlertTriangle size={24} />
                                </div>
                                <div>
                                    <h4 className="font-bold text-amber-600 dark:text-amber-500 text-lg mb-1">Calibration Requirement</h4>
                                    <p className="text-sm text-muted-foreground leading-relaxed">
                                        Optical sensors must be calibrated using the <strong>Standard Block C-102</strong> at the start of every shift.
                                        Any deviation &gt; 1% requires an immediate recalibration sequence.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Acceptance Criteria - 5 Cols */}
                        <div className="lg:col-span-5 space-y-6">
                            <div className="bg-card border border-border/50 rounded-3xl p-6 shadow-xl h-full flex flex-col">
                                <div className="flex items-center gap-4 mb-8">
                                    <div className="w-12 h-12 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-500 shadow-lg shadow-blue-500/10">
                                        <ShieldCheck size={24} />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-xl text-foreground">Acceptance Limits</h3>
                                        <p className="text-sm text-muted-foreground">Fail criteria for batch rejection.</p>
                                    </div>
                                </div>

                                <div className="space-y-4 flex-1">
                                    {[
                                        { title: "Fines Content", limit: "< 4.0%", unit: "by weight", status: "Critical" },
                                        { title: "Moisture Content", limit: "10% - 12.5%", unit: "range", status: "Critical" },
                                        { title: "Foreign Material", limit: "0%", unit: "tolerance", status: "Zero-Tol" },
                                        { title: "Temperature", limit: "< 45°C", unit: "at packaging", status: "Quality" },
                                    ].map((crit, i) => (
                                        <div key={i} className="relative overflow-hidden p-4 border border-border/50 rounded-2xl bg-gradient-to-r from-transparent to-secondary/30 hover:to-secondary/50 transition-all">
                                            <div className="flex justify-between items-start mb-2">
                                                <span className="font-bold text-foreground">{crit.title}</span>
                                                {crit.status === 'Critical' && <span className="text-[10px] font-black uppercase tracking-widest text-red-500 bg-red-500/10 px-2 py-0.5 rounded">Critical</span>}
                                            </div>
                                            <div className="flex items-baseline justify-between mt-2">
                                                <span className="text-2xl font-mono font-bold tracking-tight text-primary">{crit.limit}</span>
                                                <span className="text-xs text-muted-foreground font-medium uppercase">{crit.unit}</span>
                                            </div>
                                            {/* Progress Bar Mockup */}
                                            <div className="mt-3 h-1.5 w-full bg-secondary rounded-full overflow-hidden">
                                                <div className="h-full bg-primary/50 w-[70%]" />
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <button className="mt-6 w-full py-3 rounded-xl border border-dashed border-border hover:border-primary/50 text-muted-foreground hover:text-primary transition-all text-sm font-semibold flex items-center justify-center gap-2">
                                    <Info size={16} />
                                    View Detailed Protocol
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {/* Defects Tab */}
                {activeTab === 'defects' && (
                    <div className="space-y-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {[
                                { title: "Fines / Dust", desc: "Particles < 2mm. Causes respiratory issues in livestock.", severity: "Medium", color: "yellow" },
                                { title: "Super-Longs", desc: "Pellets > 35mm. Causes bridging in feeders.", severity: "Warning", color: "orange" },
                                { title: "Deep Cracks", desc: "Surface fractures > 2mm deep. Reduces PDI.", severity: "High", color: "red" },
                                { title: "Burnt / Char", desc: "Dark discoloration. Nutritional degradation.", severity: "Critical", color: "rose" },
                                { title: "Oil Saturation", desc: "Surface sheen > 50%. Causes crumbling.", severity: "Medium", color: "yellow" },
                                { title: "Metallic Debris", desc: "Any ferrous contamination.", severity: "Fatal", color: "red" },
                                { title: "Mold Growth", desc: "Visible white/green spores.", severity: "Fatal", color: "red" },
                                { title: "Color Variance", desc: "Deviation from golden brown.", severity: "Low", color: "blue" },
                            ].map((defect, i) => (
                                <div key={i} className={`group bg-card hover:bg-secondary/40 border border-border/50 hover:border-${defect.color}-500/30 rounded-3xl p-5 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 relative overflow-hidden flex flex-col h-full`}>
                                    <div className={`absolute top-0 left-0 w-full h-1 bg-${defect.color}-500/50`} />

                                    {/* Mock Image Placeholder */}
                                    <div className="w-full aspect-[4/3] rounded-2xl bg-zinc-100 dark:bg-zinc-900 mb-4 relative overflow-hidden group-hover:ring-2 ring-primary/20 transition-all">
                                        <div className="absolute inset-0 flex items-center justify-center opacity-30">
                                            <Microscope size={32} className="text-muted-foreground" />
                                        </div>
                                        {/* Overlay gradient */}
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                                            <span className="text-white text-xs font-bold">View Sample Image &rarr;</span>
                                        </div>
                                    </div>

                                    <div className="flex items-start justify-between mb-2">
                                        <h4 className="font-bold text-lg leading-tight">{defect.title}</h4>
                                    </div>

                                    <p className="text-sm text-muted-foreground mb-4 flex-1">{defect.desc}</p>

                                    <div className="flex items-center justify-between mt-auto pt-4 border-t border-border/50">
                                        <span className={`text-[10px] uppercase font-black tracking-widest px-2 py-1 rounded bg-${defect.color}-500/10 text-${defect.color}-600 dark:text-${defect.color}-400`}>
                                            {defect.severity}
                                        </span>
                                        <button className="text-xs font-bold text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                                            Details
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Protocol Tab */}
                {activeTab === 'protocol' && (
                    <div className="max-w-4xl mx-auto">
                        <div className="bg-card border border-border/50 rounded-3xl p-8 md:p-12 shadow-sm">
                            <div className="max-w-2xl mx-auto text-center space-y-4 mb-12">
                                <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-4">
                                    <CheckCircle2 size={32} />
                                </div>
                                <h2 className="text-2xl font-bold">Standard Testing Workflow</h2>
                                <p className="text-muted-foreground">Operators must perform this sequence every 60 minutes.</p>
                            </div>

                            <div className="relative">
                                {/* Connector Line */}
                                <div className="absolute left-6 top-6 bottom-6 w-0.5 bg-primary/20 md:left-1/2 md:-ml-[1px]" />

                                <div className="space-y-12">
                                    {[
                                        { step: "01", title: "Sample Collection", desc: "Collect 500g sample from the cooler discharge." },
                                        { step: "02", title: "Visual Inspection", desc: "Spread on light table. Check for discoloration and longs." },
                                        { step: "03", title: "Sieve Analysis", desc: "Run through 4mm sieve. Weigh fines." },
                                        { step: "04", title: "PDI Tumbler", desc: "Tumble 100g for 10 mins. Re-weigh." },
                                        { step: "05", title: "Data Entry", desc: "Log all metrics into the Quality Terminal." }
                                    ].map((item, i) => (
                                        <div key={i} className={`relative flex items-center gap-8 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                                            <div className="hidden md:block w-1/2" />

                                            <div className="absolute left-6 md:left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-background border-4 border-primary/20 flex items-center justify-center z-10 font-black text-primary text-sm shadow-xl">
                                                {item.step}
                                            </div>

                                            <div className="ml-16 md:ml-0 md:w-1/2 p-6 bg-secondary/30 border border-border/50 rounded-2xl hover:border-primary/50 transition-all cursor-pointer group">
                                                <h4 className="flex items-center gap-2 font-bold text-lg mb-2 group-hover:text-primary transition-colors">
                                                    {item.title}
                                                    <ChevronRight size={16} className="opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
                                                </h4>
                                                <p className="text-sm text-muted-foreground">{item.desc}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                )}

            </div>
        </div>
    );
}
