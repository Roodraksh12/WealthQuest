import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { MetricCard } from '../components/MetricCard';

const data = [
  { name: 'Equity (Index Funds)', value: 150000, color: '#312E81' },
  { name: 'Debt (EPF/PPF)', value: 80000, color: '#34D399' },
  { name: 'Gold (SGBs)', value: 20000, color: '#FBBF24' },
];

export function Vault() {
  const total = data.reduce((sum, item) => sum + item.value, 0);

  return (
    <div className="animate-entrance">
      <h1 style={{ marginBottom: '2rem' }}>The Vault</h1>
      
      <div className="dashboard-grid" style={{ marginBottom: '2rem' }}>
        <MetricCard 
          title="Total Net Worth"
          value={`₹${total.toLocaleString()}`}
          icon="🏦"
          trend="up"
          trendLabel="+2.4% this month"
        />
        <MetricCard 
          title="Invested Amount"
          value="₹2,10,000"
          icon="💸"
        />
        <MetricCard 
          title="Overall Returns"
          value="₹40,000"
          icon="📈"
          trend="up"
          trendLabel="19% XIRR"
        />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
        <div className="metric-card">
          <h3 style={{ marginBottom: '1rem' }}>Asset Allocation</h3>
          <div style={{ height: '300px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => `₹${value.toLocaleString()}`} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', marginTop: '1rem' }}>
            {data.map(item => (
              <div key={item.name} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem' }}>
                <div style={{ width: '12px', height: '12px', backgroundColor: item.color, borderRadius: '50%' }}></div>
                {item.name.split(' ')[0]}
              </div>
            ))}
          </div>
        </div>

        <div className="metric-card">
          <h3 style={{ marginBottom: '1rem' }}>Recent Transactions</h3>
          <div style={{ display: 'flex', flexDirection: 'col', gap: '1rem' }}>
            {[
              { desc: 'Monthly SIP - Nifty 50', amount: '-₹5,000', date: 'Oct 1', color: 'var(--color-text-main)' },
              { desc: 'Dividend Received', amount: '+₹450', date: 'Sep 28', color: 'var(--color-accent-mint)' },
              { desc: 'EPF Employer Match', amount: '+₹1,800', date: 'Sep 25', color: 'var(--color-accent-mint)' },
            ].map((t, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '1rem', borderBottom: i !== 2 ? '1px solid var(--color-border)' : 'none' }}>
                <div>
                  <div style={{ fontWeight: 500 }}>{t.desc}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>{t.date}</div>
                </div>
                <div style={{ fontWeight: 600, color: t.color }}>{t.amount}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
