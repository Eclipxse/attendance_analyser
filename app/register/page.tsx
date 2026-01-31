'use client';

import { useState, useRef, useCallback, useEffect } from 'react';
import Webcam from 'react-webcam';
import { Camera, Check, X, UserPlus, Sparkles, Scan, Fingerprint } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useAttendanceStore } from '@/store/attendance-store';
import { detectSingleFace, captureImageFromVideo, loadFaceApiModels } from '@/lib/face-recognition';
import { Student } from '@/types/student';

export default function RegisterPage() {
    const [name, setName] = useState('');
    const [studentId, setStudentId] = useState('');
    const [studentClass, setStudentClass] = useState('');
    const [capturing, setCapturing] = useState(false);
    const [captured, setCaptured] = useState(false);
    const [faceDescriptor, setFaceDescriptor] = useState<number[] | null>(null);
    const [photo, setPhoto] = useState('');
    const [error, setError] = useState('');

    const webcamRef = useRef<Webcam>(null);
    const { addStudent, modelsLoaded, setModelsLoaded } = useAttendanceStore();

    useEffect(() => {
        if (!modelsLoaded) {
            loadFaceApiModels()
                .then(() => setModelsLoaded(true))
                .catch((err) => {
                    console.error('Failed to load models:', err);
                    setError('Failed to load AI models. Please refresh the page.');
                });
        }
    }, [modelsLoaded, setModelsLoaded]);

    const handleCapture = useCallback(async () => {
        if (!webcamRef.current || !modelsLoaded) return;

        setCapturing(true);
        setError('');

        try {
            const video = webcamRef.current.video;
            if (!video) throw new Error('Video not ready');

            const detection = await detectSingleFace(video);

            if (!detection) {
                setError('No face detected. Please face the camera clearly.');
                setCapturing(false);
                return;
            }

            const descriptor = Array.from(detection.descriptor);
            const photoData = captureImageFromVideo(video);

            setFaceDescriptor(descriptor);
            setPhoto(photoData);
            setCaptured(true);
            setCapturing(false);
        } catch (err) {
            setError('Error capturing face. Please try again.');
            setCapturing(false);
        }
    }, [modelsLoaded]);

    const handleRegister = () => {
        if (!name || !studentId || !studentClass || !faceDescriptor) {
            setError('Please fill all fields and capture your face');
            return;
        }

        const newStudent: Student = {
            id: `student-${Date.now()}`,
            name,
            studentId,
            class: studentClass,
            faceDescriptor,
            photo,
            registeredAt: new Date().toISOString(),
        };

        addStudent(newStudent);

        setName('');
        setStudentId('');
        setStudentClass('');
        setFaceDescriptor(null);
        setPhoto('');
        setCaptured(false);
        setError('');

        alert('Student registered successfully!');
    };

    const handleRetake = () => {
        setCaptured(false);
        setPhoto('');
        setFaceDescriptor(null);
    };

    return (
        <div className="min-h-screen pt-32 pb-12 px-4 relative overflow-hidden">
            {/* Tech Grid Background (Faint) */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

            <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">

                {/* Visual Section - Floating Hologram Preview */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                    className="relative order-2 lg:order-1"
                >
                    <div className="relative">
                        {/* Hologram Corners */}
                        <div className="absolute -top-4 -left-4 w-8 h-8 border-t border-l border-indigo-500/50" />
                        <div className="absolute -top-4 -right-4 w-8 h-8 border-t border-r border-indigo-500/50" />
                        <div className="absolute -bottom-4 -left-4 w-8 h-8 border-b border-l border-indigo-500/50" />
                        <div className="absolute -bottom-4 -right-4 w-8 h-8 border-b border-r border-indigo-500/50" />

                        <div className="relative aspect-video bg-black/40 border border-indigo-500/20 backdrop-blur-sm overflow-hidden shadow-[0_0_30px_rgba(99,102,241,0.1)]">
                            {captured && photo ? (
                                <img src={photo} alt="Captured" className="w-full h-full object-cover opacity-80" />
                            ) : (
                                <Webcam
                                    ref={webcamRef}
                                    audio={false}
                                    screenshotFormat="image/jpeg"
                                    videoConstraints={{
                                        width: 1280,
                                        height: 720,
                                        facingMode: 'user',
                                    }}
                                    className="w-full h-full object-cover opacity-90 grayscale-[30%] contrast-125"
                                />
                            )}

                            {/* Scanning Overlay - High Tech */}
                            <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(18,18,18,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] z-20 bg-[length:100%_4px,3px_100%] opacity-20" />
                            {!captured && (
                                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 border border-white/30 rounded-full animate-pulse">
                                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1px] h-full bg-indigo-500/50 animate-[spin_4s_linear_infinite]" />
                                </div>
                            )}
                        </div>

                        {/* Floating Action Button */}
                        <div className="absolute -bottom-6 left-1/2 -translate-x-1/2">
                            {!captured ? (
                                <Button
                                    onClick={handleCapture}
                                    disabled={capturing || !modelsLoaded}
                                    className="bg-black hover:bg-indigo-950 border border-indigo-500 text-indigo-400 min-w-[180px] h-12 skew-x-[-10deg] shadow-[0_0_15px_rgba(99,102,241,0.3)] hover:shadow-[0_0_25px_rgba(99,102,241,0.5)] transition-all"
                                >
                                    <span className="skew-x-[10deg] flex items-center gap-2 font-mono uppercase tracking-widest text-xs">
                                        {capturing ? 'INITIALIZING...' : 'INITIATE SCAN'}
                                    </span>
                                </Button>
                            ) : (
                                <Button
                                    onClick={handleRetake}
                                    className="bg-black hover:bg-zinc-900 border border-zinc-700 text-zinc-400 min-w-[180px] h-12 skew-x-[-10deg] transition-all"
                                >
                                    <span className="skew-x-[10deg] flex items-center gap-2 font-mono uppercase tracking-widest text-xs">
                                        RESET STREAM
                                    </span>
                                </Button>
                            )}
                        </div>
                    </div>
                </motion.div>

                {/* Form Section - Floating Inputs */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="relative order-1 lg:order-2 pl-0 lg:pl-10 lg:border-l border-white/5"
                >
                    <div className="mb-12">
                        <div className="flex items-center gap-3 text-indigo-500 mb-2">
                            <Fingerprint className="w-5 h-5" />
                            <span className="text-xs font-mono uppercase tracking-[0.2em]">Registration Protocol</span>
                        </div>
                        <h1 className="text-4xl lg:text-5xl font-bold text-white mb-2 tracking-tight">
                            Identity Entry
                        </h1>
                    </div>

                    {error && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="mb-8 text-red-400 font-mono text-xs border-l-2 border-red-500 pl-4"
                        >
                            ERROR: {error}
                        </motion.div>
                    )}

                    <div className="space-y-10">
                        <div className="group">
                            <label className="block text-xs font-mono text-zinc-500 mb-2 group-focus-within:text-indigo-400 transition-colors">FULL_NAME</label>
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="w-full bg-transparent border-b border-zinc-800 py-3 text-xl text-white placeholder-zinc-800 focus:outline-none focus:border-indigo-500 transition-all font-light"
                                placeholder="ENTER NAME"
                            />
                        </div>

                        <div className="group">
                            <label className="block text-xs font-mono text-zinc-500 mb-2 group-focus-within:text-indigo-400 transition-colors">ID_REFERENCE</label>
                            <input
                                type="text"
                                value={studentId}
                                onChange={(e) => setStudentId(e.target.value)}
                                className="w-full bg-transparent border-b border-zinc-800 py-3 text-xl text-white placeholder-zinc-800 focus:outline-none focus:border-indigo-500 transition-all font-light"
                                placeholder="ENTER ID"
                            />
                        </div>

                        <div className="group">
                            <label className="block text-xs font-mono text-zinc-500 mb-2 group-focus-within:text-indigo-400 transition-colors">CLASS_GRANT</label>
                            <input
                                type="text"
                                value={studentClass}
                                onChange={(e) => setStudentClass(e.target.value)}
                                className="w-full bg-transparent border-b border-zinc-800 py-3 text-xl text-white placeholder-zinc-800 focus:outline-none focus:border-indigo-500 transition-all font-light"
                                placeholder="ENTER CLASS"
                            />
                        </div>

                        <div className="pt-8">
                            <Button
                                onClick={handleRegister}
                                className="w-full bg-indigo-600 hover:bg-indigo-500 text-white h-14 rounded-none skew-x-[-10deg] shadow-[0_0_30px_rgba(99,102,241,0.4)] hover:shadow-[0_0_50px_rgba(99,102,241,0.6)] transition-all group"
                            >
                                <span className="skew-x-[10deg] flex items-center justify-center gap-2 font-mono uppercase tracking-widest text-sm">
                                    <Scan className="w-4 h-4 group-hover:animate-ping" />
                                    Confirm Identity
                                </span>
                            </Button>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
