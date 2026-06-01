import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Vault as VaultIcon, Beaker, Users, Settings } from 'lucide-react';
import './components.css';

export function Sidebar() {
  return (
    <div className="sidebar">
      <div className="sidebar-logo">
        Arth<span>Shala</span>
      </div>
      <div className="nav-menu">
        <NavLink to="/" className={({isActive}) => isActive ? "nav-item active" : "nav-item"} end>
          <LayoutDashboard size={20} /> Desk
        </NavLink>
        <NavLink to="/vault" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
          <VaultIcon size={20} /> The Vault
        </NavLink>
        <NavLink to="/lab" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
          <Beaker size={20} /> The Lab
        </NavLink>
        <NavLink to="/squads" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
          <Users size={20} /> Squads
        </NavLink>
      </div>
      
      <div style={{marginTop: 'auto'}}>
        <div className="nav-item">
          <Settings size={20} /> Settings
        </div>
      </div>
    </div>
  );
}
