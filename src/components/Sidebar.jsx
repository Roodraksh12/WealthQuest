import React from 'react';
import './components.css';

export function Sidebar() {
  return (
    <div className="sidebar">
      <div className="sidebar-logo">
        Arth<span>Shala</span>
      </div>
      <div className="nav-menu">
        <div className="nav-item active">
          <span style={{fontSize: '1.2rem'}}>⊞</span> Desk
        </div>
        <div className="nav-item">
          <span style={{fontSize: '1.2rem'}}>◎</span> The Vault
        </div>
        <div className="nav-item">
          <span style={{fontSize: '1.2rem'}}>🧪</span> The Lab
        </div>
        <div className="nav-item">
          <span style={{fontSize: '1.2rem'}}>👥</span> Squads
        </div>
      </div>
      
      <div style={{marginTop: 'auto'}}>
        <div className="nav-item">
          <span style={{fontSize: '1.2rem'}}>⚙</span> Settings
        </div>
      </div>
    </div>
  );
}
