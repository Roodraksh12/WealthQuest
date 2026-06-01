import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { usePortfolio } from '../context/PortfolioContext';

export function Portfolio() {
  const { portfolio } = usePortfolio();

  const data = [
    { name: 'Equity', value: portfolio.assets.equity, color: 'var(--color-text-main)' },
    { name: 'Debt', value: portfolio.assets.debt, color: 'var(--color-text-dim)' },
    { name: 'Gold', value: portfolio.assets.gold, color: 'var(--color-border-focus)' },
  ];

  return (
    <div className="animate-entrance">
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '1.5rem', marginBottom: '0.25rem' }}>Portfolio & Assets</h1>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>Detailed breakdown of holdings and recent transactions.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem' }}>
        <div className="panel">
          <div className="panel-title">Asset Allocation</div>
          <div style={{ height: '240px', marginTop: '1rem' }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  innerRadius={80}
                  outerRadius={100}
                  paddingAngle={2}
                  dataKey="value"
                  stroke="none"
                >
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  formatter={(value) => `₹${value.toLocaleString()}`} 
                  contentStyle={{ backgroundColor: 'var(--color-bg-elevated)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)' }}
                  itemStyle={{ color: 'var(--color-text-main)' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: '1rem' }}>
            {data.map(item => (
              <div key={item.name} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-text-muted)' }}>
                  <div style={{ width: '8px', height: '8px', backgroundColor: item.color, borderRadius: '1px' }}></div>
                  {item.name}
                </div>
                <span className="tabular-nums" style={{ fontWeight: 500 }}>₹{item.value.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="panel">
          <div className="panel-title">Transaction History</div>
          <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '1rem', fontSize: '0.875rem' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--color-border)', color: 'var(--color-text-muted)', textAlign: 'left' }}>
                <th style={{ paddingBottom: '0.75rem', fontWeight: 500 }}>Date</th>
                <th style={{ paddingBottom: '0.75rem', fontWeight: 500 }}>Description</th>
                <th style={{ paddingBottom: '0.75rem', fontWeight: 500 }}>Asset Class</th>
                <th style={{ paddingBottom: '0.75rem', fontWeight: 500, textAlign: 'right' }}>Amount</th>
              </tr>
            </thead>
            <tbody>
              {[
                { date: '2023-10-01', desc: 'UTI Nifty 50 Index Fund - SIP', class: 'Equity', amount: -15000 },
                { date: '2023-09-28', desc: 'Dividend - ITC Ltd', class: 'Equity', amount: 4500 },
                { date: '2023-09-25', desc: 'EPF Voluntary Contribution', class: 'Debt', amount: -5000 },
                { date: '2023-09-15', desc: 'Sovereign Gold Bond Tranche III', class: 'Gold', amount: -20000 },
              ].map((t, i) => (
                <tr key={i} style={{ borderBottom: '1px solid var(--color-border)' }}>
                  <td style={{ padding: '1rem 0', color: 'var(--color-text-dim)' }}>{t.date}</td>
                  <td style={{ padding: '1rem 0', fontWeight: 500 }}>{t.desc}</td>
                  <td style={{ padding: '1rem 0', color: 'var(--color-text-muted)' }}>{t.class}</td>
                  <td style={{ padding: '1rem 0', textAlign: 'right', fontWeight: 600, color: t.amount > 0 ? 'var(--color-accent-emerald)' : 'var(--color-text-main)' }} className="tabular-nums">
                    {t.amount > 0 ? '+' : ''}{t.amount.toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
