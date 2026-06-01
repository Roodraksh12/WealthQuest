import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Wallet, LineChart, FileText, Settings } from 'lucide-react';
import './components.css';

export function Sidebar() {
  return (
    <div className="sidebar">
      <div className="sidebar-logo">
        <div style={{ width: '20px', height: '20px', backgroundColor: 'var(--color-text-main)', borderRadius: '2px' }}></div>
        ArthShala OS
      </div>
      <div className="nav-menu">
        <NavLink to="/" className={({isActive}) => isActive ? "nav-item active" : "nav-item"} end>
          <LayoutDashboard size={18} /> Dashboard
        </NavLink>
        <NavLink to="/portfolio" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
          <Wallet size={18} /> Portfolio & Assets
        </NavLink>
        <NavLink to="/projections" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
          <LineChart size={18} /> Projections
        </NavLink>
        <NavLink to="/tax" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
          <FileText size={18} /> Tax Center
        </NavLink>
      </div>
      
      <div style={{marginTop: 'auto'}}>
        <div className="nav-item">
          <Settings size={18} /> Settings
        </div>
      </div>
    </div>
  );
}
