# Face Recognition Attendance System

Real-time attendance system using AI-powered face recognition. Students stand in front of camera and get automatically marked present.

## 🎯 Features

- **Student Registration**: Capture student faces via webcam
- **Real-Time Recognition**: Automatic face detection and matching
- **Attendance Marking**: Auto-mark students present when recognized
- **Reports**: View and export attendance data to CSV
- **Student Management**: View/delete registered students

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Download Face-API Models

Download the required AI models and place them in `public/models/`:

1. Go to: https://github.com/justadudewhohacks/face-api.js/tree/master/weights
2. Download these 3 files:
   - `tiny_face_detector_model-weights_manifest.json` + `.shard1`
   - `face_landmark_68_model-weights_manifest.json` + `.shard1`  
   - `face_recognition_model-weights_manifest.json` + `.shard1`

3. Place all files in `public/models/` folder

**Or use this command:**
```bash
mkdir public\models
curl -o public/models/tiny_face_detector_model-weights_manifest.json https://raw.githubusercontent.com/justadudewhohacks/face-api.js/master/weights/tiny_face_detector_model-weights_manifest.json
curl -o public/models/tiny_face_detector_model-shard1 https://raw.githubusercontent.com/justadudewhohacks/face-api.js/master/weights/tiny_face_detector_model-shard1
curl -o public/models/face_landmark_68_model-weights_manifest.json https://raw.githubusercontent.com/justadudewhohacks/face-api.js/master/weights/face_landmark_68_model-weights_manifest.json
curl -o public/models/face_landmark_68_model-shard1 https://raw.githubusercontent.com/justadudewhohacks/face-api.js/master/weights/face_landmark_68_model-shard1
curl -o public/models/face_recognition_model-weights_manifest.json https://raw.githubusercontent.com/justadudewhohacks/face-api.js/master/weights/face_recognition_model-weights_manifest.json
curl -o public/models/face_recognition_model-shard1 https://raw.githubusercontent.com/justadudewhohacks/face-api.js/master/weights/face_recognition_model-shard1
```

### 3. Run Development Server
```bash
npm run dev
```

Open http://localhost:3000

## 📖 How to Use

### Step 1: Register Students
1. Go to **Register Student** page
2. Enter student name, ID, and class
3. Click **Capture Face** - face the camera clearly
4. Click **Register Student**

### Step 2: Mark Attendance  
1. Go to **Mark Attendance** page
2. Students stand in front of camera one by one
3. System automatically detects and recognizes faces
4. Green box + "Marked Present!" appears when recognized
5. Check the sidebar to see who's present

### Step 3: View Reports
1. Go to **Reports** page
2. Select date range
3. View attendance table
4. Click **Export CSV** to download

## 🛠️ Tech Stack

- **Next.js 15** - React framework
- **TypeScript** - Type safety
- **face-api.js** - Face recognition (TensorFlow.js)
- **react-webcam** - Camera access
- **Zustand** - State management
- **Framer Motion** - Animations  
- **Tailwind CSS** - Styling

## 📁 Project Structure

```
app/
├── page.tsx              # Landing page
├── register/page.tsx     # Student registration
├── attendance/page.tsx   # Attendance marking
├── reports/page.tsx      # Reports
└── students/page.tsx     # Student management

components/
└── navigation/navbar.tsx # Navigation bar

lib/
├── face-recognition.ts   # Face-API utilities
└── storage.ts            # localStorage wrapper

store/
└── attendance-store.ts   # Zustand state

types/
└── student.ts            # TypeScript interfaces
```

## ⚙️ How Face Recognition Works

1. **Registration**: Extract 128-dimensional face descriptor from student's face
2. **Storage**: Save descriptor in localStorage  
3. **Recognition**: Compare live camera face with all stored descriptors
4. **Matching**: If Euclidean distance < 0.6 → Match found
5. **Attendance**: Auto-mark student present (only once per day)

## 🔒 Privacy & Data

- All data stored in browser's localStorage
- No server uploads
- Face descriptors are mathematical vectors, not images
- Can be upgraded to backend storage (PostgreSQL/MongoDB)

## 🐛 Troubleshooting

| Issue | Solution |
|-------|----------|
| Camera not working | Check browser permissions, use HTTPS or localhost |
| Models not loading | Verify files are in `public/models/` |
| No face detected | Ensure good lighting, face camera directly |
| Low recognition accuracy | Re-register student with better lighting |

## 📝 License

MIT
