'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import Webcam from 'react-webcam';
import { Camera, CheckCircle, AlertCircle, Scan, Maximize2, Radio } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAttendanceStore } from '@/store/attendance-store';
import { detectAllFaces, matchFace, loadFaceApiModels } from '@/lib/face-recognition';
import { format } from 'date-fns';

export default function AttendancePage() {
    const webcamRef = useRef<Webcam>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [isProcessing, setIsProcessing] = useState(false);
    const [lastRecognized, setLastRecognized] = useState<string>('');

    const { students, todayAttendance, modelsLoaded, loadStudents, loadTodayAttendance, markAttendance, setModelsLoaded } =
        useAttendanceStore();

    useEffect(() => {
        loadStudents();
        loadTodayAttendance();

        // Load face-api models
        if (!modelsLoaded) {
            loadFaceApiModels()
                .then(() => setModelsLoaded(true))
                .catch((err) => console.error('Failed to load models:', err));
        }
    }, [modelsLoaded, setModelsLoaded]);

    // Real-time face detection loop
    useEffect(() => {
        if (!modelsLoaded || students.length === 0) return;

        let animationFrameId: number;
        let lastCheckTime = 0;
        const CHECK_INTERVAL = 1000; // Check every 1 second

        // Setup simplified tracking
        const detectFaces = async (currentTime: number) => {
            // ... logic same as before but keeping loop separate for clarity ...
            // Reusing the same tracking logic for performance
            if (currentTime - lastCheckTime < CHECK_INTERVAL) {
                animationFrameId = requestAnimationFrame(detectFaces);
                return;
            }

            lastCheckTime = currentTime;

            if (webcamRef.current?.video && canvasRef.current) {
                const video = webcamRef.current.video;
                const canvas = canvasRef.current;

                if (video.readyState === 4) {
                    try {
                        setIsProcessing(true);
                        const detections = await detectAllFaces(video);
                        const ctx = canvas.getContext('2d');
                        if (ctx) {
                            canvas.width = video.videoWidth;
                            canvas.height = video.videoHeight;
                            ctx.clearRect(0, 0, canvas.width, canvas.height);

                            for (const detection of detections) {
                                const match = matchFace(detection.descriptor, students, 0.6);
                                const box = detection.detection.box;

                                // NEW: Low-opacity full fill for target lock feeling
                                ctx.fillStyle = match ? 'rgba(16, 185, 129, 0.1)' : 'rgba(99, 102, 241, 0.1)';
                                ctx.fillRect(box.x, box.y, box.width, box.height);

                                // Bracket Corners Only (HUD Style)
                                const lineLen = 20;
                                ctx.strokeStyle = match ? '#10b981' : '#6366f1';
                                ctx.lineWidth = 2;

                                // Top Left
                                ctx.beginPath(); ctx.moveTo(box.x, box.y + lineLen); ctx.lineTo(box.x, box.y); ctx.lineTo(box.x + lineLen, box.y); ctx.stroke();
                                // Top Right
                                ctx.beginPath(); ctx.moveTo(box.x + box.width - lineLen, box.y); ctx.lineTo(box.x + box.width, box.y); ctx.lineTo(box.x + box.width, box.y + lineLen); ctx.stroke();
                                // Bottom Left
                                ctx.beginPath(); ctx.moveTo(box.x, box.y + box.height - lineLen); ctx.lineTo(box.x, box.y + box.height); ctx.lineTo(box.x + lineLen, box.y + box.height); ctx.stroke();
                                // Bottom Right
                                ctx.beginPath(); ctx.moveTo(box.x + box.width - lineLen, box.y + box.height); ctx.lineTo(box.x + box.width, box.y + box.height); ctx.lineTo(box.x + box.width, box.y + box.height - lineLen); ctx.stroke();

                                if (match) {
                                    // Tracking Line
                                    ctx.beginPath();
                                    ctx.moveTo(box.x + box.width / 2, box.y);
                                    ctx.lineTo(box.x + box.width / 2, box.y - 20);
                                    ctx.stroke();

                                    // Floating Label above
                                    ctx.fillStyle = '#10b981';
                                    ctx.font = '14px Consolas';
                                    ctx.fillText(`TARGET: ${match.student.name.toUpperCase()}`, box.x, box.y - 25);

                                    // Mark attendance
                                    const today = format(new Date(), 'yyyy-MM-dd');
                                    const alreadyMarked = todayAttendance.some((r) => r.studentId === match.student.id);
                                    if (!alreadyMarked) {
                                        markAttendance(match.student.id, match.student.name);
                                        setLastRecognized(match.student.name);
                                        setTimeout(() => setLastRecognized(''), 4000);
                                    }
                                }
                            }
                        }
                        setIsProcessing(false);
                    } catch (error) {
                        setIsProcessing(false);
                    }
                }
            }
            animationFrameId = requestAnimationFrame(detectFaces);
        };
        animationFrameId = requestAnimationFrame(detectFaces);
        return () => { if (animationFrameId) cancelAnimationFrame(animationFrameId); };
    }, [modelsLoaded, students, todayAttendance, markAttendance]);

    return (
        <div className="min-h-screen pt-24 pb-12 px-4 relative overflow-hidden flex flex-col items-center justify-center">

            <div className="w-full max-w-5xl relative">
                {/* Header HUD Elements */}
                <div className="flex justify-between items-end mb-4 px-4 border-b border-white/10 pb-2">
                    <div>
                        <div className="text-xs font-mono text-indigo-500 mb-1">SYSTEM_STATUS</div>
                        <div className="text-xl text-white font-bold tracking-tight">ACTIVE SURVEILLANCE</div>
                    </div>
                    <div className="flex gap-4 text-xs font-mono text-zinc-500">
                        <div>CAM_01: ONLINE</div>
                        <div className={`${isProcessing ? 'text-green-500' : 'text-zinc-500'}`}>AI_CORE: {isProcessing ? 'PROCESSING' : 'IDLE'}</div>
                    </div>
                </div>

                {/* Main Viewport */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="relative w-full aspect-video bg-black/80 border-x border-white/10 overflow-hidden"
                >
                    {/* Scan Lines Overlay */}
                    <div className="absolute inset-0 z-20 pointer-events-none bg-[linear-gradient(rgba(18,18,18,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_4px,3px_100%] opacity-30" />

                    {/* Corner Reticles */}
                    <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-white/30 z-20" />
                    <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-white/30 z-20" />
                    <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-white/30 z-20" />
                    <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-white/30 z-20" />

                    {/* Center Crosshair */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 border border-white/10 rounded-full z-20 flex items-center justify-center">
                        <div className="w-1 h-1 bg-indigo-500 rounded-full" />
                    </div>

                    <Webcam
                        ref={webcamRef}
                        audio={false}
                        className="w-full h-full object-cover opacity-80"
                    />
                    <canvas
                        ref={canvasRef}
                        className="absolute inset-0 w-full h-full z-10 pointer-events-none"
                    />
                </motion.div>

                {/* Footer HUD Elements */}
                <div className="flex justify-between items-start mt-4 px-4 border-t border-white/10 pt-2">
                    <div className="text-xs font-mono text-zinc-600">
                        LAT: 34.0522 N <br />
                        LON: 118.2437 W
                    </div>
                    <div className="flex items-center gap-2">
                        <Radio className="w-4 h-4 text-red-500 animate-pulse" />
                        <span className="text-xs font-mono text-red-500">LIVE FEED</span>
                    </div>
                </div>

                {/* Recognition Pop-up - Minimalist Toast */}
                <AnimatePresence>
                    {lastRecognized && (
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 50 }}
                            className="absolute top-20 right-10 z-50 bg-black/90 border-l-4 border-green-500 pl-4 py-2 pr-8 shadow-[0_0_30px_rgba(16,185,129,0.2)]"
                        >
                            <div className="text-xs font-mono text-green-500 mb-1">MATCH CONFIRMED</div>
                            <div className="text-xl font-bold text-white tracking-widest uppercase">{lastRecognized}</div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}
