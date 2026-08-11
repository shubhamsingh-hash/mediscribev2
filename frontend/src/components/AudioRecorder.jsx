// src/components/AudioRecorder.jsx
import React, { useState, useEffect, useRef } from 'react';

export default function AudioRecorder({ status, onStatusChange, onTranscriptUpdate, onAudioBlob }) {
  const [seconds, setSeconds] = useState(0);
  
  // Ref for browser visual speech API
  const recognitionRef = useRef(null);
  const finalTranscript = useRef('');
  
  // Ref for actual high-fidelity recording
  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);

  useEffect(() => {
    let interval = null;
    if (status === 'recording') {
      interval = setInterval(() => setSeconds(s => s + 1), 1000);
    } else if (status !== 'recording' && seconds !== 0) {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [status, seconds]);

  // Setup Visual Transcript API (Web Speech)
  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = 'en-IN'; 

      recognition.onresult = (event) => {
        let interimTranscript = '';
        for (let i = event.resultIndex; i < event.results.length; ++i) {
          if (event.results[i].isFinal) {
            finalTranscript.current += event.results[i][0].transcript + ' ';
          } else {
            interimTranscript += event.results[i][0].transcript;
          }
        }
        onTranscriptUpdate(finalTranscript.current + interimTranscript);
      };
      
      recognitionRef.current = recognition;
    }
  }, [onTranscriptUpdate]);

  const formatTime = (secs) => {
    const m = Math.floor(secs / 60).toString().padStart(2, '0');
    const s = (secs % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const handleStart = async () => {
    finalTranscript.current = '';
    audioChunksRef.current = [];
    onTranscriptUpdate('Listening for consultation...');
    onStatusChange('recording');
    setSeconds(0);

    try {
        // Start actual high quality audio capture
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const mediaRecorder = new MediaRecorder(stream);
        
        mediaRecorder.ondataavailable = (e) => {
            if (e.data.size > 0) {
               audioChunksRef.current.push(e.data);
            }
        };

        mediaRecorder.onstop = () => {
            const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
            if (onAudioBlob) onAudioBlob(audioBlob);
            // Stop mic tracks
            stream.getTracks().forEach(track => track.stop());
        };

        mediaRecorderRef.current = mediaRecorder;
        mediaRecorder.start();

        // Start visual API
        if (recognitionRef.current) recognitionRef.current.start();
        
    } catch(err) {
        alert("Failed to access microphone for high-quality capture. Please check permissions.");
        onStatusChange('idle');
    }
  };

  const handleStop = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
        mediaRecorderRef.current.stop();
    }
    if (recognitionRef.current) {
        try { recognitionRef.current.stop(); } catch(e) {}
    }
    onStatusChange('transcribing'); 
  };

  const handleReset = () => {
    setSeconds(0);
    finalTranscript.current = '';
    onTranscriptUpdate('');
    onStatusChange('idle');
  };

  return (
    <div className="panel" style={{ padding: '24px', alignItems: 'center' }}>
      <div style={styles.timeDisplay}>
         {formatTime(seconds)}
      </div>

      <div style={styles.btnRow}>
        {status === 'idle' && (
           <button 
              className="btn btn-primary" 
              onClick={handleStart}
              style={{ ...styles.actionBtn, background: 'var(--status-red)', borderColor: 'var(--status-red)' }}
           >
              <div style={styles.micIcon}>🎙</div>
              Start Local Capture
           </button>
        )}

        {status === 'recording' && (
           <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', alignItems: 'center' }}>
             <button 
                onClick={handleStop}
                style={{...styles.actionBtn, cursor: 'pointer', background: 'var(--status-red)', color: 'white', border: 'none', animation: 'rec-glow 1.5s infinite'}}
             >
                <div style={styles.micIcon}>⏹</div>
                Stop & Process Locally
             </button>
             <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Mic is active - High Quality Capture</span>
           </div>
        )}

        {status === 'transcribing' && (
           <div style={styles.actionBtn}>
             <div className="spinner" style={{borderColor: 'var(--primary-light)', borderTopColor: 'var(--primary)'}}></div>
             Uploading securely to backend...
           </div>
        )}

        {(status === 'review' || status === 'generating') && (
           <button className="btn" onClick={handleReset} style={{marginTop: '16px'}}>
             Reset Session
           </button>
        )}
      </div>
    </div>
  );
}

const styles = {
  timeDisplay: {
    fontSize: '48px',
    fontFamily: '"JetBrains Mono", monospace',
    fontWeight: '300',
    color: 'var(--text-main)',
    marginBottom: '24px',
    letterSpacing: '-1px'
  },
  btnRow: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '12px'
  },
  actionBtn: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '12px 24px',
    borderRadius: '30px',
    fontSize: '15px'
  },
  micIcon: {
    fontSize: '18px'
  }
};
