import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/lib/store";
import { AlertCircle, Activity, ArrowRight, Lock, Key, Mail } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { NeuralBackground } from "@/components/ui/NeuralBackground"; // Re-using the particle effect
import { cn } from "@/lib/utils";

export default function Login() {
    const [formData, setFormData] = useState({ username: "", password: "" });
    const [error, setError] = useState("");
    const [typedText, setTypedText] = useState("");
    const navigate = useNavigate();
    const { login } = useAuth();
    const [isLoading, setIsLoading] = useState(false);
    const [focusedField, setFocusedField] = useState(null);

    // Typing animation effect
    useEffect(() => {
        const text = "> SYSTEM_ACCESS_REQUESTED...";
        let i = 0;
        const interval = setInterval(() => {
            setTypedText(text.slice(0, i + 1));
            i++;
            if (i > text.length) clearInterval(interval);
        }, 50);
        return () => clearInterval(interval);
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setIsLoading(true);

        const result = await login(formData.username, formData.password);
        if (result.success) {
            if (result.role === 'admin') {
                navigate("/admin");
            } else {
                navigate("/user/dashboard");
            }
        } else {
            setError(result.error);
            setIsLoading(false);
        }
    };

    return (
        <div className="flex min-h-screen bg-background relative overflow-hidden selection:bg-emerald-500/30">
            {/* Ambient Background - Subtle Gradients */}
            <div className="absolute inset-0 z-0 pointer-events-none bg-grid-slate-900/[0.04] dark:bg-grid-slate-400/[0.05]">
                <div className="absolute top-[-20%] left-[-10%] w-[1000px] h-[1000px] bg-emerald-500/5 rounded-full blur-[150px] animate-blob" />
                <div className="absolute bottom-[-20%] right-[-10%] w-[800px] h-[800px] bg-blue-500/5 rounded-full blur-[150px] animate-blob animation-delay-2000" />
            </div>

            {/* Top Navigation */}
            <div className="absolute top-6 left-6 z-50 animate-in fade-in slide-in-from-top-4 duration-700">
                <Link to="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors group px-4 py-2 rounded-full bg-background/50 backdrop-blur-md border border-border/50 hover:bg-background/80 hover:border-border">
                    <ArrowRight className="rotate-180 group-hover:-translate-x-1 transition-transform" size={14} />
                    <span className="text-sm font-medium">Back to Home</span>
                </Link>
            </div>

            <div className="absolute top-6 right-6 z-50 animate-in fade-in slide-in-from-top-4 duration-700">
                <ThemeToggle />
            </div>

            {/* Left Panel - Visual Experience (Optimized) */}
            <div className="hidden lg:flex w-1/2 relative flex-col items-center justify-center p-12 overflow-hidden border-r border-border/50 bg-slate-50/50 dark:bg-slate-900/50 backdrop-blur-sm">

                {/* Integrated Neural Background for Motion */}
                <div className="absolute inset-0 opacity-40">
                    <NeuralBackground />
                </div>

                {/* 3D-like Floating Elements - Kept but refined */}
                <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-3xl opacity-10 blur-2xl animate-float-delayed" />
                    <div className="absolute bottom-1/3 right-1/4 w-40 h-40 bg-gradient-to-br from-blue-400 to-indigo-600 rounded-full opacity-10 blur-2xl animate-float" />
                </div>

                <div className="relative z-10 w-full max-w-xl">
                    <div className="space-y-10">
                        <div>
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-bold uppercase tracking-widest border border-emerald-500/20 mb-6 animate-in fade-in slide-in-from-left-4 duration-700 shadow-sm">
                                <span className="relative flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                                </span>
                                System Operational
                            </div>
                            <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-foreground mb-4 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-100 leading-tight">
                                Global <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 to-blue-600">Calibration.</span>
                            </h1>
                            <p className="text-xl text-muted-foreground max-w-md animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200 leading-relaxed text-balance">
                                Access the world's most advanced pellet monitoring neural network and analytics dashboard.
                            </p>
                        </div>

                        {/* Enhanced Terminal Card */}
                        <div className="rounded-2xl bg-[#0F172A] text-emerald-500 p-6 font-mono text-sm shadow-2xl border border-white/5 relative overflow-hidden group animate-in fade-in zoom-in-95 duration-1000 delay-300 hover:border-emerald-500/30 transition-colors">
                            <div className="absolute top-0 right-0 p-32 bg-emerald-500/5 blur-[80px] group-hover:bg-emerald-500/10 transition-colors duration-700" />
                            <div className="flex items-center gap-2 mb-4 border-b border-white/5 pb-4">
                                <div className="flex gap-1.5">
                                    <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                                </div>
                                <div className="text-xs text-slate-500 ml-2">secure_shell — zsh</div>
                            </div>
                            <div className="space-y-2 relative z-10">
                                <div className="flex">
                                    <span className="mr-2 text-blue-400">➜</span>
                                    <span>{typedText}<span className="animate-pulse">_</span></span>
                                </div>
                                <div className="opacity-70 animate-in fade-in duration-1000 delay-[2000ms] text-xs leading-relaxed">
                                    [SUCCESS] Handshake verified<br />
                                    [INFO] 4096-bit encryption active<br />
                                    <span className="text-blue-400">[READY] Awaiting user credentials...</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Login Form Panel - Refined UI */}
            <div className="flex-1 flex items-center justify-center p-8 relative">
                <div className="w-full max-w-[380px] animate-in fade-in slide-in-from-right-8 duration-700">
                    <div className="text-center mb-10">
                        <div className="w-16 h-16 bg-gradient-to-tr from-emerald-500 to-cyan-600 rounded-2xl mx-auto flex items-center justify-center shadow-xl shadow-emerald-500/20 mb-6 group transform transition-transform hover:scale-110 hover:rotate-3">
                            <Activity className="text-white" size={32} strokeWidth={2.5} />
                        </div>
                        <h2 className="text-3xl font-bold tracking-tight">Welcome back</h2>
                        <p className="text-muted-foreground mt-2 text-sm">Enter your credentials to access the AVQAS dashboard.</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5">
                        {error && (
                            <div className="p-4 text-sm text-red-500 bg-red-500/10 border border-red-500/20 rounded-xl flex items-center gap-3 animate-in fade-in zoom-in-95">
                                <AlertCircle size={18} />
                                {error}
                            </div>
                        )}

                        <div className="space-y-4">
                            <div className="space-y-2">
                                <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground ml-1" htmlFor="username">
                                    Username
                                </label>
                                <div className={cn(
                                    "relative transition-all duration-300 rounded-xl border bg-background/50 overflow-hidden",
                                    focusedField === 'username' ? 'border-emerald-500 ring-4 ring-emerald-500/10 shadow-lg shadow-emerald-500/5' : 'border-input hover:border-emerald-500/50'
                                )}>
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-muted-foreground">
                                        <Mail size={18} />
                                    </div>
                                    <input
                                        className="flex h-12 w-full bg-transparent px-10 py-3 text-sm placeholder:text-muted-foreground/50 focus:outline-none"
                                        id="username"
                                        placeholder="user@avqas.com"
                                        value={formData.username}
                                        onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                                        onFocus={() => setFocusedField('username')}
                                        onBlur={() => setFocusedField(null)}
                                        required
                                        disabled={isLoading}
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <div className="flex items-center justify-between">
                                    <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground ml-1" htmlFor="password">
                                        Password
                                    </label>
                                    <Link to="#" className="text-xs font-medium text-emerald-600 hover:text-emerald-500 transition-colors">
                                        Forgot password?
                                    </Link>
                                </div>
                                <div className={cn(
                                    "relative transition-all duration-300 rounded-xl border bg-background/50 overflow-hidden",
                                    focusedField === 'password' ? 'border-emerald-500 ring-4 ring-emerald-500/10 shadow-lg shadow-emerald-500/5' : 'border-input hover:border-emerald-500/50'
                                )}>
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-muted-foreground">
                                        <Key size={18} />
                                    </div>
                                    <input
                                        className="flex h-12 w-full bg-transparent px-10 py-3 text-sm placeholder:text-muted-foreground/50 focus:outline-none"
                                        id="password"
                                        type="password"
                                        placeholder="••••••••"
                                        value={formData.password}
                                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                        onFocus={() => setFocusedField('password')}
                                        onBlur={() => setFocusedField(null)}
                                        required
                                        disabled={isLoading}
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="pt-2">
                            <button
                                className="relative overflow-hidden w-full group h-12 rounded-xl bg-gradient-to-r from-emerald-600 to-cyan-600 text-white font-bold text-sm shadow-xl shadow-emerald-500/20 hover:shadow-emerald-500/40 transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-70 disabled:hover:scale-100"
                                type="submit"
                                disabled={isLoading}
                            >
                                <span className="relative z-10 flex items-center justify-center gap-2">
                                    {isLoading ? (
                                        <>
                                            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                            Authenticating...
                                        </>
                                    ) : (
                                        <>
                                            Sign In <ArrowRight className="group-hover:translate-x-1 transition-transform" size={18} />
                                        </>
                                    )}
                                </span>
                                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                            </button>
                        </div>
                    </form>

                    <div className="mt-8 text-center pt-6 border-t border-border/40">
                        <p className="text-sm text-muted-foreground">
                            New personnel?{" "}
                            <Link to="/signup" className="font-bold text-foreground hover:text-emerald-500 transition-colors">
                                Request Access
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
