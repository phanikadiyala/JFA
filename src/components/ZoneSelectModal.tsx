import { useEffect, useRef } from 'react';
import { ZONES } from '../data/salaryHelpers';
import './ZoneSelectModal.css';

interface ZoneSelectModalProps {
  salaryGrade: string;
  onSelect: (zone: string) => void;
  onClose: () => void;
}

export function ZoneSelectModal({ salaryGrade, onSelect, onClose }: ZoneSelectModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [onClose]);

  return (
    <div className="modal-overlay" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="modal-dialog" ref={dialogRef} role="dialog" aria-modal="true">
        <div className="modal-header">
          <span className="modal-title">Select Zone</span>
          <button className="modal-close" onClick={onClose} aria-label="Close">✕</button>
        </div>
        <div className="modal-body">
          <p className="modal-subtitle">
            View salary range for grade <strong>{salaryGrade}</strong> in:
          </p>
          <div className="modal-zone-grid">
            {ZONES.map((z) => (
              <button
                key={z}
                className="modal-zone-btn"
                onClick={() => onSelect(z)}
              >
                Zone {z}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
