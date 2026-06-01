import React, { useState, useMemo } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { MetricCard } from '../components/MetricCard';
import '../components/components.css';

export function Lab() {
  const [monthly, setMonthly] = useState(5000);
  const [years, setYears] = useState(15);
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
      <h1 style={{ marginBottom: '0.5rem' }}>The Lab: SIP Time Machine</h1>
      <p style={{ color: 'var(--color-text-muted)', marginBottom: '2rem' }}>
        Adjust the sliders below to see the magic of compounding interest in action.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem', marginBottom: '2rem' }}>
        <div className="metric-card" style={{ gap: '1.5rem' }}>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <label style={{ fontWeight: 500 }}>Monthly SIP</label>
              <span style={{ fontWeight: 600, color: 'var(--color-primary)' }}>₹{monthly.toLocaleString()}</span>
            </div>
            <input 
              type="range" min="1000" max="50000" step="1000" 
              value={monthly} onChange={(e) => setMonthly(Number(e.target.value))}
              style={{ width: '100%' }}
            />
          </div>

          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <label style={{ fontWeight: 500 }}>Time Period (Years)</label>
              <span style={{ fontWeight: 600, color: 'var(--color-primary)' }}>{years} Yrs</span>
            </div>
            <input 
              type="range" min="5" max="35" step="1" 
              value={years} onChange={(e) => setYears(Number(e.target.value))}
              style={{ width: '100%' }}
            />
          </div>

          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <label style={{ fontWeight: 500 }}>Expected Return (%)</label>
              <span style={{ fontWeight: 600, color: 'var(--color-primary)' }}>{rate}%</span>
            </div>
            <input 
              type="range" min="4" max="15" step="1" 
              value={rate} onChange={(e) => setRate(Number(e.target.value))}
              style={{ width: '100%' }}
            />
          </div>
        </div>

        <div className="metric-card">
          <h3 style={{ marginBottom: '1rem' }}>Wealth Projection</h3>
          <div style={{ height: '300px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data} margin={{ top: 10, right: 30, left: 20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorWealth" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--color-primary)" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="var(--color-primary)" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorInv" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--color-secondary)" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="var(--color-secondary)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="year" tickFormatter={(v) => `Yr ${v}`} />
                <YAxis tickFormatter={(v) => `₹${(v/100000).toFixed(0)}L`} />
                <Tooltip formatter={(value) => `₹${value.toLocaleString()}`} labelFormatter={(l) => `Year ${l}`} />
                <Area type="monotone" dataKey="Wealth" stroke="var(--color-primary)" fillOpacity={1} fill="url(#colorWealth)" />
                <Area type="monotone" dataKey="Invested" stroke="var(--color-secondary)" fillOpacity={1} fill="url(#colorInv)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="dashboard-grid">
        <MetricCard title="Total Invested" value={`₹${finalInvested.toLocaleString()}`} icon="💵" />
        <MetricCard title="Est. Returns" value={`₹${(finalWealth - finalInvested).toLocaleString()}`} icon="✨" trend="up" trendLabel="Magic of Compounding" />
        <MetricCard title="Final Value" value={`₹${finalWealth.toLocaleString()}`} icon="🎯" />
      </div>
    </div>
  );
}
