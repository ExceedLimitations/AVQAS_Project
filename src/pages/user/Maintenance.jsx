import { useState, useEffect } from "react";
import { Wrench, Plus, Circle, Clock, CheckCircle } from "lucide-react";
import { useData, useAuth } from "@/lib/store";
import { cn } from "@/lib/utils";

export default function Maintenance() {
    const { user } = useAuth();
    const { getMaintenanceRequests, addMaintenanceRequest } = useData();
    const [requests, setRequests] = useState([]);
    const [isAdding, setIsAdding] = useState(false);
    const [newItem, setNewItem] = useState({ title: "", description: "", priority: "medium" });

    useEffect(() => {
        if (user) {
            fetchRequests();
        }
    }, [user]);

    const fetchRequests = () => getMaintenanceRequests(user?.id).then(setRequests);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!user) return;

        const success = await addMaintenanceRequest({ ...newItem, user_id: user.id });
        if (success) {
            setIsAdding(false);
            setNewItem({ title: "", description: "", priority: "medium" });
            fetchRequests();
        }
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'open': return "bg-blue-500";
            case 'in_progress': return "bg-amber-500";
            case 'resolved': return "bg-emerald-500";
            default: return "bg-gray-500";
        }
    };

    const getPriorityBadge = (priority) => {
        switch (priority) {
            case 'high': return "bg-red-500/10 text-red-600 border-red-500/20";
            case 'medium': return "bg-amber-500/10 text-amber-600 border-amber-500/20";
            case 'low': return "bg-emerald-500/10 text-emerald-600 border-emerald-500/20";
            default: return "bg-secondary text-foreground";
        }
    };

    return (
        <div className="space-y-6 max-w-5xl mx-auto animate-in fade-in duration-500 pb-10">
            <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
                <div className="space-y-1">
                    <h1 className="text-3xl font-bold tracking-tight text-foreground">Maintenance Requests</h1>
                    <p className="text-muted-foreground font-medium">Report issues or request equipment service.</p>
                </div>
                <button
                    onClick={() => setIsAdding(!isAdding)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground rounded-xl text-sm font-bold hover:bg-primary/90 transition-all shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/30 hover:-translate-y-0.5"
                >
                    <Plus size={18} />
                    {isAdding ? "Cancel" : "New Request"}
                </button>
            </div>

            {isAdding && (
                <div className="bg-card border border-border/50 rounded-2xl p-6 shadow-xl animate-in slide-in-from-top-4">
                    <h3 className="text-lg font-bold mb-4">Submit Maintenance Ticket</h3>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="grid md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-xs font-semibold uppercase text-muted-foreground">Issue Title</label>
                                <input
                                    required
                                    className="w-full px-4 py-2.5 bg-background border border-input rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary/50 transition-all"
                                    placeholder="e.g. Conveyor Belt Noise"
                                    value={newItem.title}
                                    onChange={(e) => setNewItem({ ...newItem, title: e.target.value })}
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-semibold uppercase text-muted-foreground">Priority</label>
                                <select
                                    className="w-full px-4 py-2.5 bg-background border border-input rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary/50 transition-all appearance-none"
                                    value={newItem.priority}
                                    onChange={(e) => setNewItem({ ...newItem, priority: e.target.value })}
                                >
                                    <option value="low">Low - Routine Check</option>
                                    <option value="medium">Medium - Needs Attention</option>
                                    <option value="high">High - Critical Failure</option>
                                </select>
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-semibold uppercase text-muted-foreground">Description</label>
                            <textarea
                                required
                                rows={3}
                                className="w-full px-4 py-2.5 bg-background border border-input rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary/50 transition-all resize-none"
                                placeholder="Describe the issue in detail..."
                                value={newItem.description}
                                onChange={(e) => setNewItem({ ...newItem, description: e.target.value })}
                            />
                        </div>
                        <div className="flex justify-end pt-2">
                            <button type="submit" className="px-8 py-2.5 bg-emerald-500 text-white font-bold rounded-xl hover:bg-emerald-600 transition-colors">
                                Submit Ticket
                            </button>
                        </div>
                    </form>
                </div>
            )}

            <div className="grid gap-4">
                {requests.length === 0 ? (
                    <div className="text-center py-20 bg-muted/10 rounded-3xl border border-dashed border-border/60">
                        <Wrench size={48} className="mx-auto text-muted-foreground/30 mb-4" />
                        <h3 className="text-lg font-bold text-muted-foreground">No Maintenance Requests</h3>
                        <p className="text-sm text-muted-foreground/70">Everything seems to be running smoothly.</p>
                    </div>
                ) : (
                    requests.map(req => (
                        <div key={req.id} className="group bg-card/60 backdrop-blur-sm border border-border/50 p-5 rounded-2xl hover:bg-card hover:border-primary/20 transition-all flex flex-col md:flex-row gap-4 items-start md:items-center">
                            <div className="flex-1 space-y-1">
                                <div className="flex items-center gap-3 mb-1">
                                    <h3 className="font-bold text-lg">{req.title}</h3>
                                    <span className={cn("text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wide border", getPriorityBadge(req.priority))}>
                                        {req.priority}
                                    </span>
                                </div>
                                <p className="text-muted-foreground text-sm">{req.description}</p>
                                <div className="text-xs text-muted-foreground/60 pt-2 flex items-center gap-2">
                                    <Clock size={12} />
                                    Submitted on {new Date(req.created_at).toLocaleDateString()} at {new Date(req.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                </div>
                            </div>

                            <div className="md:border-l md:border-border/50 md:pl-6 flex flex-row md:flex-col items-center gap-2 min-w-[120px]">
                                <span className="text-xs font-semibold uppercase text-muted-foreground">Status</span>
                                <div className="flex items-center gap-2">
                                    <span className={cn("w-2.5 h-2.5 rounded-full", getStatusColor(req.status))} />
                                    <span className="font-bold capitalize">{req.status.replace('_', ' ')}</span>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
