'use client';

import { useEffect } from 'react';
import { Trash2, User, Search, Hash, Layers } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAttendanceStore } from '@/store/attendance-store';

export default function StudentsPage() {
    const { students, loadStudents, deleteStudent } = useAttendanceStore();

    useEffect(() => {
        loadStudents();
    }, [loadStudents]);

    const handleDelete = (id: string, name: string) => {
        if (confirm(`Delete ${name}?`)) {
            deleteStudent(id);
            loadStudents();
        }
    };

    return (
        <div className="min-h-screen pt-32 pb-12 px-6 relative overflow-hidden">
            {/* Tech Background */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

            <div className="max-w-7xl mx-auto">
                <div className="mb-12 border-b border-white/10 pb-6 flex items-end justify-between">
                    <div>
                        <h1 className="text-5xl font-bold text-white tracking-tighter mb-2">
                            DATABASE
                        </h1>
                        <p className="text-indigo-400 font-mono text-xs tracking-widest uppercase">
                            // REGISTERED ENTITIES: {students.length}
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
                    <AnimatePresence>
                        {students.length === 0 ? (
                            <div className="col-span-full py-20 text-center border border-dashed border-white/10 rounded-xl">
                                <p className="text-zinc-500 font-mono text-sm">NO DATA ENTRIES FOUND</p>
                            </div>
                        ) : (
                            students.map((student, index) => (
                                <motion.div
                                    key={student.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.3, delay: index * 0.05 }}
                                    className="group relative"
                                >
                                    {/* Image - Floating with corner markers */}
                                    <div className="relative aspect-square mb-4 bg-black/50 overflow-hidden">
                                        {/* Corners */}
                                        <div className="absolute top-0 left-0 w-4 h-4 border-t border-l border-white/30 group-hover:border-indigo-500 transition-colors" />
                                        <div className="absolute top-0 right-0 w-4 h-4 border-t border-r border-white/30 group-hover:border-indigo-500 transition-colors" />
                                        <div className="absolute bottom-0 left-0 w-4 h-4 border-b border-l border-white/30 group-hover:border-indigo-500 transition-colors" />
                                        <div className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-white/30 group-hover:border-indigo-500 transition-colors" />

                                        {student.photo ? (
                                            <img
                                                src={student.photo}
                                                alt={student.name}
                                                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 opacity-80 group-hover:opacity-100"
                                            />
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center">
                                                <User className="w-12 h-12 text-zinc-700" />
                                            </div>
                                        )}

                                        {/* Scan overlay */}
                                        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0)_50%,rgba(0,0,0,0.2)_50%)] bg-[size:100%_4px] pointer-events-none opacity-50" />
                                    </div>

                                    {/* Info - Minimal Text */}
                                    <div>
                                        <h3 className="text-lg font-bold text-white mb-1 group-hover:text-indigo-400 transition-colors tracking-tight">{student.name}</h3>

                                        <div className="flex flex-col gap-1 mb-4">
                                            <div className="flex items-center gap-2 text-xs font-mono text-zinc-500">
                                                <Hash className="w-3 h-3" />
                                                {student.studentId}
                                            </div>
                                            <div className="flex items-center gap-2 text-xs font-mono text-zinc-500">
                                                <Layers className="w-3 h-3" />
                                                {student.class}
                                            </div>
                                        </div>

                                        <button
                                            onClick={() => handleDelete(student.id, student.name)}
                                            className="text-xs font-mono text-red-500 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-2 uppercase"
                                        >
                                            [REMOVE ENTRY]
                                        </button>
                                    </div>
                                </motion.div>
                            ))
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
}
