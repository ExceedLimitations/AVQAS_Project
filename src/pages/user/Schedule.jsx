import { useState, useEffect } from "react";
import { Calendar as CalendarIcon, Clock, Briefcase, MapPin, ChevronRight, CheckCircle2 } from "lucide-react";
import { useData, useAuth } from "@/lib/store";
import { cn } from "@/lib/utils";

export default function Schedule() {
    const { user } = useAuth();
    const { getSchedules } = useData();
    const [events, setEvents] = useState([]);

    useEffect(() => {
        if (user) {
            getSchedules(user.id).then(setEvents);
        }
    }, [user]);

    // Group events by date for a list view
    const groupedEvents = events.reduce((acc, event) => {
        const date = new Date(event.start_time).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' });
        if (!acc[date]) acc[date] = [];
        acc[date].push(event);
        return acc;
    }, {});

    return (
        <div className="space-y-8 max-w-4xl mx-auto animate-in fade-in duration-500 pb-10">
            <div className="space-y-1">
                <h1 className="text-3xl font-bold tracking-tight text-foreground">My Schedule</h1>
                <p className="text-muted-foreground font-medium">Upcoming shifts, tasks, and site visits.</p>
            </div>

            <div className="space-y-8">
                {Object.keys(groupedEvents).length === 0 ? (
                    <div className="text-center py-20 bg-muted/10 rounded-3xl border border-dashed border-border/60">
                        <CalendarIcon size={48} className="mx-auto text-muted-foreground/30 mb-4" />
                        <h3 className="text-lg font-bold text-muted-foreground">No Upcoming Events</h3>
                        <p className="text-sm text-muted-foreground/70">Your schedule is clear for now.</p>
                    </div>
                ) : (
                    Object.entries(groupedEvents).map(([date, dayEvents]) => (
                        <div key={date} className="animate-in slide-in-from-bottom-2">
                            <h3 className="text-sm font-bold uppercase tracking-widest text-muted-foreground mb-3 flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-primary/50"></span>
                                {date}
                            </h3>
                            <div className="space-y-3">
                                {dayEvents.map(event => (
                                    <div key={event.id} className="group relative bg-card border border-border/50 rounded-2xl p-5 hover:border-primary/30 transition-all hover:shadow-md overflow-hidden">
                                        <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-primary to-emerald-400" />

                                        <div className="flex flex-col md:flex-row md:items-center gap-4 justify-between">
                                            <div className="flex-1">
                                                <div className="flex items-center gap-2 text-primary font-bold mb-1">
                                                    <Clock size={16} />
                                                    <span>
                                                        {new Date(event.start_time).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })} -
                                                        {new Date(event.end_time).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}
                                                    </span>
                                                </div>
                                                <h4 className="text-xl font-bold text-foreground mb-1">{event.title}</h4>
                                                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                                    <span className="flex items-center gap-1">
                                                        <Briefcase size={14} />
                                                        {event.type}
                                                    </span>
                                                    {/* Placeholder location if not in schema yet, assumed contextual */}
                                                    <span className="flex items-center gap-1">
                                                        <MapPin size={14} />
                                                        Site A
                                                    </span>
                                                </div>
                                            </div>

                                            {event.status === 'scheduled' ? (
                                                <button className="px-4 py-2 rounded-xl bg-secondary hover:bg-primary/10 hover:text-primary text-sm font-semibold transition-colors">
                                                    View Details
                                                </button>
                                            ) : (
                                                <div className="flex items-center gap-1 text-emerald-500 font-bold text-sm bg-emerald-500/10 px-3 py-1.5 rounded-lg">
                                                    <CheckCircle2 size={16} />
                                                    Completed
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
