import { Outlet } from "react-router-dom";
import { Sidebar } from "./Sidebar";
import { NeuralBackground } from "@/components/ui/NeuralBackground";

export function AdminLayout() {
    return (
        <div className="flex h-screen bg-background font-sans text-foreground overflow-hidden">
            <Sidebar />
            <main className="flex-1 overflow-y-auto relative">
                <div className="fixed inset-0 z-0 pointer-events-none opacity-20">
                    <NeuralBackground />
                </div>
                <div className="absolute inset-0 bg-[radial-gradient(rgba(0,0,0,0.1)_1px,transparent_1px)] dark:bg-[radial-gradient(rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none z-0"></div>

                <div className="container mx-auto p-4 md:p-8 max-w-7xl relative z-10">
                    <Outlet />
                </div>
            </main>
        </div>
    );
}
