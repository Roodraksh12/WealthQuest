import React from 'react';
import { FileText, CheckCircle2, AlertCircle } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

export function TaxCenter() {
  const { portfolio } = usePortfolio();

  return (
    <div className="animate-entrance">
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '1.5rem', marginBottom: '0.25rem' }}>Tax Optimization Center</h1>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>FY 2023-2024 (Assessment Year 2024-2025)</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <div className="panel">
            <div className="panel-title">Section 80C Deductions</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginTop: '1.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.875rem' }}>
                    <span>Utilized Limit: <span className="tabular-nums">₹95,000</span></span>
                    <span style={{ color: 'var(--color-text-muted)' }}>Max: ₹1,50,000</span>
                  </div>
                  <div style={{ width: '100%', height: '8px', backgroundColor: 'var(--color-bg-elevated)', borderRadius: '4px', overflow: 'hidden' }}>
                    <div style={{ width: '63%', height: '100%', backgroundColor: 'var(--color-accent-blue)' }}></div>
                  </div>
                </div>
              </div>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div style={{ padding: '1rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)' }}>
                  <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginBottom: '0.25rem' }}>EPF Contribution</div>
                  <div className="tabular-nums" style={{ fontSize: '1.125rem', fontWeight: 500 }}>₹60,000</div>
                  <CheckCircle2 size={16} color="var(--color-accent-emerald)" style={{ marginTop: '0.5rem' }} />
                </div>
                <div style={{ padding: '1rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)' }}>
                  <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginBottom: '0.25rem' }}>ELSS Mutual Funds</div>
                  <div className="tabular-nums" style={{ fontSize: '1.125rem', fontWeight: 500 }}>₹35,000</div>
                  <CheckCircle2 size={16} color="var(--color-accent-emerald)" style={{ marginTop: '0.5rem' }} />
                </div>
              </div>

              <div style={{ padding: '1rem', backgroundColor: 'rgba(244, 63, 94, 0.1)', border: '1px solid rgba(244, 63, 94, 0.2)', borderRadius: 'var(--radius-sm)' }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                  <AlertCircle size={18} color="var(--color-accent-rose)" style={{ marginTop: '2px' }} />
                  <div>
                    <div style={{ fontWeight: 500, color: 'var(--color-accent-rose)', fontSize: '0.875rem' }}>Action Required</div>
                    <div style={{ fontSize: '0.875rem', color: 'var(--color-text-main)', marginTop: '0.25rem' }}>
                      Invest <span className="tabular-nums" style={{ fontWeight: 600 }}>₹55,000</span> more under 80C before March 31st to save approx. <span className="tabular-nums" style={{ fontWeight: 600 }}>₹16,500</span> in taxes (assuming 30% bracket).
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="panel">
            <div className="panel-title">Capital Gains Overview</div>
            <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '1rem', fontSize: '0.875rem' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--color-border)', color: 'var(--color-text-muted)', textAlign: 'left' }}>
                  <th style={{ paddingBottom: '0.75rem', fontWeight: 500 }}>Asset Class</th>
                  <th style={{ paddingBottom: '0.75rem', fontWeight: 500 }}>Type</th>
                  <th style={{ paddingBottom: '0.75rem', fontWeight: 500, textAlign: 'right' }}>Realized Gain/Loss</th>
                </tr>
              </thead>
              <tbody>
                <tr style={{ borderBottom: '1px solid var(--color-border)' }}>
                  <td style={{ padding: '1rem 0' }}>Equity MFs</td>
                  <td style={{ padding: '1rem 0', color: 'var(--color-text-dim)' }}>STCG (15%)</td>
                  <td style={{ padding: '1rem 0', textAlign: 'right', color: 'var(--color-accent-emerald)' }} className="tabular-nums">+₹12,400</td>
                </tr>
                <tr style={{ borderBottom: '1px solid var(--color-border)' }}>
                  <td style={{ padding: '1rem 0' }}>Direct Equity</td>
                  <td style={{ padding: '1rem 0', color: 'var(--color-text-dim)' }}>LTCG (10% over 1L)</td>
                  <td style={{ padding: '1rem 0', textAlign: 'right', color: 'var(--color-text-main)' }} className="tabular-nums">+₹45,000</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <div className="data-card" style={{ borderColor: 'var(--color-accent-rose)' }}>
            <div className="data-header">
              <span>Total Est. Tax Liability</span>
            </div>
            <div className="data-value tabular-nums" style={{ color: 'var(--color-accent-rose)' }}>₹{portfolio.taxLiability.toLocaleString()}</div>
            <div className="data-footer" style={{ color: 'var(--color-text-muted)' }}>
              Based on Old Tax Regime
            </div>
          </div>

          <div className="panel">
            <div className="panel-title">Document Vault</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: '1rem' }}>
              <button className="btn-primary" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', backgroundColor: 'var(--color-bg-elevated)', border: '1px solid var(--color-border)' }}>
                <FileText size={16} /> Form 16 (FY 22-23)
              </button>
              <button className="btn-primary" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', backgroundColor: 'var(--color-bg-elevated)', border: '1px solid var(--color-border)' }}>
                <FileText size={16} /> AIS Statement
              </button>
              <button className="btn-primary" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', backgroundColor: 'var(--color-bg-elevated)', border: '1px solid var(--color-border)' }}>
                <FileText size={16} /> Capital Gains Stmt
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
