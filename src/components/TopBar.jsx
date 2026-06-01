import React from 'react';
import './components.css';

export function TopBar() {
  return (
    <div className="topbar">
      <div className="greeting">Good morning, Riya! 👋</div>
      
      <div className="topbar-actions">
        <div className="streak-badge" title="12 Day Streak!">
          🔥 12
        </div>
        <div className="avatar">R</div>
      </div>
    </div>
  );
}
