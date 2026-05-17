import React from 'react';
import { Briefcase, Clock, CheckCircle, XCircle } from 'lucide-react';

const StatsBar = ({ applications }) => {
  const total    = applications.length;
  const applied  = applications.filter(a => a.status === 'applied').length;
  const approved = applications.filter(a => a.status === 'approved').length;
  const rejected = applications.filter(a => a.status === 'rejected').length;

  const stats = [
    { icon: <Briefcase size={20} />,    cls: 'total',    value: total,    label: 'Total Applications' },
    { icon: <Clock size={20} />,        cls: 'pending',  value: applied,  label: 'Awaiting Response'  },
    { icon: <CheckCircle size={20} />,  cls: 'approved', value: approved, label: 'Approved'           },
    { icon: <XCircle size={20} />,      cls: 'rejected', value: rejected, label: 'Rejected'           },
  ];

  return (
    <div className="stats-bar">
      {stats.map((s, i) => (
        <div key={i} className="stat-card glass">
          <div className={`stat-icon ${s.cls}`}>{s.icon}</div>
          <div className="stat-info">
            <div className="stat-value">{s.value}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default StatsBar;
