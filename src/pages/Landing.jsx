import { Link } from "react-router-dom";
import { useAuth } from "@/lib/store";
import { Activity, Menu, X, ArrowRight, CheckCircle2, Scan, Cpu, BarChart3, Globe, Zap, Shield, Server, Box, Layers, Play, ChevronRight, Terminal } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/ThemeToggle";
import { AreaChart, Area, Tooltip, ResponsiveContainer } from 'recharts';

// --- VISUAL COMPONENTS ---

// Neural Network Canvas Background
const NeuralBackground = () => {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        let width, height;
        let particles = [];

        const resize = () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        };

        const createParticles = () => {
            particles = [];
            const count = Math.floor((width * height) / 15000); // Density based on screen size
            for (let i = 0; i < count; i++) {
                particles.push({
                    x: Math.random() * width,
                    y: Math.random() * height,
                    vx: (Math.random() - 0.5) * 0.5,
                    vy: (Math.random() - 0.5) * 0.5,
                    size: Math.random() * 2 + 1,
                });
            }
        };

        const animate = () => {
            ctx.clearRect(0, 0, width, height);

            // Check theme for color
            const isDark = document.documentElement.classList.contains('dark');
            const color = isDark ? 'rgba(16, 185, 129, ' : 'rgba(100, 116, 139, '; // Emerald in dark, Slate in light

            particles.forEach((p, i) => {
                p.x += p.vx;
                p.y += p.vy;

                if (p.x < 0) p.x = width;
                if (p.x > width) p.x = 0;
                if (p.y < 0) p.y = height;
                if (p.y > height) p.y = 0;

                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.fillStyle = color + '0.5)';
                ctx.fill();

                // Connect particles
                for (let j = i + 1; j < particles.length; j++) {
                    const p2 = particles[j];
                    const dx = p.x - p2.x;
                    const dy = p.y - p2.y;
                    const dist = Math.sqrt(dx * dx + dy * dy);

                    if (dist < 150) {
                        ctx.beginPath();
                        ctx.strokeStyle = color + (0.2 - dist / 150 * 0.2) + ')';
                        ctx.lineWidth = 1;
                        ctx.moveTo(p.x, p.y);
                        ctx.lineTo(p2.x, p2.y);
                        ctx.stroke();
                    }
                }
            });

            requestAnimationFrame(animate);
        };

        resize();
        createParticles();
        animate();

        window.addEventListener('resize', () => {
            resize();
            createParticles();
        });

        return () => window.removeEventListener('resize', resize);
    }, []);

    return <canvas ref={canvasRef} className="absolute inset-0 z-0 pointer-events-none opacity-50" />;
};

// 3D Tilt Card
const TiltCard = ({ children, className }) => {
    const ref = useRef(null);
    const [style, setStyle] = useState({});

    const handleMouseMove = (e) => {
        if (!ref.current) return;
        const card = ref.current;
        const box = card.getBoundingClientRect();
        const x = e.clientX - box.left - box.width / 2;
        const y = e.clientY - box.top - box.height / 2;

        // Intensity
        const xRot = -y / 20;
        const yRot = x / 20;

        setStyle({
            transform: `perspective(1000px) rotateX(${xRot}deg) rotateY(${yRot}deg)`,
            transition: 'transform 0.1s ease-out'
        });
    };

    const handleMouseLeave = () => {
        setStyle({ transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg)', transition: 'transform 0.5s ease' });
    };

    return (
        <div ref={ref} onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave} style={style} className={className}>
            {children}
        </div>
    );
};

// Animated Reveal Section
const Reveal = ({ children, className = "", delay = 0 }) => {
    const [isVisible, setIsVisible] = useState(false);
    const ref = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) setIsVisible(true);
        }, { threshold: 0.1 });
        if (ref.current) observer.observe(ref.current);
        return () => ref.current && observer.disconnect();
    }, []);

    return (
        <div ref={ref} className={cn("transition-all duration-1000 transform", isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12", className)} style={{ transitionDelay: `${delay}ms` }}>
            {children}
        </div>
    );
};

// Animated Counting Number
const CountingNumber = ({ value, duration = 2000 }) => {
    const [count, setCount] = useState(0);
    const [hasAnimated, setHasAnimated] = useState(false);
    const nodeRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting && !hasAnimated) {
                    setHasAnimated(true);
                    let startTime;
                    const endValue = parseFloat(value);
                    const isFloat = endValue % 1 !== 0;

                    const animate = (currentTime) => {
                        if (!startTime) startTime = currentTime;
                        const progress = Math.min((currentTime - startTime) / duration, 1);

                        // Ease out quart
                        const ease = 1 - Math.pow(1 - progress, 4);

                        const currentVal = endValue * ease;
                        setCount(isFloat ? currentVal.toFixed(2) : Math.floor(currentVal));

                        if (progress < 1) requestAnimationFrame(animate);
                        else setCount(value); // Ensure final value is exact
                    };
                    requestAnimationFrame(animate);
                }
            },
            { threshold: 0.5 }
        );

        if (nodeRef.current) observer.observe(nodeRef.current);

        return () => observer.disconnect();
    }, [value, duration, hasAnimated]);

    // Format large numbers (k, M)
    const displayValue = count > 1000000
        ? (count / 1000000).toFixed(1) + 'M'
        : count > 1000
            ? (count / 1000).toFixed(1) + 'k'
            : count;

    return <span ref={nodeRef}>{displayValue}</span>;
};

// --- DATA ---
const sampleData = [
    { time: '0s', val: 20 }, { time: '1s', val: 45 }, { time: '2s', val: 30 },
    { time: '3s', val: 70 }, { time: '4s', val: 55 }, { time: '5s', val: 85 },
    { time: '6s', val: 65 }, { time: '7s', val: 95 }, { time: '8s', val: 80 },
];

export default function Landing() {
    const { user } = useAuth();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollTo = (id) => {
        setIsMenuOpen(false);
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    return (
        <div className="min-h-screen bg-background text-foreground font-sans overflow-x-hidden selection:bg-emerald-500/30">

            {/* Premium Navbar */}
            <nav className={cn(
                "fixed top-0 inset-x-0 z-50 transition-all duration-500 ease-in-out",
                scrolled
                    ? "h-16 bg-background/70 backdrop-blur-xl border-b border-border/50 shadow-lg shadow-black/5"
                    : "h-24 bg-transparent"
            )}>
                <div className="container mx-auto px-6 h-full flex items-center justify-between">
                    {/* Animated Logo */}
                    <div className="flex items-center gap-3 cursor-pointer group" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                        <div className="relative w-10 h-10 flex items-center justify-center">
                            <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500 to-blue-500 rounded-xl blur-lg opacity-50 group-hover:opacity-100 transition-opacity duration-500" />
                            <div className="relative w-full h-full bg-background/90 rounded-xl border border-white/10 flex items-center justify-center overflow-hidden">
                                <Activity size={20} className="text-primary group-hover:scale-110 transition-transform duration-300" />
                                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:animate-shimmer" />
                            </div>
                        </div>
                        <span className="text-xl font-bold tracking-tight text-foreground group-hover:text-primary transition-colors">
                            AVQAS
                        </span>
                    </div>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-1 bg-background/50 backdrop-blur-md p-1.5 rounded-full border border-border/50 shadow-sm">
                        {['Product', 'Technology', 'Solutions'].map(item => (
                            <button
                                key={item}
                                onClick={() => scrollTo(item.toLowerCase())}
                                className="px-5 py-2 rounded-full text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-background/80 transition-all duration-300 relative group overflow-hidden"
                            >
                                <span className="relative z-10">{item}</span>
                                <span className="absolute inset-0 bg-gradient-to-r from-emerald-500/10 to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                            </button>
                        ))}
                    </div>

                    {/* Actions */}
                    <div className="hidden md:flex items-center gap-4">
                        <ThemeToggle />
                        {user ? (
                            <Link to="/user/dashboard" className="px-5 py-2 rounded-full bg-primary/10 text-primary font-bold hover:bg-primary/20 transition-colors">
                                Dashboard
                            </Link>
                        ) : (
                            <div className="flex items-center gap-3">
                                <Link to="/login" className="text-sm font-bold text-muted-foreground hover:text-foreground transition-colors px-2">
                                    Log In
                                </Link>
                                <Link to="/signup" className="group relative px-6 py-2.5 rounded-full bg-foreground text-background font-bold overflow-hidden shadow-lg hover:shadow-primary/25 transition-all hover:scale-105">
                                    <span className="relative z-10 flex items-center gap-2">
                                        Access Portal <ChevronRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                                    </span>
                                    <div className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-blue-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                </Link>
                            </div>
                        )}
                    </div>

                    {/* Mobile Menu Button */}
                    <button className="md:hidden p-2 text-foreground/80 hover:text-foreground transition-colors" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                        {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </nav>

            {/* Mobile Menu Overlay */}
            {isMenuOpen && (
                <div className="fixed inset-0 z-40 bg-background pt-24 px-6 md:hidden animate-in slide-in-from-top-5">
                    <div className="flex flex-col gap-6 text-2xl font-bold">
                        {['Product', 'Technology', 'Solutions'].map(item => (
                            <button key={item} onClick={() => scrollTo(item.toLowerCase())} className="text-left">{item}</button>
                        ))}
                        <Link to="/login" className="text-muted-foreground">Log In</Link>
                        <Link to="/signup" className="text-primary">Sign Up</Link>
                    </div>
                </div>
            )}

            {/* Hero Section */}
            <section className="relative min-h-screen pt-32 pb-20 flex items-center overflow-hidden">
                <NeuralBackground />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background pointer-events-none" />

                <div className="container mx-auto px-4 relative z-10 grid lg:grid-cols-2 gap-16 items-center">
                    <div className="text-center lg:text-left">
                        <div className="inline-block px-4 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-sm font-bold mb-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
                            ✨ Introducing Neural Core 2.0
                        </div>
                        <h1 className="text-5xl lg:text-7xl font-bold tracking-tight mb-8 leading-[1.1] animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-100">
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 via-cyan-500 to-blue-500 pb-2">
                                AVQAS
                            </span>
                        </h1>
                        <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto lg:mx-0 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200 leading-relaxed">
                            Enhancing Post-Production Quality Control of Animal Feed Pellets through Assessment of Dimensions, Color Variation, Integrity, and Fines Percentage.
                        </p>
                        <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300">
                            <Link to="/login" className="w-full sm:w-auto px-8 py-4 rounded-full bg-primary text-primary-foreground font-bold text-lg hover:scale-105 transition-transform flex items-center justify-center gap-2 shadow-xl shadow-primary/25">
                                Access Dashboard <ArrowRight size={18} />
                            </Link>
                            <button className="w-full sm:w-auto px-8 py-4 rounded-full border border-border bg-background hover:bg-muted transition-colors font-bold text-lg flex items-center justify-center gap-2">
                                <Play size={18} fill="currentColor" /> Watch Demo
                            </button>
                        </div>
                        <div className="mt-12 flex items-center justify-center lg:justify-start gap-8 text-sm text-muted-foreground animate-in fade-in duration-1000 delay-500">
                            <div className="flex items-center gap-2"><CheckCircle2 className="text-emerald-500" size={16} /> Enterprise Grade</div>
                            <div className="flex items-center gap-2"><CheckCircle2 className="text-emerald-500" size={16} /> Secure Access</div>
                        </div>
                    </div>

                    <div className="relative animate-in fade-in zoom-in-75 duration-1000 delay-300">
                        <TiltCard className="relative z-10 bg-card/80 backdrop-blur-xl border border-white/10 dark:border-white/5 rounded-3xl p-6 shadow-2xl">
                            {/* Mock Interface */}
                            <div className="flex items-center justify-between mb-6 border-b border-border pb-4">
                                <div className="flex gap-2">
                                    <div className="w-3 h-3 rounded-full bg-red-500" />
                                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                                    <div className="w-3 h-3 rounded-full bg-green-500" />
                                </div>
                                <div className="text-xs font-mono opacity-50">monitoring_v2.exe</div>
                            </div>

                            <div className="grid grid-cols-2 gap-4 mb-6">
                                <div className="bg-background/50 rounded-xl p-4 border border-border">
                                    <div className="text-xs font-bold text-muted-foreground uppercase mb-1">Status</div>
                                    <div className="text-emerald-500 font-bold flex items-center gap-2">
                                        <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" /> OPERATIONAL
                                    </div>
                                </div>
                                <div className="bg-background/50 rounded-xl p-4 border border-border">
                                    <div className="text-xs font-bold text-muted-foreground uppercase mb-1">FPS</div>
                                    <div className="font-mono font-bold text-xl">124.5</div>
                                </div>
                            </div>

                            <div className="h-48 w-full bg-background/30 rounded-xl overflow-hidden mb-4 border border-border relative">
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <Scan size={48} className="text-emerald-500/20 animate-ping" />
                                </div>
                                <ResponsiveContainer width="100%" height="100%">
                                    <AreaChart data={sampleData}>
                                        <defs>
                                            <linearGradient id="colorVal" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                                                <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                                            </linearGradient>
                                        </defs>
                                        <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', color: '#fff' }} />
                                        <Area type="monotone" dataKey="val" stroke="#10b981" fillOpacity={1} fill="url(#colorVal)" />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>

                            <div className="flex gap-2 overflow-x-auto pb-2">
                                {[1, 2, 3].map(i => (
                                    <div key={i} className="flex-1 min-w-[100px] h-20 bg-background/50 rounded-lg flex items-center justify-center border border-border text-xs font-mono text-muted-foreground">
                                        CAM_{i}
                                    </div>
                                ))}
                            </div>
                        </TiltCard>

                        {/* Decorative blobs */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-emerald-500/20 blur-[100px] -z-10 rounded-full animate-pulse-glow" />
                    </div>
                </div>
            </section>

            {/* Impact Metrics Grid - Enhanced */}
            <div className="py-24 bg-muted/30 border-y border-border relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(var(--primary-rgb),0.05),transparent_70%)] pointer-events-none" />
                <div className="container mx-auto px-4 relative z-10">
                    <Reveal>
                        <div className="text-center max-w-3xl mx-auto mb-16">
                            <h2 className="text-3xl md:text-5xl font-bold mb-6 tracking-tight">Built for Mission Critical Scale</h2>
                            <p className="text-xl text-muted-foreground leading-relaxed">
                                AVQAS processes over <span className="text-primary font-bold">500 million</span> inspection points daily.
                                From aquaculture in Norway to automotive lines in Detroit, we ensure perfection.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 mb-16">
                            {[
                                {
                                    label: "Defects Caught",
                                    value: 2400000,
                                    suffix: "+",
                                    icon: Shield,
                                    color: "text-emerald-500",
                                    bg: "bg-emerald-500/10",
                                    desc: "Categorized & rejected critical defects across food, metal, and electronics lines."
                                },
                                {
                                    label: "Uptime Guaranteed",
                                    value: 99.99,
                                    suffix: "%",
                                    icon: Activity,
                                    color: "text-blue-500",
                                    bg: "bg-blue-500/10",
                                    desc: "Our redundant edge-failover architecture ensures your production line never stops."
                                },
                                {
                                    label: "Efficiency Gain",
                                    value: 340,
                                    suffix: "%",
                                    icon: BarChart3,
                                    color: "text-purple-500",
                                    bg: "bg-purple-500/10",
                                    desc: "Significant improvement in quality control throughput for high-volume manufacturing facilities."
                                },
                                {
                                    label: "Data Processed",
                                    value: 850,
                                    suffix: "TB",
                                    icon: Server,
                                    color: "text-amber-500",
                                    bg: "bg-amber-500/10",
                                    desc: "Securely analyzed visual data for comprehensive yield optimization reports."
                                }
                            ].map((stat, i) => (
                                <div key={i} className="group relative p-8 bg-background rounded-3xl border border-border hover:border-primary/30 transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 flex flex-col items-center text-center">
                                    <div className={cn("mb-6 w-16 h-16 rounded-2xl flex items-center justify-center transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3", stat.bg)}>
                                        <stat.icon className={cn("h-8 w-8", stat.color)} strokeWidth={2} />
                                    </div>
                                    <div className="text-4xl font-bold mb-3 tracking-tight text-foreground font-mono">
                                        <CountingNumber value={stat.value} duration={2500} />{stat.suffix}
                                    </div>
                                    <div className="text-sm font-bold text-foreground/80 uppercase tracking-wider mb-4">{stat.label}</div>
                                    <p className="text-muted-foreground text-sm leading-relaxed">
                                        {stat.desc}
                                    </p>
                                </div>
                            ))}
                        </div>

                        {/* Milestones / Social Proof Footer */}
                        <div className="flex flex-wrap justify-center gap-8 md:gap-16 border-t border-border/50 pt-12 items-center opacity-70 grayscale hover:grayscale-0 transition-all duration-500">
                            <div className="flex items-center gap-2 font-bold text-lg"><Globe size={20} /> ISO 27001 Certified</div>
                            <div className="flex items-center gap-2 font-bold text-lg"><Shield size={20} /> GDPR Compliant</div>
                            <div className="flex items-center gap-2 font-bold text-lg"><Zap size={20} /> Carbon Neutral Ops</div>
                            <div className="flex items-center gap-2 font-bold text-lg"><Activity size={20} /> 99.9% SLA</div>
                        </div>
                    </Reveal>
                </div>
            </div>

            {/* Features Grid */}
            <section id="technology" className="py-32 relative">
                <div className="container mx-auto px-4">
                    <Reveal>
                        <div className="text-center max-w-3xl mx-auto mb-20">
                            <h2 className="text-4xl font-bold mb-6">Complete Vision Stack</h2>
                            <p className="text-xl text-muted-foreground">From photon to decision in 15 milliseconds. Our end-to-end platform handles ingestion, inference, and action.</p>
                        </div>
                    </Reveal>

                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            {
                                icon: Scan,
                                title: "Multi-Spectral Analysis",
                                desc: "Beyond RGB. We analyze Depth, IR, and Thermal data layers to detect sub-surface defects.",
                                color: "emerald"
                            },
                            {
                                icon: Cpu,
                                title: "Edge Inference",
                                desc: "Proprietary quantized models run on-device. Zero latency, works offline, enterprise secure.",
                                color: "blue"
                            },
                            {
                                icon: BarChart3,
                                title: "Real-time Metrics",
                                desc: "Live yield reporting and trend analysis. Predict maintenance needs before line stoppage.",
                                color: "purple"
                            }
                        ].map((feature, i) => (
                            <Reveal key={i} delay={i * 100}>
                                <div className="group p-8 rounded-3xl bg-card border border-border hover:border-emerald-500/50 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 h-full">
                                    <div className={`w-14 h-14 rounded-2xl bg-${feature.color}-500/10 flex items-center justify-center mb-6 text-${feature.color}-500 group-hover:scale-110 transition-transform`}>
                                        <feature.icon size={28} />
                                    </div>
                                    <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
                                    <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* Developer Section */}
            <section className="py-32 bg-muted/50 dark:bg-slate-950 text-foreground transition-colors overflow-hidden relative">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(16,185,129,0.05),transparent_50%)]" />
                <div className="container mx-auto px-4 relative z-10 grid lg:grid-cols-2 gap-20 items-center">
                    <Reveal>
                        <div>
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider mb-6">
                                <Terminal size={12} /> Developer First
                            </div>
                            <h2 className="text-4xl md:text-5xl font-bold mb-6">Built for Engineers</h2>
                            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                                Don't fight with proprietary black boxes. AVQAS allows full access to the inference loop via webhooks, WebSockets, and a robust REST API.
                            </p>

                            <div className="space-y-4">
                                {['Full TypeScript Support', 'WebSocket Real-time Feed', 'Modbus / OPC-UA Integration', 'Custom Model Upload'].map((item, i) => (
                                    <div key={i} className="flex items-center gap-3 text-muted-foreground">
                                        <CheckCircle2 size={18} className="text-primary" /> {item}
                                    </div>
                                ))}
                            </div>

                            <Link to="#" className="inline-flex items-center gap-2 mt-8 text-primary font-bold hover:gap-3 transition-all">
                                Read Documentation <ArrowRight size={18} />
                            </Link>
                        </div>
                    </Reveal>

                    <Reveal delay={200}>
                        <div className="rounded-2xl bg-card dark:bg-[#0d1117] border border-border dark:border-gray-800 shadow-2xl p-6 font-mono text-sm relative overflow-hidden group">
                            <div className="absolute top-0 right-0 p-4 opacity-50"><Box className="text-muted-foreground/20" size={48} /></div>
                            <div className="flex gap-2 mb-6 border-b border-border dark:border-gray-800 pb-4">
                                <span className="text-muted-foreground">api_client.ts</span>
                            </div>
                            <div className="space-y-2 text-foreground dark:text-gray-300">
                                <div className="flex"><span className="text-purple-600 dark:text-purple-400 mr-2">const</span> <span className="text-blue-600 dark:text-blue-400 mr-2">client</span> = <span className="text-purple-600 dark:text-purple-400 mx-2">new</span> <span className="text-amber-600 dark:text-yellow-400">AVQAS</span>({'{'})</div>
                                <div className="pl-4"><span className="text-blue-500 dark:text-blue-300">apiKey</span>: <span className="text-emerald-600 dark:text-green-400">"env_live_sk_..."</span>,</div>
                                <div className="pl-4"><span className="text-blue-500 dark:text-blue-300">region</span>: <span className="text-emerald-600 dark:text-green-400">"us-west-2"</span></div>
                                <div>{'}'});</div>
                                <br />
                                <div><span className="text-muted-foreground">// Listen for defects in real-time</span></div>
                                <div className="flex"><span className="text-blue-600 dark:text-blue-400">client</span>.<span className="text-amber-600 dark:text-yellow-400">stream</span>.<span className="text-amber-600 dark:text-yellow-400">on</span>(<span className="text-emerald-600 dark:text-green-400">"defect"</span>, (<span className="text-orange-600 dark:text-orange-400">event</span>) ={'>'} {'{'}</div>
                                <div className="pl-4"><span className="text-purple-600 dark:text-purple-400">if</span> (event.<span className="text-blue-500 dark:text-blue-300">confidence</span> {'>'} <span className="text-orange-600 dark:text-orange-400">0.99</span>) {'{'}</div>
                                <div className="pl-8"><span className="text-blue-600 dark:text-blue-400">PLC</span>.<span className="text-amber-600 dark:text-yellow-400">triggerReject</span>(event.<span className="text-blue-500 dark:text-blue-300">id</span>);</div>
                                <div className="pl-4">{'}'}</div>
                                <div>{'});'}</div>
                            </div>
                            <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-card dark:from-[#0d1117] to-transparent pointer-events-none" />
                        </div>
                    </Reveal>
                </div>
            </section>

            {/* Extravagant CTA Section */}
            <section className="py-40 relative overflow-hidden">
                <div className="absolute inset-0 bg-background">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/20 blur-[120px] rounded-full animate-blob" />
                    <div className="absolute top-1/2 right-1/4 w-[400px] h-[400px] bg-blue-500/20 blur-[100px] rounded-full animate-blob animation-delay-2000" />
                </div>

                <div className="container mx-auto px-4 relative z-10">
                    <div className="max-w-5xl mx-auto bg-card/30 backdrop-blur-xl border border-white/10 dark:border-white/5 rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden shadow-2xl">
                        {/* Decorative Grid */}
                        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20" />
                        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-blue-500/5" />

                        <Reveal>
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-bold mb-8 border border-primary/20">
                                <Zap size={16} fill="currentColor" /> Deployment Ready
                            </div>

                            <h2 className="text-5xl md:text-7xl font-bold mb-8 tracking-tighter leading-tight">
                                Start Your Visual <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-blue-500 to-purple-500 animate-text-gradient bg-[length:200%_auto]">
                                    Revolution Today
                                </span>
                            </h2>

                            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto mb-12 leading-relaxed">
                                Join the 2,000+ forward-thinking factories that have automated their quality assurance.
                            </p>

                            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                                <Link to="/signup" className="group relative px-10 py-5 bg-foreground text-background rounded-full text-lg font-bold shadow-2xl hover:scale-105 transition-all duration-300">
                                    <div className="absolute -inset-1 bg-gradient-to-r from-primary to-blue-600 rounded-full blur opacity-40 group-hover:opacity-75 transition duration-200" />
                                    <span className="relative flex items-center gap-3">
                                        Access System <ArrowRight className="group-hover:translate-x-1 transition-transform" />
                                    </span>
                                </Link>
                                <Link to="#" className="px-10 py-5 rounded-full bg-background border border-border hover:bg-muted transition-colors font-bold text-lg">
                                    Book a Demo
                                </Link>
                            </div>

                            <div className="mt-12 text-sm text-muted-foreground flex items-center justify-center gap-6">
                                <span className="flex items-center gap-2"><CheckCircle2 size={16} className="text-primary" /> SOC2 Certified</span>
                                <span className="flex items-center gap-2"><CheckCircle2 size={16} className="text-primary" /> 24/7 Support</span>
                            </div>
                        </Reveal>
                    </div>
                </div>
            </section>

            {/* Modern Footer */}
            <footer className="relative bg-background pt-24 pb-12 border-t border-border overflow-hidden">
                <NeuralBackground />
                <div className="container mx-auto px-4 relative z-10">
                    <div className="grid md:grid-cols-12 gap-12 mb-20">
                        <div className="md:col-span-5">
                            <div className="flex items-center gap-3 mb-8">
                                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 to-cyan-500 flex items-center justify-center text-white shadow-lg">
                                    <Activity size={20} />
                                </div>
                                <span className="text-2xl font-bold">AVQAS</span>
                            </div>
                            <p className="text-muted-foreground text-lg mb-8 max-w-md leading-relaxed">
                                Pioneering the future of industrial autonomy. We help factories see, think, and act with superhuman precision.
                            </p>
                            <div className="flex items-center gap-4">
                                {['twitter', 'github', 'linkedin'].map((social) => (
                                    <button key={social} className="w-10 h-10 rounded-full bg-muted flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-all duration-300">
                                        <Globe size={18} />
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="md:col-span-2">
                            <h4 className="font-bold text-foreground mb-6">Product</h4>
                            <ul className="space-y-4 text-muted-foreground">
                                {['Features', 'Integrations', 'System Status', 'Changelog', 'Docs'].map(item => (
                                    <li key={item}><a href="#" className="hover:text-primary transition-colors">{item}</a></li>
                                ))}
                            </ul>
                        </div>

                        <div className="md:col-span-2">
                            <h4 className="font-bold text-foreground mb-6">Company</h4>
                            <ul className="space-y-4 text-muted-foreground">
                                {['About Us', 'Careers', 'Blog', 'Contact', 'Partners'].map(item => (
                                    <li key={item}><a href="#" className="hover:text-primary transition-colors">{item}</a></li>
                                ))}
                            </ul>
                        </div>

                        <div className="md:col-span-3">
                            <h4 className="font-bold text-foreground mb-6">Stay Updated</h4>
                            <p className="text-muted-foreground mb-4">Get the latest on industrial AI trends.</p>
                            <div className="flex gap-2">
                                <input
                                    type="email"
                                    placeholder="Enter your email"
                                    className="bg-muted border border-border rounded-lg px-4 py-2 w-full focus:outline-none focus:ring-2 focus:ring-primary/50"
                                />
                                <button className="bg-primary text-primary-foreground px-4 py-2 rounded-lg font-bold hover:opacity-90 transition-opacity">
                                    Join
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
                        <div>© 2026 AVQAS Inc. All rights reserved.</div>
                        <div className="flex gap-8">
                            <a href="#" className="hover:text-foreground transition-colors">Privacy Policy</a>
                            <a href="#" className="hover:text-foreground transition-colors">Terms of Service</a>
                            <a href="#" className="hover:text-foreground transition-colors">Cookie Settings</a>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
}
