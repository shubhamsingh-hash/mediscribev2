// src/App.jsx
import React, { useState, useEffect, useCallback } from 'react';
import Topbar from './components/Topbar';
import AudioRecorder from './components/AudioRecorder';
import TranscriptView from './components/TranscriptView';
import SoapEditor from './components/SoapEditor';
import './index.css';

function App() {
  /**
   * Consultation Flow States:
   * 'idle' -> 'recording' -> 'transcribing' (which means uploading + processing in backend) -> 'review'
   */
  const [status, setStatus] = useState('idle');
  const [transcript, setTranscript] = useState('');
  const [soapData, setSoapData] = useState({});

  const handleAudioBlob = async (audioBlob) => {
    setStatus('transcribing'); // UI shows "Uploading securely to backend..."

    const formData = new FormData();
    formData.append('audio', audioBlob, 'consultation.webm');

    try {
      const response = await fetch('/api/backend/api/process-consultation', {
        method: 'POST',
        body: formData
      });

      if (!response.ok) {
         throw new Error("Backend API Error");
      }

      const data = await response.json();
      
      // Update UI with the official transcription and SOAP from Python backend
      setTranscript(data.transcript);
      setSoapData(data.soap);
      setStatus('review');
    } catch (error) {
      console.error(error);
      alert("Failed to process locally. Make sure the Python backend is running.");
      setStatus('idle');
    }
  };

  const handleSave = useCallback(() => {
    alert("Saved successfully to EMR!");
    setStatus('idle');
    setTranscript('');
    setSoapData({});
  }, []);

  return (
    <div style={styles.appContainer}>
      <Topbar status={status} />
      
      <main style={styles.mainGrid}>
        {/* Left Column: Capture & Raw Data */}
        <div style={styles.leftCol}>
          <AudioRecorder 
            status={status} 
            onStatusChange={setStatus} 
            onTranscriptUpdate={setTranscript} 
            onAudioBlob={handleAudioBlob}
          />
          <div style={{ flex: 1, minHeight: 0 }}>
             <TranscriptView transcript={transcript} status={status} />
          </div>
        </div>
        
        {/* Right Column: AI Output & Review */}
        <div style={styles.rightCol}>
           <SoapEditor 
             status={status} 
             soapData={soapData} 
             setSoapData={setSoapData} 
             onSave={handleSave} 
           />
        </div>
      </main>
    </div>
  );
}

const styles = {
  appContainer: {
    display: 'flex',
    flexDirection: 'column',
    height: '100vh',
    overflow: 'hidden'
  },
  mainGrid: {
    display: 'grid',
    gridTemplateColumns: '380px 1fr',
    gap: '20px',
    padding: '24px',
    flex: 1,
    minHeight: 0,
    backgroundColor: 'var(--bg-color)'
  },
  leftCol: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
    height: '100%'
  },
  rightCol: {
    height: '100%'
  }
};

export default App;
