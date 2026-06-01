import React from 'react';
import { useUser } from '../context/UserContext';
import { Flame } from 'lucide-react';
import './components.css';

export function TopBar() {
  const { user } = useUser();

  return (
    <div className="topbar">
      <div className="greeting">Good morning, {user.name}! 👋</div>
      
      <div className="topbar-actions">
        <div className="streak-badge" title={`${user.streak} Day Streak!`}>
          <Flame size={16} fill="#B45309" color="#B45309" /> {user.streak}
        </div>
        <div className="avatar">{user.name.charAt(0)}</div>
      </div>
    </div>
  );
}
