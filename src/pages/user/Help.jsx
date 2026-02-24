import { BookOpen, Phone, MessageSquare, AlertTriangle, ChevronRight } from "lucide-react";

export default function Help() {
    return (
        <div className="space-y-8 max-w-6xl pb-10 animate-in fade-in duration-500">
            <div className="text-center md:text-left space-y-1">
                <h1 className="text-3xl font-bold tracking-tight">Help Center</h1>
                <p className="text-muted-foreground">Documentation and support for the AVQAS system.</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
                {/* FAQs */}
                <div className="space-y-6">
                    <h3 className="text-xl font-bold flex items-center gap-2">
                        <BookOpen size={20} className="text-primary" /> Common Questions
                    </h3>
                    <div className="space-y-4">
                        {[
                            { q: "How do I calibrate the optical sensors?", a: "Navigate to the Sensor Control page and click the 'Calibrate' button in the top right. Ensure the conveyor belt is empty before starting." },
                            { q: "Data seems delayed, what should I do?", a: "Check your local network connection status on the User Dashboard. If latency persists, contact backend support." },
                            { q: "Can I export raw CSV data?", a: "Yes, go to the Activity/Reports section, select the desired date range, and click 'Download Report'." }
                        ].map((item, i) => (
                            <div key={i} className="rounded-xl border bg-card p-4 shadow-sm">
                                <h4 className="font-semibold text-sm mb-2">{item.q}</h4>
                                <p className="text-sm text-muted-foreground leading-relaxed">{item.a}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Contact & Status */}
                <div className="space-y-6">
                    <h3 className="text-xl font-bold flex items-center gap-2">
                        <Phone size={20} className="text-blue-500" /> Support
                    </h3>

                    <div className="rounded-xl border bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950/20 dark:to-indigo-950/20 p-6">
                        <h4 className="font-bold mb-2">Technical Support Line</h4>
                        <p className="text-sm text-muted-foreground mb-4">Available 24/7 for critical system failures.</p>
                        <a href="tel:5551234567" className="text-2xl font-bold text-blue-600 dark:text-blue-400">+1 (555) 123-4567</a>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <button className="p-4 rounded-xl border bg-card hover:bg-secondary transition-colors text-left group">
                            <MessageSquare className="mb-3 text-emerald-500 group-hover:scale-110 transition-transform" />
                            <div className="font-semibold text-sm">Live Chat</div>
                            <div className="text-xs text-muted-foreground">Talk to an engineer</div>
                        </button>
                        <button className="p-4 rounded-xl border bg-card hover:bg-secondary transition-colors text-left group">
                            <AlertTriangle className="mb-3 text-amber-500 group-hover:scale-110 transition-transform" />
                            <div className="font-semibold text-sm">Report Bug</div>
                            <div className="text-xs text-muted-foreground">Submit a ticket</div>
                        </button>
                    </div>

                    <div className="rounded-xl border bg-card p-4 flex items-center justify-between hover:bg-secondary/20 transition-colors cursor-pointer group">
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
                                <BookOpen size={16} />
                            </div>
                            <div>
                                <div className="font-semibold text-sm">Developer API Docs</div>
                                <div className="text-xs text-muted-foreground">Integration guides</div>
                            </div>
                        </div>
                        <ChevronRight size={16} className="text-muted-foreground group-hover:translate-x-1 transition-transform" />
                    </div>
                </div>
            </div>
        </div>
    );
}
