import { useState } from "react";
import { Brain, Upload, CheckCircle2, History, Play, Cpu, Box, AlertCircle, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

const models = [
    { id: "mod_v4.2", name: "YOLOv8-Industrial-S", version: "v4.2.0", type: "Object Detection", accuracy: "99.8%", inference: "12ms", status: "active", updated: "2h ago" },
    { id: "mod_v4.1", name: "YOLOv8-Industrial-S", version: "v4.1.5", type: "Object Detection", accuracy: "99.2%", inference: "11ms", status: "standby", updated: "5d ago" },
    { id: "mod_seg_v1", name: "ResNet-Segmentation", version: "v1.0.2", type: "Segmentation", accuracy: "98.5%", inference: "24ms", status: "training", updated: "1h ago" },
];

export default function ModelRegistry() {
    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-foreground">Model Registry</h1>
                    <p className="text-muted-foreground mt-1">Manage, train, and deploy AI models.</p>
                </div>
                <button className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-colors shadow-lg shadow-primary/20">
                    <Upload size={16} /> Upload Model
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Active Model Card */}
                <div className="lg:col-span-2 p-6 rounded-2xl bg-gradient-to-br from-card to-secondary/10 border border-border shadow-sm">
                    <div className="flex items-start justify-between mb-6">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                                <Brain size={24} />
                            </div>
                            <div>
                                <h3 className="text-lg font-bold">Currently Deployed</h3>
                                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                    <span className="font-mono text-xs px-2 py-0.5 rounded bg-background border border-border">v4.2.0</span>
                                    <span>Updated 2 hours ago</span>
                                </div>
                            </div>
                        </div>
                        <div className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-500 text-xs font-bold uppercase tracking-wider border border-emerald-500/20 flex items-center gap-2">
                            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" /> Live
                        </div>
                    </div>

                    <div className="grid grid-cols-3 gap-4 mb-6">
                        <div className="p-4 rounded-xl bg-background/50 border border-border/50">
                            <div className="text-xs text-muted-foreground uppercase tracking-wider font-bold mb-1">mAP 0.5</div>
                            <div className="text-2xl font-bold text-foreground">99.8%</div>
                        </div>
                        <div className="p-4 rounded-xl bg-background/50 border border-border/50">
                            <div className="text-xs text-muted-foreground uppercase tracking-wider font-bold mb-1">Latency</div>
                            <div className="text-2xl font-bold text-foreground">12<span className="text-sm font-normal text-muted-foreground">ms</span></div>
                        </div>
                        <div className="p-4 rounded-xl bg-background/50 border border-border/50">
                            <div className="text-xs text-muted-foreground uppercase tracking-wider font-bold mb-1">Size</div>
                            <div className="text-2xl font-bold text-foreground">14<span className="text-sm font-normal text-muted-foreground">MB</span></div>
                        </div>
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="p-6 rounded-2xl bg-card border border-border shadow-sm flex flex-col justify-center gap-3">
                    <h3 className="font-bold text-sm text-foreground uppercase tracking-wider mb-2">Actions</h3>
                    <button className="w-full flex items-center justify-between p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors text-sm font-medium">
                        <span className="flex items-center gap-2"><History size={16} /> Version History</span>
                    </button>
                    <button className="w-full flex items-center justify-between p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors text-sm font-medium">
                        <span className="flex items-center gap-2"><Cpu size={16} /> Benchmark</span>
                    </button>
                    <button className="w-full flex items-center justify-between p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors text-sm font-medium">
                        <span className="flex items-center gap-2"><Box size={16} /> Export ONNX</span>
                    </button>
                </div>
            </div>

            <h2 className="text-xl font-bold mt-8">Model Versions</h2>
            <div className="grid gap-4">
                {models.map((model) => (
                    <div key={model.id} className="flex items-center justify-between p-4 rounded-xl bg-card border border-border hover:border-primary/30 transition-all group">
                        <div className="flex items-center gap-4">
                            <div className={cn("p-2 rounded-lg", model.status === 'training' ? "bg-amber-500/10 text-amber-500" : "bg-secondary text-muted-foreground")}>
                                {model.status === 'training' ? <Clock size={20} className="animate-pulse" /> : <Box size={20} />}
                            </div>
                            <div>
                                <div className="flex items-center gap-2">
                                    <span className="font-bold text-foreground">{model.name}</span>
                                    <span className="text-xs px-2 py-0.5 rounded bg-secondary text-muted-foreground font-mono">{model.version}</span>
                                </div>
                                <div className="text-xs text-muted-foreground mt-0.5">
                                    {model.type} • {model.updated}
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center gap-8">
                            <div className="hidden md:block text-right">
                                <div className="text-xs text-muted-foreground">Accuracy</div>
                                <div className="font-bold text-foreground">{model.accuracy}</div>
                            </div>
                            <div className="hidden md:block text-right">
                                <div className="text-xs text-muted-foreground">Inference</div>
                                <div className="font-bold text-foreground">{model.inference}</div>
                            </div>
                            <div className="w-24 text-right">
                                {model.status === 'active' ? (
                                    <span className="text-xs font-bold text-emerald-500 flex items-center justify-end gap-1"><CheckCircle2 size={12} /> Active</span>
                                ) : model.status === 'training' ? (
                                    <div className="w-full h-1.5 bg-secondary rounded-full overflow-hidden">
                                        <div className="h-full bg-amber-500 w-2/3 animate-pulse" />
                                    </div>
                                ) : (
                                    <button className="text-xs font-bold text-primary hover:underline">Deploy</button>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
