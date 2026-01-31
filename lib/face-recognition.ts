import * as faceapi from 'face-api.js';
import { Student, FaceMatch } from '@/types/student';

let modelsLoaded = false;

export const loadFaceApiModels = async () => {
    if (modelsLoaded) return;

    const MODEL_URL = 'https://cdn.jsdelivr.net/npm/@vladmandic/face-api/model';

    try {
        await Promise.all([
            faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL),
            faceapi.nets.faceLandmark68Net.loadFromUri(MODEL_URL),
            faceapi.nets.faceRecognitionNet.loadFromUri(MODEL_URL),
        ]);
        modelsLoaded = true;
        console.log('✅ Face-API models loaded successfully from CDN');
    } catch (error) {
        console.error('❌ Error loading face-api models:', error);
        throw error;
    }
};

export const detectSingleFace = async (
    input: HTMLVideoElement | HTMLImageElement | HTMLCanvasElement
): Promise<faceapi.WithFaceDescriptor<faceapi.WithFaceLandmarks<faceapi.WithFaceDetection<{}>>> | undefined> => {
    const detection = await faceapi
        .detectSingleFace(input, new faceapi.TinyFaceDetectorOptions())
        .withFaceLandmarks()
        .withFaceDescriptor();
    return detection;
};

export const detectAllFaces = async (
    input: HTMLVideoElement | HTMLImageElement | HTMLCanvasElement
): Promise<faceapi.WithFaceDescriptor<faceapi.WithFaceLandmarks<faceapi.WithFaceDetection<{}>>>[]> => {
    const detections = await faceapi
        .detectAllFaces(input, new faceapi.TinyFaceDetectorOptions())
        .withFaceLandmarks()
        .withFaceDescriptors();
    return detections;
};

export const matchFace = (
    faceDescriptor: Float32Array,
    students: Student[],
    threshold: number = 0.6
): FaceMatch | null => {
    if (students.length === 0) return null;

    let bestMatch: FaceMatch | null = null;
    let minDistance = Infinity;

    for (const student of students) {
        const storedDescriptor = new Float32Array(student.faceDescriptor);
        const distance = faceapi.euclideanDistance(faceDescriptor, storedDescriptor);

        if (distance < minDistance && distance < threshold) {
            minDistance = distance;
            bestMatch = {
                student,
                distance,
                confidence: ((1 - distance) * 100),
            };
        }
    }

    return bestMatch;
};

export const captureImageFromVideo = (video: HTMLVideoElement): string => {
    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext('2d');
    if (ctx) {
        ctx.drawImage(video, 0, 0);
        return canvas.toDataURL('image/jpeg', 0.8);
    }
    return '';
};

export const drawDetections = (
    canvas: HTMLCanvasElement,
    detections: faceapi.WithFaceDescriptor<faceapi.WithFaceLandmarks<faceapi.WithFaceDetection<{}>>>[],
    matchedStudent?: Student
) => {
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    detections.forEach((detection) => {
        const box = detection.detection.box;

        // Draw bounding box
        ctx.strokeStyle = matchedStudent ? '#10b981' : '#a855f7';
        ctx.lineWidth = 3;
        ctx.strokeRect(box.x, box.y, box.width, box.height);

        // Draw label
        if (matchedStudent) {
            ctx.fillStyle = '#10b981';
            ctx.fillRect(box.x, box.y - 30, box.width, 30);
            ctx.fillStyle = '#ffffff';
            ctx.font = '16px Inter';
            ctx.fillText(matchedStudent.name, box.x + 5, box.y - 8);
        }
    });
};
