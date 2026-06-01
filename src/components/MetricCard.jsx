import React from 'react';
import './components.css';

export function MetricCard({ title, value, icon, trend, trendLabel }) {
  return (
    <div className="metric-card animate-entrance">
      <div className="metric-header">
        <span>{title}</span>
        <span style={{fontSize: '1.2rem'}}>{icon}</span>
      </div>
      <div className="metric-value">{value}</div>
      <div className="metric-footer">
        {trend && (
          <span className={trend === 'up' ? 'trend-up' : 'trend-down'}>
            {trend === 'up' ? '↑' : '↓'}
          </span>
        )}
        <span>{trendLabel}</span>
      </div>
    </div>
  );
}
