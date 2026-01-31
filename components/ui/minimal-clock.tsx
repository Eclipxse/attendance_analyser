'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export function MinimalClock() {
    const [time, setTime] = useState<Date | null>(null);

    useEffect(() => {
        setTime(new Date());
        const timer = setInterval(() => {
            setTime(new Date());
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    if (!time) return null;

    return (
        <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="fixed top-6 left-6 z-50 flex flex-col items-start gap-0.5 mix-blend-difference"
        >
            <div className="font-mono text-4xl font-light tracking-tighter text-white/50 tabular-nums leading-none hover:text-white/80 transition-colors cursor-default select-none">
                {time.toLocaleTimeString('en-US', {
                    hour12: true,
                    hour: '2-digit',
                    minute: '2-digit',
                })}
            </div>
            <div className="font-mono text-xs text-white/30 tracking-widest pl-1 uppercase">
                {time.toLocaleDateString('en-US', {
                    weekday: 'short',
                    month: 'short',
                    day: 'numeric'
                })}
            </div>
        </motion.div>
    );
}
