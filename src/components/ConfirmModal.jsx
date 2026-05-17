import React, { useEffect } from 'react';
import { AlertTriangle } from 'lucide-react';

const ConfirmModal = ({ isOpen, company, onConfirm, onCancel }) => {
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onCancel(); };
    if (isOpen) window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [isOpen, onCancel]);

  if (!isOpen) return null;

  return (
    <div className="modal-overlay open" onClick={e => e.target === e.currentTarget && onCancel()}>
      <div className="modal-content glass confirm-modal">
        <div className="confirm-icon">
          <AlertTriangle size={28} />
        </div>
        <h2 className="confirm-title">Delete Application?</h2>
        <p className="confirm-msg">
          Are you sure you want to remove your application to <strong>{company}</strong>?
          This cannot be undone.
        </p>
        <div className="confirm-actions">
          <button className="btn-secondary" onClick={onCancel}>Keep It</button>
          <button className="btn-danger" onClick={onConfirm}>Yes, Delete</button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmModal;
