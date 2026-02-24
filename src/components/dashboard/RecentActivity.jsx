import { Activity, Database, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

export function RecentActivity({ activities }) {
    if (!activities || activities.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center p-8 text-center border-2 border-dashed rounded-xl bg-card/50 text-muted-foreground min-h-[200px]">
                <Activity className="h-10 w-10 mb-2 opacity-20" />
                <p className="text-sm font-medium">No recent activity</p>
            </div>
        );
    }

    return (
        <div className="space-y-0 divide-y divide-border/50">
            {activities.map((activity, i) => (
                <div
                    key={i}
                    className="flex items-center gap-4 p-4 first:pt-0 last:pb-0 hover:bg-secondary/20 transition-colors rounded-lg group"
                >
                    <div className={cn(
                        "p-2.5 rounded-xl shrink-0 transition-transform group-hover:scale-105",
                        activity.type === 'record' ? "bg-emerald-500/10 text-emerald-500" : "bg-blue-500/10 text-blue-500"
                    )}>
                        {activity.type === 'record' ? <Database size={16} /> : <Clock size={16} />}
                    </div>
                    <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold leading-tight text-foreground/90">
                            You {activity.action}
                        </p>
                        <p className="text-xs text-muted-foreground mt-0.5 font-medium">
                            {activity.details}
                        </p>
                    </div>
                    <div className="text-[10px] text-muted-foreground/70 font-mono whitespace-nowrap bg-secondary/50 px-2 py-1 rounded">
                        {new Date(activity.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </div>
                </div>
            ))}
        </div>
    );
}
