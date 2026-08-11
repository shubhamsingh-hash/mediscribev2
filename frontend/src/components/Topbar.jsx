// src/components/Topbar.jsx
import React from 'react';

const Topbar = React.memo(function Topbar({ status }) {
  // Map status to a badge state
  const statusConfig = {
    idle: { label: 'Ready', className: 'ready' },
    recording: { label: 'Recording', className: 'recording' },
    transcribing: { label: 'Transcribing...', className: 'processing' },
    generating: { label: 'Generating Notes...', className: 'processing' },
    review: { label: 'Review Draft', className: 'success' },
  };

  const current = statusConfig[status] || statusConfig.idle;

  return (
    <div style={styles.topbar}>
      <div style={styles.logoArea}>
        <div style={styles.iconBox}>⚕</div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <h1 style={styles.logoText}>Medi<span style={{ color: 'var(--primary-mid)' }}>Scribe</span> India</h1>
          <span style={styles.tagline}>Ambient Clinical Documentation</span>
        </div>
      </div>

      <div style={styles.rightArea}>
        <div style={styles.doctorPill}>
          <div style={styles.avatar}>RD</div>
          <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Dr. Roshan David · Cardiology</span>
        </div>

        <span className={`badge ${current.className}`}>
          {status === 'recording' || status === 'generating' || status === 'transcribing' ? (
            <span style={styles.pulsingDot}></span>
          ) : null}
          {current.label}
        </span>
      </div>
    </div>
  );
});

export default Topbar;

const styles = {
  topbar: {
    height: '64px',
    backgroundColor: 'var(--surface)',
    borderBottom: '1px solid var(--border-color)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '0 24px',
    position: 'sticky',
    top: 0,
    zIndex: 100,
  },
  logoArea: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px'
  },
  iconBox: {
    width: '36px',
    height: '36px',
    backgroundColor: 'var(--primary)',
    color: 'white',
    borderRadius: '8px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '20px'
  },
  logoText: {
    fontSize: '18px',
    fontWeight: 700,
    letterSpacing: '-0.5px'
  },
  tagline: {
    fontSize: '11px',
    color: 'var(--text-muted)'
  },
  rightArea: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px'
  },
  doctorPill: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '4px 12px 4px 4px',
    border: '1px solid var(--border-color)',
    borderRadius: '24px',
    backgroundColor: 'var(--bg-color)'
  },
  avatar: {
    width: '26px',
    height: '26px',
    backgroundColor: 'var(--primary)',
    color: 'white',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '11px',
    fontWeight: 'bold'
  },
  pulsingDot: {
    width: '6px',
    height: '6px',
    backgroundColor: 'currentColor',
    borderRadius: '50%',
    display: 'inline-block',
    animation: 'fade-in 1s infinite alternate'
  }
};
