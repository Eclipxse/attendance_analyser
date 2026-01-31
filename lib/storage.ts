import { Student, AttendanceRecord } from '@/types/student';

const STUDENTS_KEY = 'face_attendance_students';
const ATTENDANCE_KEY = 'face_attendance_records';

// Students Storage
export const studentsStorage = {
    getAll: (): Student[] => {
        if (typeof window === 'undefined') return [];
        const data = localStorage.getItem(STUDENTS_KEY);
        return data ? JSON.parse(data) : [];
    },

    add: (student: Student): void => {
        const students = studentsStorage.getAll();
        students.push(student);
        localStorage.setItem(STUDENTS_KEY, JSON.stringify(students));
    },

    update: (id: string, updates: Partial<Student>): void => {
        const students = studentsStorage.getAll();
        const index = students.findIndex((s) => s.id === id);
        if (index !== -1) {
            students[index] = { ...students[index], ...updates };
            localStorage.setItem(STUDENTS_KEY, JSON.stringify(students));
        }
    },

    delete: (id: string): void => {
        const students = studentsStorage.getAll();
        const filtered = students.filter((s) => s.id !== id);
        localStorage.setItem(STUDENTS_KEY, JSON.stringify(filtered));
    },

    getById: (id: string): Student | undefined => {
        return studentsStorage.getAll().find((s) => s.id === id);
    },
};

// Attendance Storage
export const attendanceStorage = {
    getAll: (): AttendanceRecord[] => {
        if (typeof window === 'undefined') return [];
        const data = localStorage.getItem(ATTENDANCE_KEY);
        return data ? JSON.parse(data) : [];
    },

    add: (record: AttendanceRecord): void => {
        const records = attendanceStorage.getAll();
        records.push(record);
        localStorage.setItem(ATTENDANCE_KEY, JSON.stringify(records));
    },

    getByDate: (date: string): AttendanceRecord[] => {
        return attendanceStorage.getAll().filter((r) => r.date === date);
    },

    getByDateRange: (startDate: string, endDate: string): AttendanceRecord[] => {
        return attendanceStorage.getAll().filter(
            (r) => r.date >= startDate && r.date <= endDate
        );
    },

    delete: (id: string): void => {
        const records = attendanceStorage.getAll();
        const filtered = records.filter((r) => r.id !== id);
        localStorage.setItem(ATTENDANCE_KEY, JSON.stringify(filtered));
    },

    getByStudentId: (studentId: string): AttendanceRecord[] => {
        return attendanceStorage.getAll().filter((r) => r.studentId === studentId);
    },

    isMarkedToday: (studentId: string, date: string): boolean => {
        return attendanceStorage
            .getByDate(date)
            .some((r) => r.studentId === studentId && r.status === 'present');
    },

    clear: (): void => {
        localStorage.setItem(ATTENDANCE_KEY, JSON.stringify([]));
    },
};
