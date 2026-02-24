import { useState, useEffect } from "react";
import { useData } from "@/lib/store";
import { Search, Download, Filter } from "lucide-react";

export default function Records() {
    const { getRecords } = useData();
    const [records, setRecords] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [filteredRecords, setFilteredRecords] = useState([]);

    useEffect(() => {
        const fetchRecords = async () => {
            const allRecords = await getRecords();
            setRecords(allRecords);
            setFilteredRecords(allRecords);
        };
        fetchRecords();
    }, []);

    useEffect(() => {
        const lowerTerm = searchTerm.toLowerCase();
        const filtered = records.filter(r =>
            (r.operator && r.operator.toLowerCase().includes(lowerTerm)) ||
            (r.id && r.id.toString().includes(lowerTerm)) ||
            (r.location && r.location.toLowerCase().includes(lowerTerm))
        );
        setFilteredRecords(filtered);
    }, [searchTerm, records]);

    return (
        <div className="space-y-6 animate-in fade-in duration-500">
            <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Pellet Records</h1>
                    <p className="text-muted-foreground">Detailed logs of all measurement sessions.</p>
                </div>
                <div className="flex gap-2">
                    <button className="inline-flex items-center gap-2 px-4 py-2 bg-secondary text-secondary-foreground rounded-md text-sm font-medium hover:bg-secondary/80 transition-colors">
                        <Download size={16} />
                        Export CSV
                    </button>
                </div>
            </div>

            <div className="bg-card border rounded-xl shadow-sm">
                <div className="p-4 border-b flex items-center gap-4">
                    <div className="relative flex-1 max-w-sm">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground h-4 w-4" />
                        <input
                            type="text"
                            placeholder="Search records..."
                            className="w-full pl-9 pr-4 py-2 bg-background border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <button className="p-2 text-muted-foreground hover:bg-accent rounded-md">
                        <Filter size={20} />
                    </button>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-muted/50 text-muted-foreground font-medium">
                            <tr>
                                <th className="px-6 py-4">ID</th>
                                <th className="px-6 py-4">Date & Time</th>
                                <th className="px-6 py-4">Operator</th>
                                <th className="px-6 py-4">Pellets Found</th>
                                <th className="px-6 py-4">Avg Size</th>
                                <th className="px-6 py-4">Size Range</th>
                                <th className="px-6 py-4">Location</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {filteredRecords.length === 0 ? (
                                <tr>
                                    <td colSpan="7" className="px-6 py-12 text-center text-muted-foreground">
                                        No records found matching your search.
                                    </td>
                                </tr>
                            ) : (
                                filteredRecords.map((record) => (
                                    <tr key={record.id} className="hover:bg-muted/50 transition-colors">
                                        <td className="px-6 py-4 font-medium">#{record.id}</td>
                                        <td className="px-6 py-4">
                                            {new Date(record.timestamp).toLocaleString()}
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-2">
                                                <div className="w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-bold">
                                                    {(record.operator || 'U').charAt(0).toUpperCase()}
                                                </div>
                                                {record.operator}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">{record.totalPellets}</td>
                                        <td className="px-6 py-4 font-semibold">{record.avgSize} mm</td>
                                        <td className="px-6 py-4 text-muted-foreground">
                                            {record.minSize} - {record.maxSize} mm
                                        </td>
                                        <td className="px-6 py-4">{record.location || "Main Office"}</td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>

                <div className="p-4 border-t text-xs text-muted-foreground flex justify-between items-center">
                    <span>Showing {filteredRecords.length} records</span>
                    <div className="flex gap-2">
                        <button className="px-3 py-1 border rounded hover:bg-accent" disabled>Previous</button>
                        <button className="px-3 py-1 border rounded hover:bg-accent" disabled>Next</button>
                    </div>
                </div>
            </div>
        </div>
    );
}
