# 🚀 MedVault AI

<div align="center">
  <h3>An intelligent, offline-first personal health record companion with AI OCR and Chat.</h3>
  <p>Built for the Hackathon</p>
</div>

---

## 🌟 Overview
**MedVault AI** is a comprehensive, progressive web application (PWA) designed to give users complete control over their medical reports. It allows patients and doctors to input, visualize, and analyze complex medical data in a beautifully designed, modern dashboard. 

The crown jewel of MedVault is the **Gemini Vision** integration: users can simply snap a picture of a physical lab report, and MedVault will instantly extract the data, calculate health scores, and generate beautiful trend charts.

## ✨ Features

- **🤖 AI Document Scanner (Gemini Vision)**: Drag and drop a physical lab report PDF or image, and Gemini 1.5 Flash instantly performs OCR and structured data extraction to auto-fill the report form.
- **💬 Conversational AI (Gemini Chat)**: Ask MedVault AI questions about your lab results right from the dashboard (e.g., "Is my fasting blood sugar concerning?").
- **📊 Advanced Health Analytics**: Auto-calculates your BMI, Health Score (out of 100), and flags critical lab values (e.g., HbA1c, Cholesterol) using a custom medical logic engine.
- **🧑‍⚕️ Doctor Portal**: A dedicated workspace for healthcare providers to review patient records, approve/flag files, and leave timestamped clinical annotations.
- **📱 PWA & Offline Support**: Fully installable as a web app on iOS/Android. Contains a complete "Mock Offline Mode" that runs flawlessly in local storage if you don't have internet or API keys.
- **🖨️ PDF Export**: Click a button to generate a clean, print-ready PDF version of your comprehensive medical record.
- **🌙 Glassmorphic UI**: Premium, dark-mode ready design system with CSS animations, glowing gradients, and Re-charts data visualization.

---

## 🛠️ Technology Stack

* **Frontend**: React 19 + Vite 
* **Routing**: React Router DOM
* **Styling**: Vanilla CSS (CSS Variables, Glassmorphism)
* **Charts**: Recharts
* **PDF Engine**: html2canvas + jsPDF
* **AI Provider**: Google Generative AI (`gemini-1.5-flash`)
* **Icons**: React Icons (Feather)
* **Storage**: LocalStorage API (Mock Database) / Firebase (Auth)

---

## 🚀 Quick Start (Local Setup)

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/medvault-ai.git
   cd medvault-ai
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup (Optional for AI)**
   To enable the real AI Chat and Vision Scanner features, create a `.env` file in the root directory:
   ```env
   VITE_GEMINI_API_KEY=your_google_ai_studio_api_key_here
   ```
   *(Note: If you leave this out, the app will gracefully run in Demo/Offline mode using simulated AI!)*

4. **Run the Development Server**
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173` in your browser.

---

## 🧪 Seeding Test Data (For Judges!)
Want to see the charts and dashboards instantly populated? 
1. Navigate to **Settings** in the sidebar.
2. Scroll down to the **Demo Data** section.
3. Click **"Seed Data"**. 
4. Navigate to the **Dashboard** or **Doctor Portal** to explore 3 fully generated patient records!

---

## 📱 Project Structure
- `src/components/forms/`: Multi-step form components for report generation.
- `src/components/chat/`: The floating AI Chat Widget.
- `src/pages/`: Core application views (Dashboard, Doctor Portal, PDF Report, Settings).
- `src/services/geminiService.js`: Google AI SDK integration logic.
- `src/utils/calculations.js`: Clinical rule engine (BMI, Health Score, normal ranges).
- `src/utils/seedData.js`: Demo payload injections.

---

<div align="center">
  <i>Developed with ❤️ for the Hackathon</i>
</div>
