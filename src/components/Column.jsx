import React from 'react';
import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import ApplicationCard from './ApplicationCard';

const EMPTY = {
  applied:  { icon: '📬', title: 'No applications yet',  sub: 'Hit "Add Application" to\nstart tracking your job hunt.' },
  approved: { icon: '🎉', title: 'No approvals yet',     sub: 'Approved applications will\nappear here. Keep going!' },
  rejected: { icon: '💪', title: 'Nothing rejected yet', sub: 'Rejections are redirections.\nThey help you grow.' },
};

const Column = ({ id, title, applications, onEdit, onDelete, onStatusChange }) => {
  const { setNodeRef, isOver } = useDroppable({ id });
  const empty = EMPTY[id];

  return (
    <div className={`column glass${isOver ? ' drag-over' : ''}`} data-status={id}>
      <div className="column-header">
        <div className="column-title-wrap">
          <div className="col-accent-bar" />
          <span className="column-title">{title}</span>
        </div>
        <div className="column-count">{applications.length}</div>
      </div>

      <div className="column-content" ref={setNodeRef}>
        <SortableContext items={applications.map(a => a.id)} strategy={verticalListSortingStrategy}>
          {applications.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">{empty.icon}</div>
              <div className="empty-title">{empty.title}</div>
              <div className="empty-sub">{empty.sub}</div>
            </div>
          ) : (
            applications.map(app => (
              <ApplicationCard
                key={app.id}
                application={app}
                onEdit={onEdit}
                onDelete={onDelete}
                onStatusChange={onStatusChange}
              />
            ))
          )}
        </SortableContext>
      </div>
    </div>
  );
};

export default Column;
