import { cn } from "@/lib/utils";

export function StatsCard({ title, value, description, icon: Icon, className, trend }) {
    return (
        <div className={cn(
            "rounded-xl border bg-card text-card-foreground shadow-sm p-6",
            "transition-all duration-300 hover:shadow-md hover:-translate-y-1",
            className
        )}>
            <div className="flex items-center justify-between space-y-0 pb-2">
                <h3 className="tracking-tight text-sm font-medium text-muted-foreground">{title}</h3>
                {Icon && (
                    <div className="p-2 bg-secondary/50 rounded-lg">
                        <Icon className="h-4 w-4 text-primary" />
                    </div>
                )}
            </div>
            <div className="flex items-center pt-3">
                <div className="text-2xl font-bold tracking-tight">{value}</div>
                {trend && (
                    <span className={cn("ml-2 text-xs font-medium px-2 py-0.5 rounded-full",
                        trend.positive
                            ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                            : "bg-red-500/10 text-red-600 dark:text-red-400"
                    )}>
                        {trend.value}
                    </span>
                )}
            </div>
            <p className="text-xs text-muted-foreground mt-2">{description}</p>
        </div>
    );
}
