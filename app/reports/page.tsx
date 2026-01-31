'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Download, Calendar, Trash2, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { attendanceStorage } from '@/lib/storage';
import { AttendanceRecord } from '@/types/student';
import { format } from 'date-fns';

export default function ReportsPage() {
    const [records, setRecords] = useState<AttendanceRecord[]>([]);
    const [startDate, setStartDate] = useState(format(new Date(), 'yyyy-MM-dd'));
    const [endDate, setEndDate] = useState(format(new Date(), 'yyyy-MM-dd'));

    useEffect(() => {
        loadRecords();
    }, [startDate, endDate]);

    const loadRecords = () => {
        const data = attendanceStorage.getByDateRange(startDate, endDate);
        setRecords(data);
    };

    const handleDelete = (id: string, name: string) => {
        if (confirm(`Delete attendance record for ${name}?`)) {
            attendanceStorage.delete(id);
            loadRecords();
        }
    };

    const exportToCSV = () => {
        const headers = ['Student Name', 'Date', 'Time', 'Status'];
        const rows = records.map((r) => [r.studentName, r.date, r.time, r.status]);
        const csvContent = 'data:text/csv;charset=utf-8,' + [headers, ...rows].map((row) => row.join(',')).join('\n');
        const link = document.createElement('a');
        link.href = encodeURI(csvContent);
        link.download = `attendance_${startDate}_to_${endDate}.csv`;
        link.click();
    };

    return (
        <div className="min-h-screen pt-32 pb-12 px-6 relative overflow-hidden text-zinc-300 font-mono text-sm">
            {/* Tech Background */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12 border-b border-white/10 pb-6 gap-6">
                    <div>
                        <h1 className="text-4xl font-sans font-bold text-white tracking-widest uppercase mb-1">
                            System Logs
                        </h1>
                        <p className="text-indigo-500 text-xs">
                            // ACCESSING ARCHIVES...
                        </p>
                    </div>

                    <div className="flex items-end gap-6">
                        <div className="flex flex-col gap-1">
                            <label className="text-[10px] text-zinc-500">RANGE_START</label>
                            <input
                                type="date"
                                value={startDate}
                                onChange={(e) => setStartDate(e.target.value)}
                                className="bg-transparent border-b border-zinc-700 text-white focus:border-indigo-500 outline-none pb-1 font-mono"
                            />
                        </div>
                        <div className="flex flex-col gap-1">
                            <label className="text-[10px] text-zinc-500">RANGE_END</label>
                            <input
                                type="date"
                                value={endDate}
                                onChange={(e) => setEndDate(e.target.value)}
                                className="bg-transparent border-b border-zinc-700 text-white focus:border-indigo-500 outline-none pb-1 font-mono"
                            />
                        </div>
                        <Button
                            onClick={exportToCSV}
                            disabled={records.length === 0}
                            className="bg-indigo-600 hover:bg-indigo-500 text-white h-10 px-4 rounded-none skew-x-[-10deg] ml-4 transition-all"
                        >
                            <span className="skew-x-[10deg] flex items-center gap-2 text-xs">
                                EXPORT_DATA <Download className="w-3 h-3" />
                            </span>
                        </Button>
                    </div>
                </div>

                {/* Data Table */}
                <div className="w-full">
                    <div className="grid grid-cols-12 border-b border-zinc-800 pb-2 mb-4 text-[10px] text-zinc-500 uppercase tracking-widest">
                        <div className="col-span-4">User_Identity</div>
                        <div className="col-span-3">Date_Stamp</div>
                        <div className="col-span-2">Time_Stamp</div>
                        <div className="col-span-2">Status_Code</div>
                        <div className="col-span-1 text-right">Cmd</div>
                    </div>

                    <div className="space-y-1">
                        {records.length === 0 ? (
                            <div className="py-20 text-center border border-dashed border-zinc-800 text-zinc-600">
                                [ NO_RECORDS_FOUND ]
                            </div>
                        ) : (
                            records.map((record, index) => (
                                <motion.div
                                    key={record.id}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: index * 0.03 }}
                                    className="grid grid-cols-12 py-3 border-b border-white/5 hover:bg-indigo-500/10 hover:border-indigo-500/30 transition-colors items-center group cursor-default"
                                >
                                    <div className="col-span-4 font-bold text-white group-hover:text-indigo-300 transition-colors">
                                        <span className="mr-2 text-zinc-600 font-normal">0{index + 1}</span>
                                        {record.studentName}
                                    </div>
                                    <div className="col-span-3 text-zinc-400">{record.date}</div>
                                    <div className="col-span-2 text-zinc-400">{record.time}</div>
                                    <div className="col-span-2">
                                        <span className={`text-xs ${record.status === 'present' ? 'text-green-500' : 'text-red-500'}`}>
                                            [{record.status.toUpperCase()}]
                                        </span>
                                    </div>
                                    <div className="col-span-1 text-right">
                                        <button
                                            onClick={() => handleDelete(record.id, record.studentName)}
                                            className="p-1.5 text-zinc-600 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </div>
                                </motion.div>
                            ))
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
