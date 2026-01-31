import { create } from 'zustand';
import { Student, AttendanceRecord } from '@/types/student';
import { studentsStorage, attendanceStorage } from '@/lib/storage';
import { format } from 'date-fns';

interface AttendanceStore {
    students: Student[];
    todayAttendance: AttendanceRecord[];
    modelsLoaded: boolean;
    cameraActive: boolean;

    // Actions
    loadStudents: () => void;
    addStudent: (student: Student) => void;
    deleteStudent: (id: string) => void;

    loadTodayAttendance: () => void;
    markAttendance: (studentId: string, studentName: string) => void;
    deleteAttendanceRecord: (id: string) => void;

    setModelsLoaded: (loaded: boolean) => void;
    setCameraActive: (active: boolean) => void;
}

export const useAttendanceStore = create<AttendanceStore>((set, get) => ({
    students: [],
    todayAttendance: [],
    modelsLoaded: false,
    cameraActive: false,

    loadStudents: () => {
        const students = studentsStorage.getAll();
        set({ students });
    },

    addStudent: (student) => {
        studentsStorage.add(student);
        set({ students: studentsStorage.getAll() });
    },

    deleteStudent: (id) => {
        studentsStorage.delete(id);
        set({ students: studentsStorage.getAll() });
    },

    loadTodayAttendance: () => {
        const today = format(new Date(), 'yyyy-MM-dd');
        const records = attendanceStorage.getByDate(today);
        set({ todayAttendance: records });
    },

    markAttendance: (studentId, studentName) => {
        const today = format(new Date(), 'yyyy-MM-dd');
        const now = format(new Date(), 'HH:mm:ss');

        // Check if already marked
        if (attendanceStorage.isMarkedToday(studentId, today)) {
            return;
        }

        const record: AttendanceRecord = {
            id: `${studentId}-${Date.now()}`,
            studentId,
            studentName,
            date: today,
            time: now,
            status: 'present',
        };

        attendanceStorage.add(record);
        get().loadTodayAttendance();
    },

    deleteAttendanceRecord: (id) => {
        attendanceStorage.delete(id);
        get().loadTodayAttendance();
    },

    setModelsLoaded: (loaded) => set({ modelsLoaded: loaded }),
    setCameraActive: (active) => set({ cameraActive: active }),
}));
