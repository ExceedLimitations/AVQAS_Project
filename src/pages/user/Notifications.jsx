import { useState, useEffect } from "react";
import { Bell, Check, Info, AlertTriangle, CheckCircle } from "lucide-react";
import { useData, useAuth } from "@/lib/store";
import { cn } from "@/lib/utils";

export default function Notifications() {
    const { user } = useAuth();
    const { getNotifications } = useData();
    const [notifications, setNotifications] = useState([]);
    const [filter, setFilter] = useState('all');

    useEffect(() => {
        if (user) {
            getNotifications(user.id).then(setNotifications);
        }
    }, [user]);

    const getIcon = (type) => {
        switch (type) {
            case 'warning': return <AlertTriangle className="text-amber-500" />;
            case 'success': return <CheckCircle className="text-emerald-500" />;
            default: return <Info className="text-blue-500" />;
        }
    };

    const getTypeStyles = (type) => {
        switch (type) {
            case 'warning': return "bg-amber-500/10 border-amber-500/20";
            case 'success': return "bg-emerald-500/10 border-emerald-500/20";
            default: return "bg-blue-500/10 border-blue-500/20";
        }
    };

    return (
        <div className="space-y-6 max-w-4xl mx-auto animate-in fade-in duration-500 pb-10">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-foreground">Notifications</h1>
                    <p className="text-muted-foreground font-medium">Stay updated with the latest alerts and system messages.</p>
                </div>
                <div className="bg-secondary rounded-lg p-1 flex items-center">
                    {['all', 'unread', 'archived'].map(f => (
                        <button
                            key={f}
                            onClick={() => setFilter(f)}
                            className={cn(
                                "px-4 py-1.5 rounded-md text-sm font-medium transition-all capitalize",
                                filter === f ? "bg-background shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground"
                            )}
                        >
                            {f}
                        </button>
                    ))}
                </div>
            </div>

            <div className="space-y-4">
                {notifications.length === 0 ? (
                    <div className="text-center py-20 bg-muted/10 rounded-3xl border border-dashed border-border">
                        <Bell size={48} className="mx-auto text-muted-foreground/30 mb-4" />
                        <h3 className="text-lg font-bold text-muted-foreground">All Caught Up</h3>
                        <p className="text-sm text-muted-foreground/70">You have no new notifications at this time.</p>
                    </div>
                ) : (
                    notifications.map((note) => (
                        <div key={note.id} className={cn(
                            "flex gap-4 p-4 rounded-2xl border transition-all hover:bg-card/80",
                            getTypeStyles(note.type)
                        )}>
                            <div className="shrink-0 mt-1">
                                {getIcon(note.type)}
                            </div>
                            <div className="flex-1">
                                <div className="flex justify-between items-start">
                                    <h4 className="font-bold text-base text-foreground">{note.title}</h4>
                                    <span className="text-[10px] text-muted-foreground font-medium uppercase tracking-wider">
                                        {new Date(note.created_at).toLocaleDateString()}
                                    </span>
                                </div>
                                <p className="text-sm text-muted-foreground mt-1 leading-relaxed">
                                    {note.message}
                                </p>
                            </div>
                            <button className="shrink-0 self-center p-2 rounded-full hover:bg-background/50 text-muted-foreground hover:text-primary transition-colors" title="Mark as read">
                                <Check size={16} />
                            </button>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
