'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { Camera, ArrowRight, ScanFace, ShieldCheck, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAttendanceStore } from '@/store/attendance-store';
import { loadFaceApiModels } from '@/lib/face-recognition';

export default function HomePage() {
    const { loadStudents, loadTodayAttendance, setModelsLoaded } = useAttendanceStore();
    const containerRef = useRef<HTMLDivElement>(null);

    // Mouse move effect for 3D tilt
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const handleMouseMove = (e: React.MouseEvent) => {
        const { clientX, clientY } = e;
        const { innerWidth, innerHeight } = window;
        const x = (clientX / innerWidth - 0.5) * 15;
        const y = (clientY / innerHeight - 0.5) * 15;
        setMousePosition({ x, y });
    };

    useEffect(() => {
        loadStudents();
        loadTodayAttendance();
        loadFaceApiModels()
            .then(() => setModelsLoaded(true))
            .catch((err) => console.error('Failed to load models:', err));
    }, [loadStudents, loadTodayAttendance, setModelsLoaded]);

    return (
        <div
            className="min-h-screen overflow-hidden bg-transparent perspective-2000"
            onMouseMove={handleMouseMove}
            ref={containerRef}
        >
            {/* Hero Section */}
            <section className="relative min-h-screen flex flex-col items-center justify-center pt-32 pb-20 px-4 md:px-6">

                {/* Holographic Light Beams */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1px] h-[50vh] bg-gradient-to-b from-indigo-500/0 via-indigo-500/20 to-indigo-500/0 blur-sm" />
                <div className="absolute top-[20%] left-[20%] w-[300px] h-[300px] bg-indigo-600/10 rounded-full blur-[100px] -z-10 animate-pulse-slow" />
                <div className="absolute bottom-[20%] right-[20%] w-[300px] h-[300px] bg-purple-600/10 rounded-full blur-[100px] -z-10" />

                <div className="container mx-auto relative z-10 max-w-6xl">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">

                        {/* Text Content - Floating with no containers */}
                        <div className="text-center lg:text-left order-2 lg:order-1 relative">

                            {/* Decorative Line */}
                            <div className="absolute -left-8 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-indigo-500/30 to-transparent hidden lg:block" />

                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.6 }}
                                className="inline-flex items-center gap-3 mb-8"
                            >
                                <span className="flex h-2 w-2 relative">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
                                </span>
                                <span className="text-indigo-400 text-xs font-mono tracking-[0.2em] uppercase">System v2.0 Online</span>
                            </motion.div>

                            <motion.h1
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 0.1 }}
                                className="text-6xl md:text-8xl font-bold tracking-tighter mb-8 leading-[0.9]"
                            >
                                <span className="block text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.1)]">Seamless</span>
                                <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 animate-gradient-x drop-shadow-[0_0_20px_rgba(99,102,241,0.3)]">Face ID</span>
                            </motion.h1>

                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 0.2 }}
                                className="text-xl md:text-xl text-zinc-400 mb-12 max-w-lg mx-auto lg:mx-0 leading-relaxed font-light"
                            >
                                Next-generation biometric attendance.
                                <span className="text-white font-medium"> 99.9% precision</span> with zero physical contact.
                            </motion.p>

                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 0.3 }}
                                className="flex flex-col sm:flex-row gap-8 justify-center lg:justify-start items-center"
                            >
                                <Link href="/register" className="group">
                                    <div className="relative">
                                        <div className="absolute inset-0 bg-indigo-600 blur-lg opacity-40 group-hover:opacity-60 transition-opacity duration-300" />
                                        <Button
                                            size="lg"
                                            className="relative bg-black border border-indigo-500 text-indigo-400 hover:bg-indigo-950/30 px-8 h-12 text-base font-mono uppercase tracking-widest rounded-none md:skew-x-[-10deg] transition-all"
                                        >
                                            <span className="md:skew-x-[10deg] flex items-center gap-2">
                                                Register
                                                <ArrowRight className="w-4 h-4" />
                                            </span>
                                        </Button>
                                    </div>
                                </Link>
                                <Link href="/attendance" className="group">
                                    <span className="text-zinc-500 group-hover:text-white transition-colors text-sm font-mono uppercase tracking-widest flex items-center gap-2 cursor-pointer">
                                        <ScanFace className="w-4 h-4" />
                                        Launch Scanner
                                        <div className="h-[1px] w-8 bg-zinc-700 group-hover:bg-white transition-colors" />
                                    </span>
                                </Link>
                            </motion.div>
                        </div>

                        {/* Holographic Projection Mockup */}
                        <div className="order-1 lg:order-2 flex justify-center perspective-1000">
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{
                                    opacity: 1,
                                    rotateX: -mousePosition.y,
                                    rotateY: mousePosition.x,
                                }}
                                transition={{
                                    type: "spring",
                                    stiffness: 40,
                                    damping: 20,
                                }}
                                className="relative w-full max-w-[500px] aspect-square flex items-center justify-center"
                            >
                                {/* Central Hologram Orb */}
                                <div className="absolute w-64 h-64 rounded-full border border-indigo-500/20 animate-[spin_10s_linear_infinite]" />
                                <div className="absolute w-72 h-72 rounded-full border border-purple-500/10 border-dashed animate-[spin_15s_linear_infinite_reverse]" />

                                <div className="relative w-full h-full bg-gradient-to-t from-transparent via-indigo-500/5 to-transparent flex items-center justify-center">
                                    {/* Scan Lines */}
                                    <div className="absolute inset-0 bg-[linear-gradient(rgba(18,18,18,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] z-20 bg-[length:100%_4px,3px_100%] pointer-events-none opacity-20" />

                                    {/* Floating Badges - No Backgrounds, just glowing text/icons */}
                                    <motion.div
                                        className="absolute top-10 right-0 flex items-center gap-3"
                                        animate={{ y: [0, -15, 0] }}
                                        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                                    >
                                        <div className="text-right">
                                            <div className="text-xs font-mono text-indigo-400">LATENCY</div>
                                            <div className="text-2xl font-bold text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]">0.ms</div>
                                        </div>
                                        <Zap className="w-8 h-8 text-indigo-400 drop-shadow-[0_0_10px_rgba(99,102,241,0.8)]" />
                                    </motion.div>

                                    <motion.div
                                        className="absolute bottom-20 left-0 flex items-center gap-3"
                                        animate={{ y: [0, 15, 0] }}
                                        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                                    >
                                        <ShieldCheck className="w-8 h-8 text-green-400 drop-shadow-[0_0_10px_rgba(74,222,128,0.8)]" />
                                        <div className="text-left">
                                            <div className="text-xs font-mono text-green-400">SECURITY</div>
                                            <div className="text-xl font-bold text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]">AES-256</div>
                                        </div>
                                    </motion.div>

                                    {/* Center Face Graphic */}
                                    <div className="relative z-10 w-40 h-40">
                                        <ScanFace className="w-full h-full text-white/80 drop-shadow-[0_0_30px_rgba(99,102,241,0.6)]" />
                                        <div className="absolute inset-0 bg-indigo-500/20 blur-xl animate-pulse" />
                                    </div>
                                </div>

                            </motion.div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
