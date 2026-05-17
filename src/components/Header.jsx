import React from 'react';
import { Search, Plus, Download } from 'lucide-react';
import logoImage from '../assets/images/logo.png';

const Header = ({ searchQuery, setSearchQuery, statusFilter, setStatusFilter, onAddClick, applications }) => {
  const handleExport = () => {
    const blob = new Blob([JSON.stringify(applications, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `hiretrack-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <header className="header glass">
      <div className="header-brand">
        <img 
          src={logoImage} 
          alt="HireTrack Logo" 
          className="header-logo-img" 
          style={{ 
            height: '38px', 
            width: 'auto', 
            objectFit: 'contain', 
            marginLeft: '-10px',
            filter: 'drop-shadow(0px 0px 1px rgba(255,255,255,0.8)) drop-shadow(0px 0px 2px rgba(255,255,255,0.3)) saturate(1.2) contrast(1.1)'
          }} 
        />
        <div className="header-text" style={{ display: 'none' }}>
          <h1>HireTrack</h1>
          <span>Job Application Tracker</span>
        </div>
      </div>

      <div className="header-controls">
        <div className="search-bar">
          <Search size={15} />
          <input
            type="text"
            placeholder="Search company or role…"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
          />
        </div>

        <select
          className="filter-select"
          value={statusFilter}
          onChange={e => setStatusFilter(e.target.value)}
        >
          <option value="all">All Statuses</option>
          <option value="applied">Applied</option>
          <option value="approved">Approved</option>
          <option value="rejected">Rejected</option>
        </select>

        <button className="btn-export" onClick={handleExport} title="Export as JSON">
          <Download size={14} />
          Export
        </button>

        <button className="btn-primary" onClick={onAddClick}>
          <Plus size={16} />
          Add Application
        </button>
      </div>
    </header>
  );
};

export default Header;
