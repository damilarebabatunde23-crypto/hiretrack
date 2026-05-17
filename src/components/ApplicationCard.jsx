import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Edit2, Trash2, CheckCircle, XCircle, ExternalLink } from 'lucide-react';

const LABELS = { applied: 'Applied', approved: 'Approved', rejected: 'Rejected' };

const initials = (company) =>
  company.trim().split(/\s+/).slice(0, 2).map(w => w[0]).join('').toUpperCase();

const relativeDate = (ds) => {
  if (!ds) return '';
  const now = new Date();
  const d = new Date(ds + 'T00:00:00');
  const days = Math.floor((now - d) / 86400000);
  if (days === 0) return 'Today';
  if (days === 1) return 'Yesterday';
  if (days < 7) return `${days} days ago`;
  if (days < 30) return `${Math.floor(days / 7)}w ago`;
  if (days < 365) return `${Math.floor(days / 30)}mo ago`;
  return `${Math.floor(days / 365)}y ago`;
};

const ApplicationCard = ({ application, onEdit, onDelete, onStatusChange }) => {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: application.id,
  });

  const style = { transform: CSS.Transform.toString(transform), transition };
  const isApplied = application.status === 'applied';

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className={`application-card${isDragging ? ' card-dragging' : ''}`}
      data-status={application.status}
    >
      {/* Top row */}
      <div className="card-top">
        <div className={`card-avatar ${application.status}`}>
          {initials(application.company)}
        </div>
        <div className="card-info">
          <div className="card-company">{application.company}</div>
          <div className="card-role">{application.role}</div>
        </div>
        <div className="card-actions">
          {application.url && (
            <a
              href={application.url}
              target="_blank"
              rel="noopener noreferrer"
              className="action-btn"
              title="View job posting"
              onPointerDown={e => e.stopPropagation()}
              onClick={e => e.stopPropagation()}
            >
              <ExternalLink size={14} />
            </a>
          )}
          <button
            className="action-btn"
            onPointerDown={e => e.stopPropagation()}
            onClick={e => { e.stopPropagation(); onEdit(application); }}
            title="Edit"
          >
            <Edit2 size={14} />
          </button>
          <button
            className="action-btn delete"
            onPointerDown={e => e.stopPropagation()}
            onClick={e => { e.stopPropagation(); onDelete(application.id); }}
            title="Delete"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>

      {/* Notes preview */}
      {application.notes && (
        <div className="card-notes">{application.notes}</div>
      )}

      {/* Footer */}
      <div className="card-footer">
        <div className="card-date">{relativeDate(application.date)}</div>
        <div className={`status-badge ${application.status}`}>
          {LABELS[application.status]}
        </div>
      </div>

      {/* Quick action buttons — only on Applied cards */}
      {isApplied && (
        <div className="card-quick-actions">
          <button
            className="btn-approve"
            onPointerDown={e => e.stopPropagation()}
            onClick={e => { e.stopPropagation(); onStatusChange(application.id, 'approved'); }}
          >
            <CheckCircle size={13} /> Approved
          </button>
          <button
            className="btn-reject"
            onPointerDown={e => e.stopPropagation()}
            onClick={e => { e.stopPropagation(); onStatusChange(application.id, 'rejected'); }}
          >
            <XCircle size={13} /> Rejected
          </button>
        </div>
      )}
    </div>
  );
};

export default ApplicationCard;
