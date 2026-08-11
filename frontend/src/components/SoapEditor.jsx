// src/components/SoapEditor.jsx
import React, { useState, useEffect, useRef } from 'react';

const SoapEditor = React.memo(function SoapEditor({ status, soapData, setSoapData, onSave }) {
  const [isUpdatingDdx, setIsUpdatingDdx] = useState(false);
  const hasUserEdited = useRef(false);

  const handleChange = (field, value) => {
    if(!setSoapData) return;
    hasUserEdited.current = true;
    setSoapData(prev => ({ ...prev, [field]: value }));
  };

  useEffect(() => {
    if (!soapData || Object.keys(soapData).length === 0) return;
    if (status === 'generating') return; 
    if (!hasUserEdited.current) return;

    const currentSoapFields = {
       subjective: soapData.subjective || "",
       objective: soapData.objective || "",
       assessment: soapData.assessment || "",
       plan: soapData.plan || ""
    };

    const timer = setTimeout(() => {
      const fetchNewDdx = async () => {
        setIsUpdatingDdx(true);
        try {
          const res = await fetch('/api/backend/api/update-ddx', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(currentSoapFields)
          });
          if (res.ok) {
            const data = await res.json();
            if (data.differential_diagnosis) {
               setSoapData(prev => ({ ...prev, differential_diagnosis: data.differential_diagnosis }));
            }
          }
        } catch (error) {
          console.error("Failed to update DDx", error);
        } finally {
          setIsUpdatingDdx(false);
          hasUserEdited.current = false; // Reset so we don't re-fetch unless another edit happens
        }
      };
      
      fetchNewDdx();
    }, 1500);

    return () => clearTimeout(timer);
  }, [soapData.subjective, soapData.objective, soapData.assessment, soapData.plan]);

  const isGenerating = status === 'generating';
  const hasData = soapData && Object.keys(soapData).length > 0;

  return (
    <div className="panel animate-fade-in" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div className="panel-head">
        <div className="panel-title">
           📝 Clinical Notes (SOAP)
        </div>
        {hasData && status === 'review' && (
           <div className="badge success">Draft Ready for Review</div>
        )}
      </div>
      
      <div className="panel-body" style={{ flex: 1, overflowY: 'auto', padding: '16px' }}>
        {isGenerating ? (
           <div style={styles.loadingState}>
             <div className="spinner" style={{width: '24px', height: '24px', borderWidth: '3px'}}></div>
             <h3 style={{marginTop: '16px', color: 'var(--primary)'}}>Synthesizing Clinical Data...</h3>
             <p style={{color: 'var(--text-muted)', fontSize: '13px'}}>Local Clinical AI (MedLlama2) is generating structured notes and DDx.</p>
           </div>
        ) : hasData ? (
           <div style={styles.grid}>
             {/* Subjective */}
             <div style={styles.soapBlock}>
               <label style={styles.label}>
                 <span style={styles.letter}>S</span>UBJECTIVE 
               </label>
               <textarea 
                  style={styles.textarea} 
                  value={soapData.subjective || ''}
                  onChange={(e) => handleChange('subjective', e.target.value)}
               />
             </div>

             {/* Objective */}
             <div style={styles.soapBlock}>
               <label style={styles.label}>
                 <span style={styles.letter}>O</span>BJECTIVE 
               </label>
               <textarea 
                  style={styles.textarea} 
                  value={soapData.objective || ''}
                  onChange={(e) => handleChange('objective', e.target.value)}
               />
             </div>

             {/* Assessment */}
             <div style={styles.soapBlock}>
               <label style={styles.label}>
                 <span style={styles.letter}>A</span>SSESSMENT 
               </label>
               <textarea 
                  style={{...styles.textarea, minHeight: '60px'}} 
                  value={soapData.assessment || ''}
                  onChange={(e) => handleChange('assessment', e.target.value)}
               />
             </div>

             {/* Differential Diagnosis (Nested under Assessment logically) */}
             <div style={styles.ddxBlock}>
               <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                 <label style={{...styles.label, color: 'var(--status-amber)'}}>
                   🤖 AI DIFFERENTIAL DIAGNOSIS (DDx)
                 </label>
                 {isUpdatingDdx ? (
                   <span className="badge processing" style={{fontSize: '9px', display: 'flex', alignItems: 'center', gap: '4px'}}>
                     <div className="spinner" style={{width: '10px', height: '10px', borderWidth: '2px', borderColor: 'rgba(0,0,0,0.1)', borderTopColor: 'var(--status-amber)'}}></div>
                     Updating...
                   </span>
                 ) : (
                   <span className="badge processing" style={{fontSize: '9px'}}>Decision Support</span>
                 )}
               </div>
               
               <div style={styles.ddxList}>
                 {soapData.differential_diagnosis?.map((dx, idx) => (
                   <div key={idx} style={styles.dxCard}>
                     <div style={styles.dxCondition}>{idx + 1}. {dx.condition}</div>
                     <div style={styles.dxReasoning}>{dx.reasoning}</div>
                   </div>
                 )) || <div style={{fontSize: '12px', color: 'var(--text-muted)'}}>No DDx provided.</div>}
               </div>
             </div>

             {/* Plan */}
             <div style={styles.soapBlock}>
               <label style={styles.label}>
                 <span style={styles.letter}>P</span>LAN 
               </label>
               <textarea 
                  style={{...styles.textarea, gridColumn: '1 / -1'}} 
                  value={soapData.plan || ''}
                  onChange={(e) => handleChange('plan', e.target.value)}
               />
             </div>
           </div>
        ) : (
           <div style={styles.emptyState}>
             <span style={{ fontSize: '32px', opacity: 0.5 }}>📄</span>
             <p>Notes will appear here after consultation.</p>
           </div>
        )}
      </div>

      {hasData && status === 'review' && (
        <div style={styles.actionFooter}>
           <button className="btn" onClick={() => setSoapData({})}>Discard</button>
           <button className="btn btn-primary" onClick={onSave}>Save to EMR</button>
        </div>
      )}
    </div>
  );
});

export default SoapEditor;

const styles = {
  loadingState: {
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center'
  },
  emptyState: {
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'var(--text-muted)',
    gap: '12px'
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '16px'
  },
  soapBlock: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px'
  },
  label: {
    fontSize: '11px',
    fontWeight: '700',
    letterSpacing: '0.5px',
    color: 'var(--text-muted)'
  },
  letter: {
    color: 'var(--primary)',
    fontSize: '13px'
  },
  textarea: {
    width: '100%',
    minHeight: '100px',
    padding: '12px',
    borderRadius: 'var(--radius-sm)',
    border: '1px solid var(--border-color)',
    backgroundColor: 'var(--surface-hover)',
    fontSize: '13px',
    color: 'var(--text-main)',
    resize: 'vertical',
    transition: 'all var(--transition-fast)'
  },
  actionFooter: {
    padding: '16px',
    borderTop: '1px solid var(--border-color)',
    display: 'flex',
    justifyContent: 'flex-end',
    gap: '12px',
    backgroundColor: 'var(--surface)'
  },
  ddxBlock: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    backgroundColor: 'var(--status-amber-bg)',
    border: '1px dashed var(--status-amber-border)',
    borderRadius: 'var(--radius-sm)',
    padding: '12px'
  },
  ddxList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px'
  },
  dxCard: {
    backgroundColor: 'var(--surface)',
    border: '1px solid var(--status-amber-border)',
    borderRadius: '4px',
    padding: '8px 10px'
  },
  dxCondition: {
    fontSize: '13px',
    fontWeight: '600',
    color: 'var(--text-main)',
    marginBottom: '2px'
  },
  dxReasoning: {
    fontSize: '12px',
    color: 'var(--text-muted)',
    lineHeight: '1.4'
  }
};
