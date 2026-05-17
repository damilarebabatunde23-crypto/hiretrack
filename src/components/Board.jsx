import React, { useState } from 'react';
import {
  DndContext, DragOverlay, closestCorners,
  PointerSensor, KeyboardSensor, useSensor, useSensors,
} from '@dnd-kit/core';
import { sortableKeyboardCoordinates } from '@dnd-kit/sortable';
import Column from './Column';
import ApplicationCard from './ApplicationCard';

const COLUMNS = [
  { id: 'applied',  title: 'Applied' },
  { id: 'approved', title: 'Approved' },
  { id: 'rejected', title: 'Rejected' },
];

const Board = ({ applications, setApplications, onEdit, onDelete, onStatusChange }) => {
  const [activeId, setActiveId] = useState(null);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );

  const activeApp = applications.find(a => a.id === activeId);

  const handleDragStart = ({ active }) => setActiveId(active.id);

  const handleDragEnd = ({ active, over }) => {
    setActiveId(null);
    if (!over) return;
    const app = applications.find(a => a.id === active.id);
    if (!app) return;

    const isColumn = COLUMNS.some(c => c.id === over.id);
    const newStatus = isColumn
      ? over.id
      : (applications.find(a => a.id === over.id)?.status ?? app.status);

    if (newStatus !== app.status) {
      setApplications(prev =>
        prev.map(a => a.id === active.id ? { ...a, status: newStatus } : a)
      );
      onStatusChange(app.id, newStatus);
    }
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <div className="board-container">
        {COLUMNS.map(col => (
          <Column
            key={col.id}
            id={col.id}
            title={col.title}
            applications={applications.filter(a => a.status === col.id)}
            onEdit={onEdit}
            onDelete={onDelete}
            onStatusChange={onStatusChange}
          />
        ))}
      </div>

      <DragOverlay dropAnimation={{ duration: 180, easing: 'cubic-bezier(0.4,0,0.2,1)' }}>
        {activeApp ? (
          <div style={{ opacity: 0.85, transform: 'scale(1.04)', pointerEvents: 'none' }}>
            <ApplicationCard application={activeApp} onEdit={() => {}} onDelete={() => {}} onStatusChange={() => {}} />
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  );
};

export default Board;
