# Dental X-ray Analysis System

A professional web-based dental decision-support system for analyzing dental X-ray images using AI.

## 🎯 Overview

This system allows authorized dentists to upload dental X-ray/OPG images and receive AI-powered analysis with:
- Annotated X-ray images with bounding boxes
- List of detected findings
- Clinical suggestions for review

**Important**: This is an assistive tool, NOT a diagnostic system. It does not replace clinical judgment.

## 🚀 Features

- ✅ Professional medical-grade UI
- ✅ Image upload and preview
- ✅ AI-powered detection (YOLO-based)
- ✅ Results visualization
- ✅ Case history management
- ✅ Fully responsive design
- ✅ Dentist-only access control

## 📁 Project Structure
```
dental-xray-system/
├── frontend/          # React frontend application
│   ├── src/
│   │   ├── components/
│   │   ├── services/
│   │   └── utils/
│   └── package.json
├── backend/           # (Coming soon) FastAPI backend
└── README.md
```

## 🛠️ Technology Stack

### Frontend
- React 18
- Tailwind CSS (via CDN)
- Lucide React (icons)
- Axios (API calls)

### Backend (Planned)
- FastAPI / Flask
- PyTorch + YOLOv8
- PostgreSQL
- JWT Authentication

## 📦 Installation

### Frontend Setup
```bash
cd frontend
npm install
npm start
```

The app will run on `http://localhost:3000`

## 🎓 Academic Context

This is a Final Year Project focused on:
- AI-assisted dental X-ray analysis
- Professional medical UI/UX design
- Ethical AI implementation in healthcare

## 📝 Current Status

- ✅ Frontend UI complete and responsive
- ✅ All pages functional (Dashboard, Upload, Results, History, Profile)
- ⏳ Backend integration (In Progress)
- ⏳ YOLO model integration (Planned)
- ⏳ Database setup (Planned)

## 🔒 Security & Ethics

- System restricted to licensed dentists only
- Clear disclaimers about assistive nature
- No diagnostic claims made
- HIPAA-aware design principles

## 👨‍💻 Development

### Prerequisites
- Node.js 16+
- npm or yarn
- (Future) Python 3.8+
- (Future) PostgreSQL

### Running in Development
```bash
# Frontend
cd frontend
npm start
```

## 📄 License

This project is for academic purposes.

## 🤝 Contributing

This is an academic project. Contributions are not currently accepted.

## 📧 Contact

For questions about this project, please contact the development team.

---

**Disclaimer**: This system is designed for educational and assistive purposes only. It does not provide medical diagnosis or treatment recommendations.