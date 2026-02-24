import { useState, useEffect } from "react";
import { Search, MapPin, Plus, Trash2, Building, User } from "lucide-react";
import { useData } from "@/lib/store";

export default function Locations() {
    const { getLocations, addLocation, deleteLocation } = useData();
    const [locations, setLocations] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [isAdding, setIsAdding] = useState(false);
    const [newItem, setNewItem] = useState({ name: "", address: "", capacity: "", manager: "" });

    const fetchLocations = () => getLocations().then(setLocations);

    useEffect(() => {
        fetchLocations();
    }, []);

    const handleAdd = async (e) => {
        e.preventDefault();
        const success = await addLocation(newItem);
        if (success) {
            setIsAdding(false);
            setNewItem({ name: "", address: "", capacity: "", manager: "" });
            fetchLocations();
        }
    };

    const handleDelete = async (id) => {
        if (confirm("Are you sure you want to delete this location?")) {
            await deleteLocation(id);
            fetchLocations();
        }
    };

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
                    <p className="text-muted-foreground font-medium">Manage deployment sites and factories.</p>
                </div>
                <button
                    onClick={() => setIsAdding(!isAdding)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground rounded-xl text-sm font-bold hover:bg-primary/90 transition-all shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/30 hover:-translate-y-0.5"
                >
                    <Plus size={18} />
                    {isAdding ? "Cancel" : "Add Location"}
                </button>
            </div>

            {/* Add Form */}
            {isAdding && (
                <div className="bg-card border border-border/50 rounded-2xl p-6 animate-in slide-in-from-top-4 shadow-xl">
                    <h3 className="text-lg font-bold mb-4">New Location Details</h3>
                    <form onSubmit={handleAdd} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <label className="text-xs font-semibold uppercase text-muted-foreground">Site Name</label>
                            <input
                                required
                                className="w-full px-4 py-2.5 bg-background border border-input rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary/50 transition-all"
                                placeholder="e.g. Area 51 Processing"
                                value={newItem.name}
                                onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-semibold uppercase text-muted-foreground">Address</label>
                            <input
                                required
                                className="w-full px-4 py-2.5 bg-background border border-input rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary/50 transition-all"
                                placeholder="e.g. 123 Industrial Parkway"
                                value={newItem.address}
                                onChange={(e) => setNewItem({ ...newItem, address: e.target.value })}
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-semibold uppercase text-muted-foreground">Capacity (Tons/Day)</label>
                            <input
                                type="number"
                                className="w-full px-4 py-2.5 bg-background border border-input rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary/50 transition-all"
                                placeholder="e.g. 5000"
                                value={newItem.capacity}
                                onChange={(e) => setNewItem({ ...newItem, capacity: e.target.value })}
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-semibold uppercase text-muted-foreground">Site Manager</label>
                            <input
                                className="w-full px-4 py-2.5 bg-background border border-input rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary/50 transition-all"
                                placeholder="e.g. John Doe"
                                value={newItem.manager}
                                onChange={(e) => setNewItem({ ...newItem, manager: e.target.value })}
                            />
                        </div>
                        <div className="md:col-span-2 pt-2 flex justify-end">
                            <button type="submit" className="px-6 py-2.5 bg-emerald-500 text-white font-bold rounded-xl hover:bg-emerald-600 transition-colors">
                                Save Location
                            </button>
                        </div>
                    </form>
                </div>
            )}

            {/* List */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredLocations.map(loc => (
                    <div key={loc.id} className="group bg-card/50 backdrop-blur-sm border border-border/50 rounded-2xl p-5 hover:bg-card hover:shadow-md hover:border-primary/20 transition-all duration-300 relative overflow-hidden">
                        <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                        <div className="flex justify-between items-start mb-4">
                            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                                <Building size={20} />
                            </div>
                            <button
                                onClick={() => handleDelete(loc.id)}
                                className="text-muted-foreground/50 hover:text-destructive transition-colors"
                            >
                                <Trash2 size={16} />
                            </button>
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

            {filteredLocations.length === 0 && !isAdding && (
                <div className="text-center py-20 bg-muted/10 rounded-3xl border border-dashed border-border">
                    <MapPin size={48} className="mx-auto text-muted-foreground/30 mb-4" />
                    <h3 className="text-lg font-bold text-muted-foreground">No Locations Found</h3>
                    <p className="text-sm text-muted-foreground/70">Add a new site location to get started.</p>
                </div>
            )}
        </div>
    );
}
