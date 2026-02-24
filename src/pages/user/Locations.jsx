import { useState, useEffect } from "react";
import { Search, MapPin, Building, User } from "lucide-react";
import { useData } from "@/lib/store";

export default function Locations() {
    const { getLocations } = useData();
    const [locations, setLocations] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");

    useEffect(() => {
        getLocations().then(setLocations);
    }, []);

    const filteredLocations = locations.filter(l =>
        (l.name && l.name.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (l.address && l.address.toLowerCase().includes(searchTerm.toLowerCase()))
    );

    return (
        <div className="space-y-6 animate-in fade-in duration-500 pb-10">
            {/* Header */}
            <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
                <div className="space-y-1">
                    <h1 className="text-3xl font-bold tracking-tight text-foreground">Site Locations</h1>
                    <p className="text-muted-foreground font-medium">View deployment sites and factory details.</p>
                </div>

                {/* Search */}
                <div className="relative w-full md:w-64">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground h-4 w-4" />
                    <input
                        className="w-full pl-9 pr-4 py-2 bg-background border border-input rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                        placeholder="Search locations..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            {/* List */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredLocations.map(loc => (
                    <div key={loc.id} className="group bg-card/50 backdrop-blur-sm border border-border/50 rounded-2xl p-5 hover:bg-card hover:shadow-md hover:border-primary/20 transition-all duration-300 relative overflow-hidden">
                        <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                        <div className="flex justify-between items-start mb-4">
                            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                                <Building size={20} />
                            </div>
                        </div>

                        <h3 className="font-bold text-lg mb-1">{loc.name}</h3>
                        <div className="flex items-center text-sm text-muted-foreground mb-4">
                            <MapPin size={14} className="mr-1" />
                            {loc.address || "No address provided"}
                        </div>

                        <div className="flex items-center justify-between pt-4 border-t border-border/50">
                            <div className="flex items-center text-xs font-medium text-muted-foreground">
                                <User size={14} className="mr-1" />
                                {loc.manager || "Unassigned"}
                            </div>
                            <span className="text-xs font-mono font-semibold bg-secondary px-2 py-1 rounded-md border border-border">
                                {loc.capacity ? `${loc.capacity}t` : "N/A"}
                            </span>
                        </div>
                    </div>
                ))}
            </div>

            {filteredLocations.length === 0 && (
                <div className="text-center py-20 bg-muted/10 rounded-3xl border border-dashed border-border">
                    <MapPin size={48} className="mx-auto text-muted-foreground/30 mb-4" />
                    <h3 className="text-lg font-bold text-muted-foreground">No Locations Found</h3>
                    <p className="text-sm text-muted-foreground/70">Contact your administrator to be assigned a site.</p>
                </div>
            )}
        </div>
    );
}
