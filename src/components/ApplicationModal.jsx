import React, { useEffect, useState } from 'react';
import { X, Link, FileText } from 'lucide-react';
import { v4 as uuidv4 } from 'uuid';

const DEFAULT = {
  company: '',
  role: '',
  date: new Date().toISOString().split('T')[0],
  status: 'applied',
  url: '',
  notes: '',
};

const ApplicationModal = ({ isOpen, onClose, onSave, editingApp }) => {
  const [form, setForm] = useState(DEFAULT);

  useEffect(() => {
    setForm(editingApp
      ? { company: editingApp.company, role: editingApp.role, date: editingApp.date, status: editingApp.status, url: editingApp.url || '', notes: editingApp.notes || '' }
      : DEFAULT
    );
  }, [editingApp, isOpen]);

  // Escape key closes modal
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose(); };
    if (isOpen) window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [isOpen, onClose]);

  const onChange = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }));

  const onSubmit = e => {
    e.preventDefault();
    if (!form.company.trim() || !form.role.trim()) return;
    onSave({ id: editingApp ? editingApp.id : uuidv4(), ...form });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay open" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal-content glass">
        <div className="modal-header">
          <h2 className="modal-title">
            {editingApp ? '✏️ Edit Application' : '➕ New Application'}
          </h2>
          <button className="close-btn" onClick={onClose} type="button"><X size={18} /></button>
        </div>

        <form onSubmit={onSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="ht-company">Company Name</label>
              <input id="ht-company" name="company" required value={form.company} onChange={onChange} placeholder="e.g. Google" />
            </div>
            <div className="form-group">
              <label htmlFor="ht-role">Role / Position</label>
              <input id="ht-role" name="role" required value={form.role} onChange={onChange} placeholder="e.g. Frontend Engineer" />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="ht-date">Application Date</label>
              <input id="ht-date" name="date" type="date" required value={form.date} onChange={onChange} />
            </div>
            <div className="form-group">
              <label htmlFor="ht-status">Current Status</label>
              <select id="ht-status" name="status" value={form.status} onChange={onChange}>
                <option value="applied">Applied — Waiting for response</option>
                <option value="approved">Approved — Got the green light!</option>
                <option value="rejected">Rejected — Didn't make it</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="ht-url">
              <Link size={13} style={{ display: 'inline', marginRight: '0.3rem', verticalAlign: 'middle' }} />
              Job Posting URL <span style={{ color: 'var(--text-3)', fontWeight: 400 }}>(optional)</span>
            </label>
            <input id="ht-url" name="url" type="url" value={form.url} onChange={onChange} placeholder="https://careers.company.com/job/..." />
          </div>

          <div className="form-group">
            <label htmlFor="ht-notes">
              <FileText size={13} style={{ display: 'inline', marginRight: '0.3rem', verticalAlign: 'middle' }} />
              Notes <span style={{ color: 'var(--text-3)', fontWeight: 400 }}>(optional)</span>
            </label>
            <textarea id="ht-notes" name="notes" value={form.notes} onChange={onChange} placeholder="Recruiter name, interview notes, follow-up date…" rows={3} />
          </div>

          <div className="modal-actions">
            <button type="button" className="btn-secondary" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn-primary">{editingApp ? 'Save Changes' : 'Add Application'}</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ApplicationModal;
