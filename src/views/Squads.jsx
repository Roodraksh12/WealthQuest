import React from 'react';
import '../components/components.css';

export function Squads() {
  const friends = [
    { name: 'Aman', action: 'completed a 7-day streak!', time: '2 hours ago', icon: '🔥' },
    { name: 'Sneha', action: 'reached Level 10 (Safety Net Weaver)', time: '5 hours ago', icon: '⭐' },
    { name: 'Kabir', action: 'unlocked the "Market Crash" simulation', time: '1 day ago', icon: '📉' },
  ];

  return (
    <div className="animate-entrance">
      <h1 style={{ marginBottom: '0.5rem' }}>Your Squad</h1>
      <p style={{ color: 'var(--color-text-muted)', marginBottom: '2rem' }}>
        Building wealth is a multiplayer game. Keep each other accountable.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
        <div className="metric-card">
          <h3 style={{ marginBottom: '1.5rem' }}>Squad Activity</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {friends.map((friend, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem', paddingBottom: '1.5rem', borderBottom: i !== friends.length - 1 ? '1px solid var(--color-border)' : 'none' }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: 'var(--color-bg-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.25rem' }}>
                  {friend.icon}
                </div>
                <div>
                  <div style={{ fontWeight: 500 }}>
                    <span style={{ color: 'var(--color-primary-dark)' }}>{friend.name}</span> {friend.action}
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginTop: '0.25rem' }}>
                    {friend.time}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <div className="metric-card" style={{ backgroundColor: 'var(--color-primary)', color: 'white' }}>
            <h3 style={{ color: 'white', marginBottom: '1rem' }}>Invite Friends</h3>
            <p style={{ fontSize: '0.875rem', opacity: 0.9, marginBottom: '1.5rem' }}>
              Squads that learn together, earn together. Invite a friend and you both get a 500 XP boost.
            </p>
            <button className="lesson-btn" style={{ backgroundColor: 'white', color: 'var(--color-primary)' }}>
              Copy Invite Link
            </button>
          </div>

          <div className="metric-card">
            <h3 style={{ marginBottom: '1rem' }}>Squad Streaks</h3>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontWeight: 500 }}>Total Group Streak</span>
              <span style={{ fontSize: '1.5rem', fontWeight: 700, color: '#B45309' }}>🔥 12</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
