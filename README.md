# 🏥 Senior Health Monitor

> **Continuous Health Monitoring & Alert System for Senior Citizens**  
> *Hackathon Project - Problem Statement ID: AVS309*

[![React](https://img.shields.io/badge/React-19.2.0-61DAFB?logo=react)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-7.2.4-646CFF?logo=vite)](https://vitejs.dev/)
[![Supabase](https://img.shields.io/badge/Supabase-Backend-3ECF8E?logo=supabase)](https://supabase.com/)

## 🎯 Problem Statement

Millions of senior citizens live independently, vulnerable to sudden health emergencies like diabetes spikes, hypertension, arrhythmia, and falls. Traditional checkups miss daily fluctuations, and emergencies often go unnoticed for hours, leading to critical outcomes.

## 💡 Solution

An intelligent 24/7 health monitoring system that:
- Tracks vitals in real-time (Heart Rate, Blood Pressure, SpO2)
- Detects critical health events and falls automatically
- Sends instant alerts to caregivers via WhatsApp with GPS location
- Provides AI-powered health assistance
- Enables doctors to monitor patients remotely

## ✨ Key Features

### 🩺 Real-time Health Monitoring
- Live tracking of Heart Rate, Blood Pressure, and SpO2
- Age-based health status calculation (Normal/Warning/Critical)
- Interactive charts showing vital trends
- Automatic sync to cloud database every 5 seconds

### 💊 Medication Management
- Add/remove medications with dosage and frequency
- Track medication adherence
- "Mark as Taken" functionality with timestamps
- Visual medication cards with detailed information

### 🚨 Fall Detection System
- Automatic fall detection simulation
- 10-second auto-confirm timer for unconscious scenarios
- Instant WhatsApp SOS with GPS location
- Dramatic alert modal with animations

### 🤖 AI Health Assistant
- Powered by OpenRouter (Mistral-7B)
- Health-focused conversations only
- Real-time chat interface
- Contextual health advice

### 👨‍⚕️ Doctor Dashboard
- Add patients by UUID
- Monitor real-time patient vitals
- Access medical reports and history
- View critical alerts instantly

### 📱 Device Management
- Bluetooth device scanning (simulated)
- WiFi configuration for data sync
- Connected device status display
- Modern connection UI

### 🎨 Modern UI/UX
- Toast notifications instead of browser alerts
- 3D Spline integration in Hero section
- Animated text effects (Blur, Gradient, Variable Proximity)
- Tilted card interactions
- Smooth CountUp animations
- Dark theme with glassmorphism

## 🛠️ Tech Stack

- **Frontend:** React 19.2 + Vite 7.2
- **Backend:** Supabase (Auth, Database, Storage)
- **Charts:** Recharts
- **AI:** OpenRouter API (Mistral-7B)
- **3D Graphics:** Spline
- **Animations:** Motion (Framer Motion), GSAP
- **Styling:** Vanilla CSS with CSS Variables

## 📦 Installation

### Prerequisites
- Node.js 18+ and npm
- Supabase account
- OpenRouter API key (for AI chatbot)

### Setup

1. **Clone the repository**
```bash
git clone <your-repo-url>
cd senior-health-monitor
```

2. **Install dependencies**
```bash
npm install
```

3. **Environment Setup**

Create a `.env` file in the root directory:
```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
VITE_OPENROUTER_API_KEY=your_openrouter_api_key
```

4. **Database Setup**

Run the SQL schema in your Supabase SQL Editor:
```bash
# Files to run in order:
database/medications_table.sql
```

5. **Start Development Server**
```bash
npm run dev
```

Visit `http://localhost:5173`

## 🗄️ Database Schema

### Tables
1. **profiles** - User profile information
2. **vitals** - Health vital records
3. **medical_reports** - Uploaded medical documents
4. **doctor_patients** - Doctor-patient relationships
5. **medications** - Medication tracking

All tables have Row Level Security (RLS) enabled.

## 🚀 Usage

### For Patients (Users)

1. **Sign Up / Login**
   - Create account or login
   - Complete profile in Settings tab

2. **Connect Device**
   - Go to Devices tab
   - Click "Scan for Devices"
   - Connect to your health monitor

3. **Monitor Health**
   - View real-time vitals in Overview tab
   - Check history and trends in History tab

4. **Manage Medications**
   - Go to Medications tab
   - Add your medications
   - Mark as taken when you take them

5. **Emergency Features**
   - "Simulate Fall" - Test fall detection
   - "Test Critical" - Test critical vital alerts
   - "SOS ALERT" - Manual emergency button

### For Doctors

1. **Add Patients**
   - Login to Doctor Dashboard
   - Enter patient UUID to add them
   - View patient list

2. **Monitor Patients**
   - Click on patient card
   - View real-time vitals
   - Check medical reports
   - Monitor vital history

## 🧪 Testing

### Test Fall Detection
1. Set emergency contact in Settings
2. Click "Simulate Fall" button
3. Modal appears with 10s countdown
4. Either cancel or let it auto-confirm
5. WhatsApp opens with SOS message + location

### Test Critical Alerts
1. Connect a device
2. Click "Test Critical" button
3. Vitals change to critical values
4. Critical alert modal appears
5. Data syncs to doctor dashboard

### Test Medications
1. Go to Medications tab
2. Add a medication
3. Mark it as taken
4. Check timestamp updates

## 📁 Project Structure

```
senior-health-monitor/
├── src/
│   ├── components/         # Reusable components
│   │   ├── Chatbot.jsx    # AI health assistant
│   │   ├── MedicationManager.jsx
│   │   ├── FallDetectionModal.jsx
│   │   ├── Toast.jsx
│   │   └── ...
│   ├── pages/             # Main pages
│   │   ├── Landing/       # Landing page
│   │   ├── UserDashboard.jsx
│   │   ├── DoctorDashboard.jsx
│   │   └── ...
│   ├── styles/            # Global styles
│   ├── utils/             # Utility functions
│   └── supabaseClient.js  # Supabase config
├── database/              # SQL schemas
└── public/                # Static assets
```

## 🎨 Features Showcase

- **Modern Landing Page** - 3D Spline integration, animated text
- **Real-time Charts** - Live vital monitoring with Recharts
- **Smart Notifications** - Toast system instead of alerts
- **Responsive Design** - Works on desktop and mobile
- **Glassmorphism UI** - Modern card-based design
- **Smooth Animations** - Motion and GSAP powered

## 🔒 Security

- Row Level Security (RLS) on all Supabase tables
- Secure authentication via Supabase Auth
- Environment variables for sensitive data
- HTTPS for all API calls

## 🤝 Contributing

This is a hackathon project. Feel free to fork and improve!

## 📄 License

MIT License

## 👥 Team

- **Developer:** Suraj Chauhan ,yash Ram , rahul kalagadda
- **Hackathon:** AVISHKAAR Season 3 (Virtual) Hackathon: A National-Level Innovation Challenge
- **Problem Statement:** AVS309 - Continuous Health Monitoring

## 🙏 Acknowledgments

- Supabase for backend infrastructure
- OpenRouter for AI capabilities
- Spline for 3D graphics
- React and Vite communities

---

**Built with ❤️ for senior citizens' safety and well-being**
