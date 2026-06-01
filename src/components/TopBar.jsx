import React from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { TrendingUp, TrendingDown } from 'lucide-react';
import './components.css';

export function TopBar() {
  const { portfolio } = usePortfolio();

  return (
    <div className="topbar">
      <div className="market-ticker">
        <div className="ticker-item">
          NIFTY 50 
          <span className="ticker-val">24,530.15</span>
          <span className="trend-up" style={{ display: 'flex', alignItems: 'center', fontSize: '0.65rem' }}><TrendingUp size={12}/> +0.42%</span>
        </div>
        <div className="ticker-item">
          SENSEX 
          <span className="ticker-val">80,123.40</span>
          <span className="trend-up" style={{ display: 'flex', alignItems: 'center', fontSize: '0.65rem' }}><TrendingUp size={12}/> +0.38%</span>
        </div>
        <div className="ticker-item">
          GOLD/10g 
          <span className="ticker-val">₹73,400</span>
          <span className="trend-down" style={{ display: 'flex', alignItems: 'center', fontSize: '0.65rem' }}><TrendingDown size={12}/> -0.15%</span>
        </div>
      </div>
      
      <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', fontWeight: 500 }}>{portfolio.clientName}</div>
          <div style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--color-text-main)', fontVariantNumeric: 'tabular-nums' }}>
            ID: AS-8492
          </div>
        </div>
        <div style={{ width: '32px', height: '32px', borderRadius: 'var(--radius-sm)', backgroundColor: 'var(--color-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.875rem', fontWeight: 600 }}>
          RS
        </div>
      </div>
    </div>
  );
}
