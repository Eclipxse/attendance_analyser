'use client';

import React, { useRef, useEffect } from 'react';

interface GravityBackgroundProps {
    color?: string;
    particleCount?: number;
}

export const GravityBackground: React.FC<GravityBackgroundProps> = ({
    color = '#cd62fe', // Default purple from user request
    particleCount = 100,
}) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let particles: Particle[] = [];
        let animationFrameId: number;

        const resizeCanvas = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            initParticles();
        };

        class Particle {
            x: number;
            y: number;
            size: number;
            speedY: number;
            speedX: number;
            opacity: number;

            constructor() {
                this.x = Math.random() * canvas!.width;
                this.y = Math.random() * canvas!.height;
                this.size = Math.random() * 4 + 1; // Random size 1-5px
                this.speedY = -(Math.random() * 0.5 + 0.1); // Upward movement
                this.speedX = Math.random() * 0.2 - 0.1; // Slight horizontal drift
                this.opacity = Math.random() * 0.5 + 0.1;
            }

            update() {
                this.y += this.speedY;
                this.x += this.speedX;

                // Reset if moves off screen
                if (this.y < -this.size) {
                    this.y = canvas!.height + this.size;
                    this.x = Math.random() * canvas!.width;
                }
                if (this.x > canvas!.width + this.size) {
                    this.x = -this.size;
                }
                if (this.x < -this.size) {
                    this.x = canvas!.width + this.size;
                }
            }

            draw() {
                if (!ctx) return;
                ctx.fillStyle = color; // Use dynamic color
                ctx.globalAlpha = this.opacity;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();
                ctx.globalAlpha = 1;
            }
        }

        const initParticles = () => {
            particles = [];
            for (let i = 0; i < particleCount; i++) {
                particles.push(new Particle());
            }
        };

        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            particles.forEach((particle) => {
                particle.update();
                particle.draw();
            });

            animationFrameId = requestAnimationFrame(animate);
        };

        window.addEventListener('resize', resizeCanvas);
        resizeCanvas();
        animate();

        return () => {
            window.removeEventListener('resize', resizeCanvas);
            cancelAnimationFrame(animationFrameId);
        };
    }, [color, particleCount]);

    return (
        <canvas
            ref={canvasRef}
            className="fixed inset-0 pointer-events-none -z-10 bg-transparent"
            style={{ opacity: 0.6 }} // Adjust overall visibility
        />
    );
};
