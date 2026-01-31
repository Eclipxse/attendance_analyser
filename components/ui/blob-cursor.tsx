'use client';

import { useEffect, useRef } from 'react';

interface BlobCursorProps {
    fillColor?: string;
}

export const BlobCursor: React.FC<BlobCursorProps> = ({ fillColor = '#e85ee3' }) => {
    // Use a ref to store the cursor position
    const cursorRef = useRef<HTMLDivElement>(null);
    const cursorTrailerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            if (cursorRef.current) {
                cursorRef.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
            }
            if (cursorTrailerRef.current) {
                // Add a slight delay for the trailer
                requestAnimationFrame(() => {
                    if (cursorTrailerRef.current)
                        cursorTrailerRef.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
                });
            }
        };

        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    return (
        <>
            {/* SVG Filter for the "Gooey" effect */}
            <svg className="hidden">
                <defs>
                    <filter id="goo">
                        <feGaussianBlur in="SourceGraphic" stdDeviation="15" result="blur" />
                        <feColorMatrix
                            in="blur"
                            mode="matrix"
                            values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 30 -10"
                            result="goo"
                        />
                        <feComposite in="SourceGraphic" in2="goo" operator="atop" />
                    </filter>
                </defs>
            </svg>

            {/* Cursor Elements container with filter */}
            <div
                className="fixed inset-0 pointer-events-none z-[9999] overflow-hidden"
                style={{ filter: "url('#goo')" }}
            >
                {/* Main Cursor */}
                <div
                    ref={cursorRef}
                    className="absolute top-0 left-0 w-8 h-8 rounded-full -translate-x-1/2 -translate-y-1/2 will-change-transform"
                    style={{ backgroundColor: fillColor }}
                />

                {/* Trailing Blob (slightly larger) */}
                <div
                    ref={cursorTrailerRef}
                    className="absolute top-0 left-0 w-12 h-12 rounded-full -translate-x-1/2 -translate-y-1/2 transition-transform duration-300 ease-out will-change-transform opacity-80"
                    style={{ backgroundColor: fillColor }}
                />
            </div>
        </>
    );
};
