import { useState } from "react";
import { Camera, Server, Activity, Battery, Wifi, WifiOff, RefreshCw, Plus, Search, MoreVertical, Filter } from "lucide-react";

const devices = [
    { id: "CAM-01", name: "Infeed Camera A", type: "Camera", status: "online", ip: "192.168.1.101", uptime: "14d 2h", location: "Zone 1", firmware: "v2.1.0" },
    { id: "CAM-02", name: "Infeed Camera B", type: "Camera", status: "online", ip: "192.168.1.102", uptime: "14d 2h", location: "Zone 1", firmware: "v2.1.0" },
    { id: "JET-01", name: "Edge Processor Alpha", type: "Edge Node", status: "online", ip: "192.168.1.50", uptime: "45d 12h", location: "Server Room", firmware: "v4.0.2" },
    { id: "CAM-03", name: "Outfeed Camera", type: "Camera", status: "offline", ip: "192.168.1.103", uptime: "-", location: "Zone 2", firmware: "v2.0.9" },
    { id: "PLC-01", name: "Main Controller", type: "PLC", status: "online", ip: "192.168.1.10", uptime: "120d 4h", location: "Control Panel", firmware: "v1.2" },
];

export default function DeviceFleet() {
    const [searchTerm, setSearchTerm] = useState("");

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-foreground">Device Fleet</h1>
                    <p className="text-muted-foreground mt-1">Manage and monitor connected edge devices.</p>
                </div>
                <div className="flex items-center gap-3">
                    <button className="flex items-center gap-2 px-4 py-2 bg-secondary text-secondary-foreground rounded-lg hover:opacity-80 transition-colors">
                        <RefreshCw size={16} /> Sync
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-colors shadow-lg shadow-primary/20">
                        <Plus size={16} /> Add Device
                    </button>
                </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {[
                    { label: "Total Devices", value: devices.length, icon: Server, color: "text-blue-500" },
                    { label: "Online", value: devices.filter(d => d.status === "online").length, icon: Wifi, color: "text-emerald-500" },
                    { label: "Offline", value: devices.filter(d => d.status === "offline").length, icon: WifiOff, color: "text-red-500" },
                    { label: "Avg Uptime", value: "98.5%", icon: Activity, color: "text-purple-500" },
                ].map((stat, i) => (
                    <div key={i} className="p-6 rounded-2xl bg-card border border-border shadow-sm flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
                            <h3 className="text-2xl font-bold mt-1">{stat.value}</h3>
                        </div>
                        <div className={`p-3 rounded-xl bg-background border border-border ${stat.color}`}>
                            <stat.icon size={24} />
                        </div>
                    </div>
                ))}
            </div>

            {/* Search & Filter */}
            <div className="flex items-center gap-4 bg-card p-4 rounded-xl border border-border shadow-sm">
                <div className="relative flex-1 max-w-sm">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                    <input
                        type="text"
                        placeholder="Search devices..."
                        className="w-full bg-background border border-border rounded-lg pl-10 pr-4 py-2 focus:ring-2 focus:ring-primary focus:outline-none"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <button className="p-2 text-muted-foreground hover:text-foreground transition-colors">
                    <Filter size={20} />
                </button>
            </div>

            {/* Device Table */}
            <div className="rounded-xl border border-border bg-card overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-muted/50 text-muted-foreground font-medium border-b border-border">
                            <tr>
                                <th className="px-6 py-4">Device Name</th>
                                <th className="px-6 py-4">Type</th>
                                <th className="px-6 py-4">Status</th>
                                <th className="px-6 py-4">IP Address</th>
                                <th className="px-6 py-4">Location</th>
                                <th className="px-6 py-4 text-right">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {devices.map((device) => (
                                <tr key={device.id} className="group hover:bg-muted/50 transition-colors">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-lg bg-background border border-border flex items-center justify-center">
                                                {device.type === 'Camera' ? <Camera size={18} className="text-blue-500" /> : <Server size={18} className="text-purple-500" />}
                                            </div>
                                            <div>
                                                <div className="font-bold text-foreground">{device.name}</div>
                                                <div className="text-xs text-muted-foreground font-mono">{device.id}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-muted-foreground">{device.type}</td>
                                    <td className="px-6 py-4">
                                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${device.status === 'online'
                                                ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20'
                                                : 'bg-red-500/10 text-red-500 border-red-500/20'
                                            }`}>
                                            <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${device.status === 'online' ? 'bg-emerald-500' : 'bg-red-500'}`} />
                                            {device.status.toUpperCase()}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 font-mono text-muted-foreground">{device.ip}</td>
                                    <td className="px-6 py-4 text-muted-foreground">{device.location}</td>
                                    <td className="px-6 py-4 text-right">
                                        <button className="p-2 hover:bg-background rounded-lg text-muted-foreground hover:text-foreground transition-colors">
                                            <MoreVertical size={16} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
