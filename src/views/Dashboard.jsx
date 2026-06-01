import React from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { ArrowUpRight, ArrowDownRight, AlertCircle, FileText } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export function Dashboard() {
  const { portfolio } = usePortfolio();
  const navigate = useNavigate();

  return (
    <div className="animate-entrance">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ fontSize: '1.5rem', marginBottom: '0.25rem' }}>Portfolio Snapshot</h1>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>As of today, market close.</p>
        </div>
        <button className="btn-primary">Generate Statement</button>
      </div>
      
      <div className="dashboard-grid">
        <div className="data-card">
          <div className="data-header">
            <span>Total Net Worth</span>
          </div>
          <div className="data-value tabular-nums">₹{portfolio.netWorth.toLocaleString()}</div>
          <div className="data-footer" style={{ color: 'var(--color-accent-emerald)' }}>
            <ArrowUpRight size={14} /> +2.4% (MTD)
          </div>
        </div>

        <div className="data-card">
          <div className="data-header">
            <span>Total Liabilities</span>
          </div>
          <div className="data-value tabular-nums">₹{portfolio.liabilities.creditCard.toLocaleString()}</div>
          <div className="data-footer" style={{ color: 'var(--color-text-muted)' }}>
            Next due: Oct 15
          </div>
        </div>

        <div className="data-card">
          <div className="data-header">
            <span>Portfolio XIRR</span>
          </div>
          <div className="data-value tabular-nums">{portfolio.xirr}%</div>
          <div className="data-footer" style={{ color: 'var(--color-accent-emerald)' }}>
            <ArrowUpRight size={14} /> Beating Nifty 50
          </div>
        </div>

        <div className="data-card" style={{ borderColor: 'var(--color-accent-rose)' }}>
          <div className="data-header">
            <span>Est. Tax Liability</span>
          </div>
          <div className="data-value tabular-nums" style={{ color: 'var(--color-accent-rose)' }}>₹{portfolio.taxLiability.toLocaleString()}</div>
          <div className="data-footer" style={{ color: 'var(--color-text-muted)' }}>
            <AlertCircle size={14} /> Action required to optimize
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
        <div className="panel">
          <div className="panel-title">Asset Breakdown</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--color-border)', paddingBottom: '0.75rem' }}>
              <span style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>Equity (Direct & Mutual Funds)</span>
              <span className="tabular-nums" style={{ fontWeight: 500 }}>₹{portfolio.assets.equity.toLocaleString()}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--color-border)', paddingBottom: '0.75rem' }}>
              <span style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>Debt (EPF, PPF, Bonds)</span>
              <span className="tabular-nums" style={{ fontWeight: 500 }}>₹{portfolio.assets.debt.toLocaleString()}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '0.75rem' }}>
              <span style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>Gold (SGBs)</span>
              <span className="tabular-nums" style={{ fontWeight: 500 }}>₹{portfolio.assets.gold.toLocaleString()}</span>
            </div>
          </div>
        </div>

        <div className="panel">
          <div className="panel-title">Latest Intelligence</div>
          <div 
            style={{ 
              marginTop: '1rem', padding: '1rem', 
              backgroundColor: 'var(--color-bg-elevated)', 
              borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-border)',
              cursor: 'pointer'
            }}
            onClick={() => navigate('/insight/tax-loss-harvesting')}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', color: 'var(--color-accent-blue)' }}>
              <FileText size={16} />
              <span style={{ fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase' }}>Insight Report</span>
            </div>
            <h4 style={{ fontSize: '1rem', marginBottom: '0.5rem' }}>Tax-Loss Harvesting Opportunities</h4>
            <p style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)', lineHeight: 1.4 }}>
              You have ₹45,000 in unrealized short-term capital losses. Learn how to offset your liability before FY end.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
