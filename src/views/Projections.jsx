import React, { useState, useMemo } from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

export function Projections() {
  const [monthly, setMonthly] = useState(15000);
  const [years, setYears] = useState(20);
  const [rate, setRate] = useState(12);

  const data = useMemo(() => {
    let result = [];
    let totalInvested = 0;
    let totalValue = 0;
    const monthlyRate = rate / 100 / 12;

    for (let i = 0; i <= years; i++) {
      if (i > 0) {
        for (let m = 0; m < 12; m++) {
          totalInvested += monthly;
          totalValue = (totalValue + monthly) * (1 + monthlyRate);
        }
      }
      result.push({
        year: i,
        Invested: totalInvested,
        Wealth: Math.round(totalValue)
      });
    }
    return result;
  }, [monthly, years, rate]);

  const finalInvested = data[data.length - 1].Invested;
  const finalWealth = data[data.length - 1].Wealth;

  return (
    <div className="animate-entrance">
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '1.5rem', marginBottom: '0.25rem' }}>Wealth Projections</h1>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>Interactive compound interest simulator for long-term goals.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem', marginBottom: '2rem' }}>
        <div className="panel" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div className="input-group">
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <label className="input-label">Monthly Contribution</label>
              <span className="tabular-nums" style={{ fontWeight: 600, color: 'var(--color-text-main)' }}>₹{monthly.toLocaleString()}</span>
            </div>
            <input 
              type="range" min="1000" max="100000" step="1000" 
              value={monthly} onChange={(e) => setMonthly(Number(e.target.value))}
            />
          </div>

          <div className="input-group">
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <label className="input-label">Investment Horizon</label>
              <span className="tabular-nums" style={{ fontWeight: 600, color: 'var(--color-text-main)' }}>{years} Years</span>
            </div>
            <input 
              type="range" min="5" max="40" step="1" 
              value={years} onChange={(e) => setYears(Number(e.target.value))}
            />
          </div>

          <div className="input-group">
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <label className="input-label">Expected CAGR</label>
              <span className="tabular-nums" style={{ fontWeight: 600, color: 'var(--color-text-main)' }}>{rate}%</span>
            </div>
            <input 
              type="range" min="4" max="20" step="0.5" 
              value={rate} onChange={(e) => setRate(Number(e.target.value))}
            />
          </div>

          <div style={{ borderTop: '1px solid var(--color-border)', paddingTop: '1.5rem', marginTop: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
              <span style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>Total Capital Invested</span>
              <span className="tabular-nums" style={{ fontWeight: 500 }}>₹{finalInvested.toLocaleString()}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
              <span style={{ fontSize: '0.875rem', color: 'var(--color-accent-emerald)' }}>Estimated Returns</span>
              <span className="tabular-nums" style={{ fontWeight: 500, color: 'var(--color-accent-emerald)' }}>+₹{(finalWealth - finalInvested).toLocaleString()}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: '0.75rem', borderTop: '1px dashed var(--color-border)' }}>
              <span style={{ fontSize: '1rem', fontWeight: 600 }}>Projected Corpus</span>
              <span className="tabular-nums" style={{ fontSize: '1.25rem', fontWeight: 600 }}>₹{(finalWealth/10000000).toFixed(2)} Cr</span>
            </div>
          </div>
        </div>

        <div className="panel">
          <div className="panel-title">Growth Trajectory</div>
          <div style={{ height: '360px', marginTop: '1rem' }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorWealth" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--color-accent-blue)" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="var(--color-bg-surface)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
                <XAxis dataKey="year" stroke="var(--color-text-muted)" tickFormatter={(v) => `Year ${v}`} tick={{ fontSize: 12 }} dy={10} />
                <YAxis stroke="var(--color-text-muted)" tickFormatter={(v) => `₹${(v/10000000).toFixed(1)}Cr`} tick={{ fontSize: 12 }} dx={-10} />
                <Tooltip 
                  formatter={(value) => `₹${value.toLocaleString()}`} 
                  labelFormatter={(l) => `Year ${l}`}
                  contentStyle={{ backgroundColor: 'var(--color-bg-elevated)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)' }}
                  itemStyle={{ color: 'var(--color-text-main)' }}
                />
                <Area type="monotone" dataKey="Wealth" stroke="var(--color-accent-blue)" strokeWidth={2} fillOpacity={1} fill="url(#colorWealth)" />
                <Area type="monotone" dataKey="Invested" stroke="var(--color-text-dim)" strokeWidth={2} fill="none" strokeDasharray="5 5" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
