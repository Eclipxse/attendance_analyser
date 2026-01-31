export interface Student {
    id: string;
    name: string;
    studentId: string;
    class: string;
    faceDescriptor: number[];
    photo: string; // base64 image
    registeredAt: string;
}

export interface AttendanceRecord {
    id: string;
    studentId: string;
    studentName: string;
    date: string; // YYYY-MM-DD
    time: string; // HH:mm:ss
    status: 'present' | 'absent';
}

export interface FaceMatch {
    student: Student;
    distance: number;
    confidence: number;
}
