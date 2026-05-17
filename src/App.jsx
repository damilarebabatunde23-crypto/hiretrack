import React, { useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import confetti from 'canvas-confetti';
import Header from './components/Header';
import StatsBar from './components/StatsBar';
import Board from './components/Board';
import ApplicationModal from './components/ApplicationModal';
import ConfirmModal from './components/ConfirmModal';
import { ToastProvider, useToast } from './components/Toast';

const DEMO_APPS = [
  { id: uuidv4(), company: 'Google',   role: 'Senior Frontend Engineer',  date: '2026-05-01', status: 'applied' },
  { id: uuidv4(), company: 'Stripe',   role: 'Software Engineer',          date: '2026-05-03', status: 'applied' },
  { id: uuidv4(), company: 'Vercel',   role: 'Developer Advocate',         date: '2026-05-05', status: 'approved' },
  { id: uuidv4(), company: 'Notion',   role: 'Full Stack Engineer',        date: '2026-04-28', status: 'rejected' },
  { id: uuidv4(), company: 'Linear',   role: 'Product Engineer',           date: '2026-05-10', status: 'applied' },
  { id: uuidv4(), company: 'Figma',    role: 'UI Engineer',                date: '2026-05-12', status: 'approved' },
];

const fireConfetti = () => confetti({
  particleCount: 140,
  spread: 85,
  origin: { y: 0.6 },
  colors: ['#34d399', '#0ea5e9', '#a78bfa', '#fbbf24', '#ffffff'],
});

const AppInner = () => {
  const addToast = useToast();
  const [applications, setApplications]   = useState([]);
  const [searchQuery,  setSearchQuery]    = useState('');
  const [statusFilter, setStatusFilter]   = useState('all');
  const [isModalOpen,  setIsModalOpen]    = useState(false);
  const [editingApp,   setEditingApp]     = useState(null);
  const [appToDelete,  setAppToDelete]    = useState(null);

  /* ── Load ── */
  useEffect(() => {
    try {
      const saved = localStorage.getItem('hiretrack-v3');
      setApplications(saved ? JSON.parse(saved) : DEMO_APPS);
    } catch {
      setApplications(DEMO_APPS);
    }
  }, []);

  /* ── Persist ── */
  useEffect(() => {
    if (applications.length > 0)
      localStorage.setItem('hiretrack-v3', JSON.stringify(applications));
  }, [applications]);

  /* ── Save (add / edit) ── */
  const handleSave = (app) => {
    const isEdit = applications.some(a => a.id === app.id);
    setApplications(prev =>
      isEdit ? prev.map(a => a.id === app.id ? app : a) : [...prev, app]
    );
    if (app.status === 'approved') {
      fireConfetti();
      addToast('success', '🎉 Approved!', `Congrats! ${app.company} approved you.`);
    } else {
      addToast('success', isEdit ? 'Application Updated' : 'Application Added', `${app.company} — ${app.role}`);
    }
  };

  /* ── Delete ── */
  const handleDeleteClick = (id) => {
    setAppToDelete(id);
  };

  const confirmDelete = () => {
    if (!appToDelete) return;
    const app = applications.find(a => a.id === appToDelete);
    setApplications(prev => prev.filter(a => a.id !== appToDelete));
    setAppToDelete(null);
    addToast('error', 'Application Deleted', `${app?.company} removed.`);
  };

  const cancelDelete = () => {
    setAppToDelete(null);
  };

  /* ── Quick status change (Approve / Reject buttons + drag) ── */
  const handleStatusChange = (id, newStatus) => {
    const app = applications.find(a => a.id === id);
    if (!app || app.status === newStatus) return;

    setApplications(prev =>
      prev.map(a => a.id === id ? { ...a, status: newStatus } : a)
    );

    if (newStatus === 'approved') {
      fireConfetti();
      addToast('success', '🎉 Approved!', `${app.company} approved your application!`);
    } else if (newStatus === 'rejected') {
      addToast('error', '❌ Rejected', `${app.company} didn't move forward. Keep going!`);
    } else {
      addToast('info', 'Moved to Applied', `${app.company} moved back to Applied.`);
    }
  };

  /* ── Edit shortcut ── */
  const handleEdit = (app) => { setEditingApp(app); setIsModalOpen(true); };

  /* ── Filtering ── */
  const filtered = applications.filter(a => {
    const q = searchQuery.toLowerCase();
    const matchSearch = a.company.toLowerCase().includes(q) || a.role.toLowerCase().includes(q);
    const matchStatus = statusFilter === 'all' || a.status === statusFilter;
    return matchSearch && matchStatus;
  });

  return (
    <div className="app-container">
      <Header
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        statusFilter={statusFilter}
        setStatusFilter={setStatusFilter}
        onAddClick={() => { setEditingApp(null); setIsModalOpen(true); }}
        applications={applications}
      />

      <StatsBar applications={applications} />

      <Board
        applications={filtered}
        setApplications={setApplications}
        onEdit={handleEdit}
        onDelete={handleDeleteClick}
        onStatusChange={handleStatusChange}
      />

      <ApplicationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSave}
        editingApp={editingApp}
      />

      <ConfirmModal
        isOpen={appToDelete !== null}
        company={applications.find(a => a.id === appToDelete)?.company}
        onConfirm={confirmDelete}
        onCancel={cancelDelete}
      />
    </div>
  );
};

function App() {
  return (
    <ToastProvider>
      <AppInner />
    </ToastProvider>
  );
}

export default App;
