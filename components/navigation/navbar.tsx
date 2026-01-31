'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Camera, Users, ClipboardList, BarChart3, UserPlus } from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { useState } from 'react';

const navItems = [
    { href: '/', label: 'Home', icon: BarChart3 },
    { href: '/register', label: 'Register', icon: UserPlus },
    { href: '/attendance', label: 'Attendance', icon: Camera },
    { href: '/reports', label: 'Reports', icon: ClipboardList },
    { href: '/students', label: 'Students', icon: Users },
];

export function Navbar() {
    const pathname = usePathname();
    const [hoveredPath, setHoveredPath] = useState<string | null>(null);

    return (
        <div className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-8 px-4 pointer-events-none">
            <motion.nav
                initial={{ y: -100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                // Removed background, border, and shadow for holographic floating look
                className="pointer-events-auto flex items-center gap-2 px-2 py-1.5"
            >
                {/* Logo - Floating Glowing Icon */}
                <Link
                    href="/"
                    className="flex items-center justify-center w-10 h-10 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 shadow-[0_0_15px_rgba(99,102,241,0.3)] hover:shadow-[0_0_25px_rgba(99,102,241,0.6)] mr-4 hover:scale-110 transition-all duration-300"
                >
                    <Camera className="w-5 h-5" />
                </Link>

                {/* Nav Items - Floating Text */}
                <div className="flex items-center gap-1">
                    {navItems.map((item) => {
                        const Icon = item.icon;
                        const isActive = pathname === item.href;
                        const isHovered = hoveredPath === item.href;

                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                onMouseEnter={() => setHoveredPath(item.href)}
                                onMouseLeave={() => setHoveredPath(null)}
                                className={cn(
                                    'relative flex items-center gap-2 px-5 py-2.5 text-sm font-medium transition-colors duration-300',
                                    isActive ? 'text-white' : 'text-zinc-500 hover:text-zinc-300'
                                )}
                            >
                                {/* Active Indicator - Glowing Underline Dot */}
                                {isActive && (
                                    <motion.div
                                        layoutId="navbar-indicator"
                                        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-indigo-500 shadow-[0_0_10px_#6366f1]"
                                        transition={{
                                            type: 'spring',
                                            bounce: 0.2,
                                            duration: 0.6
                                        }}
                                    />
                                )}

                                {/* Hover Effect - Subtle Glow Text */}
                                {isHovered && !isActive && (
                                    <motion.div
                                        layoutId="navbar-hover"
                                        className="absolute inset-0 bg-white/5 rounded-full blur-md -z-10"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        transition={{ duration: 0.2 }}
                                    />
                                )}

                                <span className="relative z-10 flex items-center gap-2">
                                    <Icon className={cn("w-4 h-4 transition-all duration-300", isActive && "text-indigo-400 drop-shadow-[0_0_8px_rgba(99,102,241,0.5)]")} />
                                    <span className={cn("hidden sm:inline tracking-wide", isActive && "text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]")}>{item.label}</span>
                                </span>
                            </Link>
                        );
                    })}
                </div>
            </motion.nav>
        </div>
    );
}
