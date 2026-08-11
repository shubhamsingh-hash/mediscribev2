# 🩺 MediScribe India

**AI-Powered Ambient Clinical Documentation for the Indian Healthcare Ecosystem.**

MediScribe is a privacy-first, ultra-fast clinical documentation system designed to reduce the administrative burden on doctors. It passively captures doctor-patient consultations, handles multilingual code-switching (e.g., Hindi-English), and generates structured, professional SOAP notes and Differential Diagnoses in real-time.

---

## ✨ Key Features

- **🎙️ Ambient Audio Capture**: Passively records consultations without interrupting the doctor's workflow.
- **🇮🇳 Multilingual ASR**: Optimized for Indian clinical settings, handling constant code-switching between regional languages and English medical terminology.
- **📝 Real-time SOAP Notes**: Automatically generates structured **S**ubjective, **O**bjective, **A**ssessment, and **P**lan notes using specialized LLMs.
- **🧠 Clinical Intelligence**: Provides AI-driven Differential Diagnoses (DDx) based on the consultation transcript.
- **⚡ Ultra-fast Processing**: Leverages optimized local models (`faster-whisper`) for sub-5 second transcription on standard hardware.
- **🔒 Privacy First**: Engineered to run locally or in secure hospital environments, ensuring patient data remains confidential.

---

## 🛠️ Tech Stack

### Frontend
- **Framework**: [React](https://reactjs.org/) + [Vite](https://vitejs.dev/)
- **Styling**: Vanilla CSS (Custom professional UI)
- **State Management**: React Hooks

### Backend
- **Framework**: [FastAPI](https://fastapi.tiangolo.com/)
- **Language**: Python 3.10+
- **Speech-to-Text**: [faster-whisper](https://github.com/SYSTRAN/faster-whisper) (Model: `small`, optimized for CPU)
- **Large Language Model**: [Llama 3.2](https://ollama.com/library/llama3.2) (via Ollama)

---

## 🏗️ Project Architecture

```mermaid
graph TD
    A[Patient-Doctor Consultation] -->|Audio Capture| B(Vite Frontend)
    B -->|Audio WebM| C[FastAPI Backend]
    C -->|Local Processing| D[Speech Service: Whisper]
    D -->|English Transcript| E[LLM Service: Llama 3.2]
    E -->|Structured JSON| F[SOAP Editor & DDx]
    F -->|Human Review| G[Final Medical Record]
```

---

## 🚀 Getting Started

### Prerequisites
- Python 3.10 or higher
- Node.js (v18+)
- [Ollama](https://ollama.com/) with `llama3.2` model installed

### Setup & Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Pranavv-12/mediscribe.git
   cd mediscribe
   ```

2. **Backend Setup**
   ```bash
   cd backend
   python -m venv venv
   .\venv\Scripts\activate
   pip install -r requirements.txt  # Note: Ensure all deps are installed
   python main.py
   ```

3. **Frontend Setup**
   ```bash
   cd ../frontend
   npm install
   npm run dev
   ```

4. **Ollama Setup**
   Ensure Ollama is running and the model is pulled:
   ```bash
   ollama pull llama3.2
   ```

---

## 🎯 Our Vision

MediScribe India aims to save Indian doctors over **8 hours a week** by slashing documentation time from 10-15 minutes per patient to under 30 seconds of review time. By focusing on depth within Indian hospital networks (starting with Manipal Group), we are building a proprietary clinical corpus that global tools cannot replicate.

---

## 📅 Roadmap

- [x] Initial MVP with faster-whisper and Llama 3.2
- [x] Real-time SOAP Note generation
- [ ] Federated Learning architecture for data privacy
- [ ] Integration with Hospital Information Systems (HIS) via HL7 FHIR
- [ ] Specialty-specific templates (Cardiology, Orthopedics, etc.)

---

## 👥 Contributors

- **Shubham Singh** (Lead Developer)
- **Dr. Roshan David Jathanna** (Faculty Advisor)

---
*Built at MIT Manipal, MAHE · March 2026*
