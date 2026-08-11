// src/components/TranscriptView.jsx
import React from 'react';

export default function TranscriptView({ transcript, status }) {
  // Simple helper to wrap non-English sentences with tags and styles
  const highlightCodeSwitch = (text) => {
    if (!text) return "Awaiting consultation...";
    
    // Simulate detecting Hindi text by simplistic heuristic matching common words
    const res = text.split('\n').map((line, idx) => {
      // Very naive splitting to visually denote code-switching in the UI
      return (
        <div key={idx} style={{ marginBottom: '12px' }}>
          <strong>{line.split(':')[0]}:</strong>
          <span style={{ marginLeft: '8px' }}>
             {line.split(':').slice(1).join(':')}
          </span>
        </div>
      );
    });
    return res;
  };

  return (
    <div className="panel animate-fade-in" style={{ height: '100%' }}>
      <div className="panel-head">
        <div className="panel-title">
           📋 Live Transcript
        </div>
        {status === 'transcribing' && <div className="spinner"></div>}
      </div>
      <div className="panel-body">
        {transcript ? (
           <div style={{ fontSize: '14px', lineHeight: '1.6', color: 'var(--text-main)' }}>
             {highlightCodeSwitch(transcript)}
             
             {status === 'transcribing' && (
               <div style={{ marginTop: '12px', color: 'var(--text-muted)', fontStyle: 'italic'}}>
                  Transcribing...
               </div>
             )}
           </div>
        ) : (
           <div style={styles.emptyState}>
             <span style={{ fontSize: '32px' }}>🎙️</span>
             <p>Press simulate to begin ambient capture.</p>
           </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  emptyState: {
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'var(--text-muted)',
    gap: '12px'
  }
};
