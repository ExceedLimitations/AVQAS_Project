import { Outlet } from "react-router-dom";
import { Sidebar } from "./Sidebar";
import { Home, LayoutDashboard, FileBarChart, Radio, ClipboardList, Wrench, Calendar, Settings, MapPin, BookOpen } from "lucide-react";
import { NeuralBackground } from "@/components/ui/NeuralBackground";

export function UserLayout() {
    const userNav = [
        {
            title: "Main", items: [
                { name: "Dashboard", href: "/user/dashboard", icon: LayoutDashboard },
                { name: "Start Session", href: "/user/sensors", icon: Radio },
                { name: "Site Locations", href: "/user/locations", icon: MapPin },
            ]
        },
        {
            title: "Operations", items: [
                { name: "Schedule", href: "/user/schedule", icon: Calendar },
                { name: "Maintenance", href: "/user/maintenance", icon: Wrench },
                { name: "Quality Standards", href: "/user/standards", icon: BookOpen },
            ]
        },
        {
            title: "Records", items: [
                { name: "My Activity", href: "/user/reports", icon: ClipboardList },
                { name: "Alerts", href: "/user/notifications", icon: FileBarChart },
            ]
        }
    ];

    return (
        <div className="flex h-screen bg-background font-sans text-foreground overflow-hidden">
            <Sidebar items={userNav} />
            <main className="flex-1 overflow-y-auto relative scroll-smooth">
                {/* Premium Background Pattern */}
                <div className="fixed inset-0 z-0 pointer-events-none opacity-20">
                    <NeuralBackground />
                </div>
                <div className="absolute inset-0 bg-[radial-gradient(rgba(0,0,0,0.1)_1px,transparent_1px)] dark:bg-[radial-gradient(rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none z-0"></div>

                <div className="container mx-auto p-6 md:p-10 max-w-7xl relative z-10 animate-in fade-in duration-500">
                    <Outlet />
                </div>
            </main>
        </div>
    );
}
